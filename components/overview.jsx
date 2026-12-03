'use client';
import {useData,Boundary} from './ui';
import {statusName} from '../lib/catalog';
const paths={admin:'/admin/services',customer:'/bookings/my',technician:'/services/mine'};
export default function Overview({role}){
 const main=useData(paths[role],true),extra=useData(role==='admin'?'/admin/users':role==='technician'?'/bookings/technician':null,true);
 const combined=role==='customer'?main:(main.error?main:extra.error?extra:main.loading||extra.loading?{loading:true}:{data:main.data});
 return <section className="stack"><h1>Dashboard overview</h1><Boundary state={combined}>{rows=>{
 const others=extra.data||[];const groups=role==='customer'?['requested','accepted','in-progress','completed','rejected','cancelled']:['pending','approved','rejected'];
 const count=value=>rows.filter(x=>(x.status||x.approvalStatus)===value).length;
 const stats=role==='customer'?[['Total requests',rows.length],['Active jobs',rows.filter(x=>['requested','accepted','in-progress'].includes(x.status)).length],['Completed jobs',count('completed')]]:role==='technician'?[['Total services',rows.length],['Approved services',count('approved')],['Pending requests',others.filter(x=>x.status==='requested').length]]:[['Total users',others.length],['Total technicians',others.filter(x=>x.role==='technician').length],['Pending services',count('pending')]];
 return <><div className="stats">{stats.map(([label,n])=><div className="statBox" key={label}>{label}<b>{n}</b></div>)}</div><div className="panel stack"><h3>{role==='customer'?'Jobs by status':'Listings by approval status'}</h3>{groups.map(g=><div key={g} className="chartRow"><span>{statusName(g)}</span><div className="barTrack"><i style={{width:(count(g)/Math.max(1,rows.length)*100)+'%'}}/></div><b>{count(g)}</b></div>)}</div></>;
 }}</Boundary></section>;
}
