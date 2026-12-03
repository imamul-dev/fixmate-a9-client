'use client';
import {useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {Boundary,Field,useData} from '../../../components/ui';
import {useApp} from '../../../components/context';
import {Avatar} from '../../../components/shell';
import {usd,today} from '../../../lib/catalog';
import {api} from '../../../lib/api';
import NotFound from '../../not-found';
export default function Details({id}){
 const state=useData('/services/'+id),{user,loading,notify}=useApp(),router=useRouter();
 const [open,setOpen]=useState(false),[done,setDone]=useState(false),[busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setBusy(true);try{await api('/bookings','POST',{...Object.fromEntries(new FormData(e.currentTarget)),serviceId:id});setDone(true);setOpen(false);notify('Repair request sent');}catch(e){notify(e.message,true);}finally{setBusy(false);}}
 if(state.error?.status===404)return <NotFound/>;
 return <section className="wrap section"><Boundary state={state}>{s=><div className="detailGrid"><img src={s.image} alt={s.title}/><div className="stack"><small>{s.category} · {s.serviceMode}</small><h1>{s.title}</h1><p>{s.description}</p><div className="panel stack"><p>Starting price <b>{usd(s.basePrice)}</b></p><p>{s.estimatedDuration} · {s.serviceArea}</p><div className="row"><Avatar user={s.technician}/><div><strong>{s.technician?.name||s.technicianName}</strong><p>{s.technician?.area}</p></div></div><p>{s.technician?.bio}</p></div>{done?<Link className="button" href="/dashboard/customer/bookings">View my bookings</Link>:user&&user.role!=='customer'?<p>Only customers can request a repair.</p>:<button className="button" disabled={loading} onClick={()=>user?setOpen(true):router.push('/sign-in?next='+encodeURIComponent('/services/'+id))}>Request repair</button>}{open&&user&&<form className="panel stack" onSubmit={submit}><h3>Request a repair</h3><Field label="Name"><input value={user.name} readOnly/></Field><Field label="Email"><input value={user.email} readOnly/></Field><Field label="Phone"><input name="customerPhone" type="tel" defaultValue={user.phone} required maxLength="40"/></Field><Field label="Address"><input name="address" required maxLength="400"/></Field><Field label="Preferred date"><input type="date" name="preferredDate" min={today()} required/></Field><Field label="Describe the problem (20 characters minimum)"><textarea name="problemDescription" minLength="20" maxLength="4000" required/></Field><button className="button" disabled={busy}>Send request</button></form>}</div></div>}</Boundary></section>;
}
