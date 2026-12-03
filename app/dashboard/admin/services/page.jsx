'use client';
import {useState} from 'react';
import {useApp} from '../../../../components/context';
import {Badge,Boundary,Empty,Field,Table,useData} from '../../../../components/ui';
import {api} from '../../../../lib/api';
import {statusName} from '../../../../lib/catalog';

export default function Services(){
  const [filter,setFilter]=useState('pending'),[version,setVersion]=useState(0),[saving,setSaving]=useState(false);
  const {notify}=useApp(),state=useData('/admin/services',true,version);
  async function moderate(id,approvalStatus){
    setSaving(true);
    try{await api('/admin/services/'+id+'/approval','PATCH',{approvalStatus});setVersion(v=>v+1);notify('Service '+approvalStatus);}
    catch(error){notify(error.message,true);}finally{setSaving(false);}
  }
  return <section className="stack"><h1>Service approval</h1><Field label="Approval status"><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All</option>{['pending','approved','rejected'].map(s=><option key={s} value={s}>{statusName(s)}</option>)}</select></Field><Boundary state={state}>{all=>{
    const rows=all.filter(r=>!filter||r.approvalStatus===filter);
    return rows.length?<Table rows={rows} columns={['Service','Category','Technician','Approval','Actions']} render={r=>[r.title,r.category,r.technicianName,<Badge value={r.approvalStatus}/>,<div className="row">{['approved','rejected'].map(s=><button key={s} className="compact" disabled={saving||r.approvalStatus===s} onClick={()=>moderate(r._id,s)}>{s==='approved'?'Approve':'Reject'}</button>)}</div>]}/>:<><Empty title="No matching services" text="Choose another approval status to see more listings."/><button className="secondary" onClick={()=>setFilter('')}>Show all services</button></>;
  }}</Boundary></section>;
}
