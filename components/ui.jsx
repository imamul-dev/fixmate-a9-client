'use client';
import {useState,useEffect,useRef} from 'react';
import Link from 'next/link';
import {Wrench} from 'lucide-react';
import {api,request} from '../lib/api';
import {statusName,usd} from '../lib/catalog';
export function useData(path,privateRoute=false,version=0){
 const [state,set]=useState({key:null});const key=path+'#'+version;
 useEffect(()=>{let live=true;if(path)(privateRoute?api(path):request(path)).then(data=>{if(live)set({key,data});}).catch(error=>{if(live)set({key,error});});return()=>{live=false;};},[path,privateRoute,key]);
 return path&&state.key===key?state:{loading:true};
}
export function Loading(){return <div className="empty" role="status"><span className="loading loading-spinner"/> Loading…</div>}
export function Empty({title,text,href,label}){return <section className="panel empty"><Wrench style={{margin:'0 auto 12px'}}/><h3>{title}</h3><p>{text}</p>{href&&<Link className="secondary" href={href}>{label}</Link>}</section>}
export function Boundary({state,children}){if(state.loading)return <Loading/>;if(state.error)return <div role="alert" className="panel errorText">{state.error.message} <button className="compact" onClick={()=>location.reload()}>Retry</button></div>;return children(state.data);}
export function Badge({value}){return <span className={'badgeJob '+value}>{statusName(value)}</span>}
export function Card({s,area=false}){return <article className="serviceCard"><Link href={'/services/'+s._id}><img src={s.image} alt={s.title}/></Link><div><small>{s.category} · {s.serviceMode}</small><h3>{s.title}</h3><p>{s.technicianName}{area?' · '+s.serviceArea:''}</p><section className="spread"><span>From <b>{usd(s.basePrice)}</b></span><Link href={'/services/'+s._id}>View details</Link></section></div></article>}
export function Field({label,children}){return <label className="field"><span>{label}</span>{children}</label>}
export function Dialog({title,children,close}){const ref=useRef();useEffect(()=>{const el=ref.current;el.showModal();return()=>el.close();},[]);
 return <dialog ref={ref} onCancel={close}><div className="spread"><h3>{title}</h3><button onClick={close} aria-label="Close dialog">×</button></div>{children}</dialog>;}
export function Table({columns,rows,render}){return <div className="tableWrap"><table><thead><tr>{columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row._id}>{render(row).map((v,i)=><td key={columns[i]}>{v}</td>)}</tr>)}</tbody></table></div>}
