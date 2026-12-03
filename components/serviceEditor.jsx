'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useApp} from './context';
import {Field} from './ui';
import {api,upload} from '../lib/api';
import {categories,modes} from '../lib/catalog';
export default function ServiceEditor({service={},onSaved}){const {user,notify}=useApp(),router=useRouter(),[busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();const form=new FormData(e.currentTarget);setBusy(true);
 try{const values=Object.fromEntries(form),file=values.file;delete values.file;values.basePrice=Number(values.basePrice);values.image=file?.size?await upload(file):service.image;
 await api('/services'+(service._id?'/'+service._id:''),service._id?'PATCH':'POST',values);notify('Service saved and waiting for admin approval');if(onSaved)onSaved();else router.push('/dashboard/technician/my-services');
 }catch(e){notify(e.message,true);}finally{setBusy(false);}}
 return <form className="stack" onSubmit={submit}><Field label="Service title"><input name="title" required maxLength="120" defaultValue={service.title}/></Field><Field label="Category"><select name="category" defaultValue={service.category||''} required><option disabled value="">Choose a category</option>{categories.map(v=><option key={v}>{v}</option>)}</select></Field><Field label="Description"><textarea name="description" maxLength="4000" defaultValue={service.description} required/></Field><div className="two"><Field label="Base price (USD)"><input type="number" step=".01" min=".01" max="999999" name="basePrice" defaultValue={service.basePrice} required/></Field><Field label="Estimated duration"><input name="estimatedDuration" placeholder="2–3 hours" maxLength="80" defaultValue={service.estimatedDuration} required/></Field></div><div className="two"><Field label="Service mode"><select name="serviceMode" defaultValue={service.serviceMode}>{modes.map(m=><option key={m}>{m}</option>)}</select></Field><Field label="Service area"><input name="serviceArea" defaultValue={service.serviceArea} maxLength="150" required/></Field></div><Field label="Service image (JPEG, PNG or WebP)"><input type="file" name="file" accept="image/jpeg,image/png,image/webp" required={!service.image}/></Field>{service.image&&<img className="thumb" src={service.image} alt="Current service image"/>}<div className="two"><Field label="Technician"><input value={user.name} readOnly/></Field><Field label="Technician email"><input value={user.email} readOnly/></Field></div><button className="button" disabled={busy}>{busy?'Saving…':'Save service'}</button></form>;
}
