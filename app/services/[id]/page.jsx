import Details from './details';
export default async function Page({params}){return <Details id={(await params).id}/>}
