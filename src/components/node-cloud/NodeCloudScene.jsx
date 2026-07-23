"use client";

import dynamic from "next/dynamic";

const NodeCloud=dynamic(()=>import("./NodeCloud"),{
  ssr:false,
  loading:()=> <div className="node-cloud-loading">INITIALIZING DECISION NETWORK…</div>,
});

export default function NodeCloudScene(){
  return <div className="signal-art"><NodeCloud/></div>;
}
