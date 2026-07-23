"use client";

import {useRouter} from "next/navigation";
import {useEffect} from "react";

export default function LegacyHashBridge(){
  const router=useRouter();
  useEffect(()=>{
    if(window.location.hash==="#client")router.replace("/portal");
    if(window.location.hash==="#request")router.replace("/portal?request=1");
  },[router]);
  return null;
}
