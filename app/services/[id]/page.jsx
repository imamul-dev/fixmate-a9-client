import {notFound} from 'next/navigation';
import Details from './details';

export default async function Page({params}){
  const {id}=await params;
  const origin=process.env.API_ORIGIN||'http://localhost:4000';
  const result=await fetch(origin+'/api/services/'+encodeURIComponent(id),{cache:'no-store'});
  if(result.status===404)notFound();
  if(!result.ok)throw Error('Service details could not be loaded');
  return <Details service={await result.json()}/>;
}
