"use client";

import {ArrowUpRight,LockKeyhole,X} from "lucide-react";
import {useRouter,useSearchParams} from "next/navigation";
import {useState} from "react";
import Brand from "../shared/Brand";

export default function Login(){
  const[mode,setMode]=useState("login");
  const router=useRouter();
  const searchParams=useSearchParams();
  const destination=searchParams.get("request")==="1"?"/portal?request=1":"/portal";
  return <div className="modal-backdrop"><section className="auth-modal"><button className="modal-close" aria-label="Close" onClick={()=>router.push("/")}><X/></button><Brand/><h2>{mode==="login"?"Welcome back.":"Create your client access."}</h2><p>{mode==="login"?"Continue to your APD client workspace.":"Set up secure access for your organization."}</p><form onSubmit={event=>{event.preventDefault();router.push(destination)}}>{mode==="signup"&&<label>Full name<input required placeholder="Your name"/></label>}<label>Work email<input type="email" required placeholder="you@company.com"/></label><label>Password<input type="password" required placeholder="••••••••"/></label><button className="button">{mode==="login"?"Log in":"Create account"} <ArrowUpRight size={17}/></button></form><button className="switch" onClick={()=>setMode(mode==="login"?"signup":"login")}>{mode==="login"?"New client? Create access":"Already have access? Log in"}</button><small><LockKeyhole/> Prototype access — authentication provider connection pending.</small></section></div>;
}
