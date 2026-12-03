import {notFound} from 'next/navigation';
import Overview from '../../../components/overview';
export default async function Page({params}){const {role}=await params;if(!['customer','technician','admin'].includes(role))notFound();return <Overview role={role}/>}
