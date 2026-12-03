import {notFound} from 'next/navigation';
import Receipt from './receipt';
export default async function Page({params,searchParams}){const {result}=await params;if(!['success','cancel'].includes(result))notFound();return <Receipt result={result} sessionId={(await searchParams).session_id||''}/>}
