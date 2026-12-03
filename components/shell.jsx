'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {useState} from 'react';
import {Wrench,Menu,MapPin} from 'lucide-react';
import {request} from '../lib/api';
import {categories,dashboard,names} from '../lib/catalog';
import {useApp} from './context';
export function Brand(){return <Link href="/" className="brand"><span><Wrench size={23}/></span>FixMate</Link>}
export function Avatar({user}){return user?.image?<img className="avatarPic" src={user.image} alt={user.name}/>:<span className="avatarPic initials">{user?.name?.slice(0,1)||'?'}</span>}
export function Account(){const {user,setUser,notify}=useApp();const router=useRouter();
 if(!user)return <div className="actions"><Link href="/sign-in">Sign in</Link><Link className="button" href="/sign-up">Sign up</Link></div>;
 return <details className="account"><summary aria-label="Account menu"><Avatar user={user}/></summary><div><strong>{user.name}</strong><small>{names[user.role]}</small><Link href={dashboard(user.role)}>Dashboard</Link><Link href="/dashboard/profile">Update profile</Link><button onClick={async()=>{try{await request('/auth/sign-out',{method:'POST',body:'{}'});setUser(null);notify('Signed out');router.push('/');}catch(e){notify(e.message,true);}}}>Sign out</button></div></details>;
}
export function Shell({children}){const path=usePathname(),[open,setOpen]=useState(false);
 if(path.startsWith('/dashboard'))return children;
 const links=[['/','Home'],['/services','Services'],['/about','How it works']];
 return <><header className="siteHead"><div className="wrap nav"><Brand/><nav className={open?'navlinks open':'navlinks'}>{links.map(([url,label])=><Link className={(url==='/'?path==='/':path.startsWith(url))?'current':''} key={url} href={url} onClick={()=>setOpen(false)}>{label}</Link>)}</nav><div className="actions"><Account/><button className="mobile" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}><Menu/></button></div></div></header><main>{children}</main><footer><div className="wrap footergrid"><div><Brand/><p>Device and appliance repairs, from first request to final payment.</p></div><div><b>Explore</b>{links.map(([url,label])=><Link href={url} key={url}>{label}</Link>)}</div><div><b>Popular repairs</b>{categories.slice(0,4).map(c=><Link key={c} href={'/services?category='+encodeURIComponent(c)}>{c}</Link>)}</div><div><b>Contact</b><a href="mailto:hello@fixmate.example">hello@fixmate.example</a><span>+880 1700 000 000</span><span><MapPin size={14}/> Mirpur, Dhaka</span><a href="https://x.com/" aria-label="X social network">𝕏</a></div></div><div className="wrap copyright">© {new Date().getFullYear()} FixMate</div></footer></>;
}
