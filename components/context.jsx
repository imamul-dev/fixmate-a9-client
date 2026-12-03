'use client';
import {createContext,useState,useEffect,useContext,useCallback,useRef} from 'react';
import {api} from '../lib/api';
const Context=createContext(null);
export const useApp=()=>useContext(Context);
export function Provider({children}){
 const [user,setUser]=useState(null),[loading,setLoading]=useState(true),[sessionError,setSessionError]=useState(''),[toast,setToast]=useState(null),timer=useRef();
 const notify=useCallback((message,error=false)=>{setToast({message,error});clearTimeout(timer.current);timer.current=setTimeout(()=>setToast(null),4800);},[]);
 const refresh=useCallback(async()=>{setSessionError('');try{const u=await api('/users/me');setUser(u);return u;}catch(e){if(e.status!==401)setSessionError(e.message);setUser(null);return null;}finally{setLoading(false);}},[]);
 useEffect(()=>{refresh();return()=>clearTimeout(timer.current);},[refresh]);
 return <Context.Provider value={{user,setUser,loading,sessionError,refresh,notify}}>{children}{toast&&<div role="status" className={'notice '+(toast.error?'bad':'')}>{toast.message}<button aria-label="Dismiss notification" onClick={()=>setToast(null)}>×</button></div>}</Context.Provider>;
}
