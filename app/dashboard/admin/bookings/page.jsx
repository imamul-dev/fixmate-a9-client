'use client';
import {useState} from 'react';
import {Badge,Boundary,Empty,Field,Table,useData} from '../../../../components/ui';
import {day,usd,statusName} from '../../../../lib/catalog';
export default function Bookings(){
  const [filter,setFilter]=useState(''),state=useData('/admin/bookings',true);
  return <section className="stack"><h1>All bookings</h1><Field label="Job status"><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All</option>{['requested','accepted','in-progress','completed','rejected','cancelled'].map(s=><option key={s} value={s}>{statusName(s)}</option>)}</select></Field><Boundary state={state}>{all=>{
    const rows=all.filter(r=>!filter||r.status===filter);
    return rows.length?<Table rows={rows} columns={['Service','Customer','Technician','Preferred date','Job','Payment','Amount']} render={r=>[r.serviceTitle,r.customerName,r.technicianName,day(r.preferredDate),<Badge value={r.status}/>,<Badge value={r.paymentStatus}/>,usd(r.finalAmount)]}/>:<><Empty title="No matching bookings" text="Bookings appear here after a customer requests a repair."/><button className="secondary" onClick={()=>setFilter('')}>Show all bookings</button></>;
  }}</Boundary></section>;
}
