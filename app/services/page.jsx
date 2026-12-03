import Browse from './browse';
export default async function Services({searchParams}){const params=await searchParams;const query=new URLSearchParams();for(const key of ['q','category','mode','sort'])if(typeof params[key]==='string'&&params[key])query.set(key,params[key]);return <Browse key={query.toString()} query={query.toString()}/>}
