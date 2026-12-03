import AuthForm from '../../components/authForm';export default async function Page({searchParams}){return <AuthForm next={(await searchParams).next}/ >}
