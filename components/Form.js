'use client';
import {useState} from 'react';
export default function Form({endpoint,fields,button}){
 const [status,setStatus]=useState({type:'',text:''}); const [busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();const form=e.currentTarget;setBusy(true);setStatus({type:'',text:''});
  try{const data=Object.fromEntries(new FormData(form));const res=await fetch('/api/'+endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await res.json();if(!res.ok)throw new Error(result.message||'ارسال اطلاعات ناموفق بود.');setStatus({type:'success',text:'اطلاعات با موفقیت ثبت شد. سپاس از همراهی شما.'});form.reset();}
  catch(err){setStatus({type:'error',text:err.message||'ارتباط با سرور برقرار نشد.'});}finally{setBusy(false);}}
 return <form className="site-form" onSubmit={submit}>{fields.map(f=><label className="field" key={f.name}><span>{f.label}</span>{f.options?<select name={f.name} required defaultValue=""><option value="" disabled>انتخاب کنید</option>{f.options.map(o=><option key={o}>{o}</option>)}</select>:f.type==='textarea'?<textarea name={f.name} required minLength={f.min||3} maxLength={f.max||1000} placeholder={f.placeholder||''}/>:<input name={f.name} type={f.type||'text'} required minLength={f.min||2} maxLength={f.max||100} pattern={f.pattern} placeholder={f.placeholder||''}/>}</label>)}<button className="btn btn-primary" disabled={busy}>{busy?'در حال ارسال...':button}<span>←</span></button>{status.text&&<p role="status" className={`form-status ${status.type}`}>{status.text}</p>}</form>
}
