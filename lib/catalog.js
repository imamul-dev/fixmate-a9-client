export const categories=['Smartphone','Laptop & PC','AC','Refrigerator','TV','Washing Machine','Electrical'];
export const modes=['Home Visit','Shop Drop-off'];
export const names={customer:'Customer',technician:'Technician',admin:'Admin'};
export const usd=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
export const day=date=>date?new Date(date).toLocaleDateString('en-GB',{timeZone:'Asia/Dhaka'}):'—';
export const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const statusName=s=>(s||'').replaceAll('-',' ').replace(/^./,c=>c.toUpperCase());
export const dashboard=role=>'/dashboard/'+role;
export const safeReturn=value=>value?.startsWith('/')&&!value.startsWith('//')&&!value.includes('\\')?value:null;
