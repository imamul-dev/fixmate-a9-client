'use client';
import {useState} from 'react';
import {Avatar} from '../../../components/shell';
import {Field} from '../../../components/ui';
import {useApp} from '../../../components/context';
import {api,upload} from '../../../lib/api';
export default function Profile(){
  const {user,setUser,notify}=useApp(),[saving,setSaving]=useState(false);
  async function save(e){
    e.preventDefault();const form=e.currentTarget,values=Object.fromEntries(new FormData(form));setSaving(true);
    try{
      const file=values.photo;delete values.photo;
      if(file?.size)values.image=await upload(file);
      const updated=await api('/users/profile','PATCH',values);
      setUser(updated);form.elements.photo.value='';notify('Profile updated');
    }catch(error){notify(error.message,true);}finally{setSaving(false);}
  }
  return <section><h1>Update profile</h1><form className="panel stack" onSubmit={save}><Avatar user={user}/><Field label="Name"><input name="name" required maxLength="120" defaultValue={user.name}/></Field><div className="two"><Field label="Email"><input value={user.email} readOnly/></Field><Field label="Role"><input value={user.role} readOnly/></Field></div><div className="two"><Field label="Phone"><input type="tel" name="phone" maxLength="150" defaultValue={user.phone}/></Field><Field label="Area"><input name="area" maxLength="150" defaultValue={user.area}/></Field></div><Field label="Bio"><textarea maxLength="1000" name="bio" defaultValue={user.bio}/></Field><Field label="Profile photo"><input type="file" name="photo" accept="image/jpeg,image/png,image/webp"/></Field><button className="button" disabled={saving}>{saving?'Saving…':'Save profile'}</button></form></section>;
}
