"use client";
import { useState } from "react";
export function ContactPage(){
 const [form,setForm]=useState({firstName:"",lastName:"",email:"",subject:"",message:""}); const [sent,setSent]=useState(false);
 const change=(key:keyof typeof form)=>(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>setForm({...form,[key]:e.target.value});
 async function submit(e:React.FormEvent){e.preventDefault();const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});if(res.ok)setSent(true)}
 return <section className="wix-contact"><h1><span/>Get in Touch with me!</h1><form onSubmit={submit} className="wix-contact-form"><div className="wix-name-row"><label>First Name *<input required value={form.firstName} onChange={change("firstName")}/></label><label>Last Name *<input required value={form.lastName} onChange={change("lastName")}/></label></div><label>Email *<input type="email" required value={form.email} onChange={change("email")}/></label><label>Subject<input value={form.subject} onChange={change("subject")}/></label><label>Message<textarea required value={form.message} onChange={change("message")}/></label><button type="submit">{sent?"Sent":"Send"}</button></form></section>
}
