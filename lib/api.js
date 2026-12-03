export async function request(path,options={}){
 const response=await fetch('/api'+path,{cache:'no-store',credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...options.headers}});
 const data=await response.json().catch(()=>null);
 if(!response.ok)throw Object.assign(new Error(data?.message||'Could not complete this request'),{status:response.status});return data;
}
export async function api(path,method='GET',body){
 const {token}=await request('/token');return request(path,{method,headers:{Authorization:'Bearer '+token},...(body?{body:JSON.stringify(body)}:{})});
}
export async function upload(file){
 if(!file||file.size>4*1024*1024)throw Error('Choose a JPEG, PNG or WebP under 4 MB');
 const image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=()=>reject(Error('Could not read file'));reader.readAsDataURL(file);});
 return (await api('/users/image','POST',{image})).image;
}
