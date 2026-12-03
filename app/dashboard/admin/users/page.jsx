'use client';
import {useState} from 'react';
import {Avatar} from '../../../../components/shell';
import {useApp} from '../../../../components/context';
import {Boundary,Table,useData} from '../../../../components/ui';
import {api} from '../../../../lib/api';
import {day,names} from '../../../../lib/catalog';

export default function Users(){
  const {user,notify}=useApp();
  const [version,setVersion]=useState(0),[saving,setSaving]=useState(false);
  const state=useData('/admin/users',true,version);
  async function change(target,role){
    setSaving(true);
    try{await api('/admin/users/'+target+'/role','PATCH',{role});setVersion(v=>v+1);notify('User role updated');}
    catch(error){notify(error.message,true);}finally{setSaving(false);}
  }
  return <section><h1>Manage users</h1><Boundary state={state}>{rows=><Table rows={rows} columns={['Photo','Name','Email','Joined','Role']} render={r=>[<Avatar user={r}/>,r.name,r.email,day(r.createdAt),<select aria-label={'Role for '+r.name} disabled={r._id===user._id||saving} value={r.role} onChange={e=>change(r._id,e.target.value)}>{Object.entries(names).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select>]}/>}</Boundary></section>;
}
