'use client';
import {useEffect,useState} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import Link from 'next/link';
import {Menu,House} from 'lucide-react';
import {useApp} from '../../components/context';
import {Brand,Avatar,Account} from '../../components/shell';
import {Loading} from '../../components/ui';
import {names} from '../../lib/catalog';
import './dashboard.css';
const menus={customer:[['','Overview'],['/bookings','My bookings'],['/payments','Payment history']],technician:[['','Overview'],['/add-service','Add a service'],['/my-services','My services'],['/requests','Manage requests']],admin:[['','Overview'],['/users','Manage users'],['/services','Service approval'],['/bookings','All bookings'],['/transactions','Transactions']]};
export default function Layout({children}){const {user,loading,sessionError}=useApp(),path=usePathname(),router=useRouter(),[open,setOpen]=useState(false);
 const role=path.split('/')[2],wrong=user&&role!=='profile'&&user.role!==role;
 useEffect(()=>{if(!loading&&!sessionError){if(!user)router.replace('/sign-in?next='+encodeURIComponent(path));else if(wrong)router.replace('/dashboard/'+user.role);}},[user,loading,wrong,path,sessionError,router]);
 if(sessionError)return <div className="empty">{sessionError} <button className="compact" onClick={()=>location.reload()}>Retry</button></div>;if(loading||!user||wrong)return <Loading/>;
 const root='/dashboard/'+user.role;
 return <div className="dash"><aside className={open?'side show':'side'}><Brand/><div className="sideProfile"><Avatar user={user}/><div><b>{user.name}</b><p>{names[user.role]}</p></div></div><nav>{[...menus[user.role].map(([suffix,label])=>[root+suffix,label]),['/dashboard/profile','Update profile']].map(([url,label])=><Link href={url} key={url} onClick={()=>setOpen(false)} className={path===url?'selected':''}>{label}</Link>)}</nav></aside><section className="dashBody"><header className="dashTop"><button className="dashToggle" aria-label="Toggle dashboard navigation" onClick={()=>setOpen(!open)}><Menu/></button><Link href="/" className="row"><House size={18}/> Home</Link><div className="row"><span>{user.name} · {names[user.role]}</span><Account/></div></header><main className="dashMain">{children}</main></section></div>;
}
