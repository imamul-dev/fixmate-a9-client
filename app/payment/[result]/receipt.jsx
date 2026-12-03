'use client';
import {useEffect} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useApp} from '../../../components/context';
import {Boundary,Loading,useData} from '../../../components/ui';
import {usd} from '../../../lib/catalog';
export default function Receipt({result,sessionId}){const {user,loading,sessionError,notify}=useApp(),router=useRouter(),success=result==='success';
 const state=useData(success&&user?.role==='customer'?'/payments/verify?session_id='+encodeURIComponent(sessionId):null,true);
 useEffect(()=>{if(!loading&&!sessionError&&!user)router.replace('/sign-in?next='+encodeURIComponent(location.pathname+location.search));else if(user&&user.role!=='customer')router.replace('/dashboard/'+user.role);},[user,loading,sessionError,router]);
 useEffect(()=>{if(state.data)notify('Payment verified');else if(state.error)notify(state.error.message,true);else if(!success&&user?.role==='customer')notify('Payment cancelled');},[state.data,state.error,success,user,notify]);
 if(sessionError)return <p role="alert">{sessionError}</p>;if(!user||user.role!=='customer')return <Loading/>;
 return <div className="wrap"><section className="panel narrow stack">{success?<Boundary state={state}>{p=><><h1>Payment received</h1><p>Amount paid <b>{usd(p.amount)}</b></p><p>Transaction ID <code>{p.transactionId}</code></p></>}</Boundary>:<><h1>Payment cancelled</h1><p>Your booking is ready when you want to try again.</p></>}<Link className="button" href="/dashboard/customer/bookings">{success?'Back to my bookings':'Try again'}</Link></section></div>;
}
