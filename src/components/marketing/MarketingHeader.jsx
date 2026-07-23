"use client";

import {ArrowUpRight,Menu} from "lucide-react";
import Link from "next/link";
import {useState} from "react";
import Brand from "../shared/Brand";

export default function MarketingHeader(){
  const[open,setOpen]=useState(false);
  return <header className="site-header"><a href="#top"><Brand/></a><button className="menu" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(value=>!value)}><Menu/></button><nav className={open?"open":""}><a href="#services">Services</a><a href="#approach">Approach</a><a href="#portal">Client portal</a><Link className="text-btn" href="/login">Log in</Link><Link className="button" href="/login?request=1">Request work <ArrowUpRight size={17}/></Link></nav></header>;
}
