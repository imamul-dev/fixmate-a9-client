'use client';
import {useState,useEffect} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useApp} from './context';
import {Field} from './ui';
import {request} from '../lib/api';
import {safeReturn,dashboard} from '../lib/catalog';
export default function AuthForm({signup=false,next}){const router=useRouter(),{user,refresh,notify}=useApp(),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const invalid=signup&&(!/[A-Z]/.test(password)||!/[a-z]/.test(password)||password.length<6);
 useEffect(()=>{if(user&&!busy)router.replace(dashboard(user.role));},[user,busy,router]);
 async function submit(e){e.preventDefault();if(invalid)return;setBusy(true);setError('');try{
 const data=Object.fromEntries(new FormData(e.currentTarget));await request('/auth/'+(signup?'sign-up':'sign-in')+'/email',{method:'POST',body:JSON.stringify(data)});
 const current=await refresh();if(!current)throw Error('Could not load the signed-in account');notify(signup?'Account created':'Signed in');router.replace(safeReturn(next)||dashboard(current.role));
 }catch(error){setError(error.message);notify(error.message,true);setBusy(false);}}
 return <div className="wrap"><form className="panel narrow stack" onSubmit={submit}><h1>{signup?'Create an account':'Welcome back'}</h1>{signup&&<Field label="Full name"><input name="name" required autoComplete="name"/></Field>}<Field label="Email"><input name="email" type="email" required autoComplete="email"/></Field><Field label="Password"><input type="password" name="password" required autoComplete={signup?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)}/></Field>{signup&&<><small className={invalid&&password?'errorText':''}>Use at least 6 characters with one uppercase and one lowercase letter.</small><fieldset><legend>Account type</legend><div className="row">{['customer','technician'].map(r=><label key={r}><input type="radio" name="role" value={r} defaultChecked={r==='customer'}/> {r==='customer'?'Customer':'Technician'}</label>)}</div></fieldset></>}{error&&<p role="alert" className="errorText">{error}</p>}<button className="button" disabled={busy||Boolean(invalid)}>{signup?'Sign up':'Sign in'}</button><Link href={signup?'/sign-in':'/sign-up'}>{signup?'Already registered? Sign in':'New to FixMate? Sign up'}</Link></form></div>;
}
