"use client";

import {useEffect,useRef,useState} from "react";
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {RotateCcw} from "lucide-react";

const DOMAINS=[
  {name:"Finance",color:0x1464ff,center:[-1.75,1.2,.4]},
  {name:"Data",color:0x18d8f2,center:[1.65,1.15,-.3]},
  {name:"Technology",color:0x4f8cff,center:[1.65,-1.25,.55]},
  {name:"Operations",color:0x00a9e8,center:[-1.55,-1.25,-.45]},
];
const NODE_NAMES=["Revenue","Margin","Forecast","Capital","Risk","Customer","Market","Demand","Signals","Models","Platforms","Architecture","Automation","Security","Workflow","Capacity","Quality","People","Delivery","Growth"];

function seeded(seed){let value=seed;return()=>{value=(value*9301+49297)%233280;return value/233280}}

export default function NodeCloud(){
  const mountRef=useRef(null);
  const resetRef=useRef(null);
  const [hover,setHover]=useState(null);
  const [fallback,setFallback]=useState(false);

  useEffect(()=>{
    const mount=mountRef.current;
    if(!mount)return;
    const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})}catch{
      // WebGL capability is only known after the client mount attempt.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFallback(true);
      return;
    }
    renderer.setClearColor(0x000000,0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<700?1.35:1.8));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene=new THREE.Scene();
    scene.fog=new THREE.FogExp2(0x06152d,.055);
    const camera=new THREE.PerspectiveCamera(42,1,.1,100);
    camera.position.set(0,.1,10.5);
    const controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;
    controls.dampingFactor=.055;
    controls.enablePan=false;
    controls.enableZoom=false;
    controls.minDistance=4.55;
    controls.maxDistance=15;
    controls.autoRotate=!reduceMotion;
    controls.autoRotateSpeed=.42;
    controls.rotateSpeed=.55;
    controls.zoomSpeed=.65;
    controls.target.set(0,0,0);

    const graph=new THREE.Group();
    scene.add(graph);
    const random=seeded(42);
    const nodeGeometry=new THREE.IcosahedronGeometry(.115,2);
    const coreGeometry=new THREE.IcosahedronGeometry(.29,3);
    const interactive=[];
    const positions=[];
    const domainNodes=[];

    DOMAINS.forEach((domain,domainIndex)=>{
      const cluster=[];
      for(let i=0;i<14;i++){
        const spread=.72+(i%4)*.12;
        const position=new THREE.Vector3(
          domain.center[0]+(random()-.5)*spread*2,
          domain.center[1]+(random()-.5)*spread*1.7,
          domain.center[2]+(random()-.5)*2.6
        );
        positions.push(position);
        cluster.push(positions.length-1);
        const material=new THREE.MeshBasicMaterial({color:i%4===0?0xffffff:domain.color,transparent:true,opacity:i%4===0?.92:.78});
        const mesh=new THREE.Mesh(nodeGeometry,material);
        mesh.position.copy(position);
        mesh.userData={label:`${domain.name} · ${NODE_NAMES[(domainIndex*5+i)%NODE_NAMES.length]}`,domain:domain.name,baseColor:material.color.clone()};
        graph.add(mesh);
        interactive.push(mesh);
      }
      domainNodes.push(cluster);
    });

    const coreMaterial=new THREE.MeshBasicMaterial({color:0x18d8f2});
    const core=new THREE.Mesh(coreGeometry,coreMaterial);
    core.userData={label:"Decision intelligence",domain:"APD",baseColor:coreMaterial.color.clone()};
    graph.add(core);
    interactive.push(core);

    const linePoints=[];
    domainNodes.forEach((cluster)=>{
      cluster.forEach((nodeIndex,i)=>{
        const source=positions[nodeIndex];
        if(i<6)linePoints.push(new THREE.Vector3(0,0,0),source);
        if(i>0){const previous=positions[cluster[Math.floor((i-1)/2)]];linePoints.push(previous,source)}
      });
    });
    for(let i=0;i<4;i++)linePoints.push(positions[domainNodes[i][2]],positions[domainNodes[(i+1)%4][4]]);
    const lineGeometry=new THREE.BufferGeometry().setFromPoints(linePoints);
    const lines=new THREE.LineSegments(lineGeometry,new THREE.LineBasicMaterial({color:0x1f83ff,transparent:true,opacity:.32}));
    graph.add(lines);

    const halo=new THREE.Mesh(new THREE.SphereGeometry(3.45,32,16),new THREE.MeshBasicMaterial({color:0x0b55d6,wireframe:true,transparent:true,opacity:.045}));
    graph.add(halo);

    scene.add(new THREE.AmbientLight(0xffffff,1));
    const raycaster=new THREE.Raycaster();
    const pointer=new THREE.Vector2(4,4);
    const projectedCore=new THREE.Vector3();
    const coreWorld=new THREE.Vector3();
    const cameraSpaceCore=new THREE.Vector3();
    let active=null;
    let frame=0;
    let running=false;

    const resize=()=>{
      const {clientWidth:width,clientHeight:height}=mount;
      renderer.setSize(width,height,false);
      camera.aspect=width/Math.max(height,1);
      camera.updateProjectionMatrix();
    };
    const observer=new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const updatePointer=(event)=>{
      const rect=renderer.domElement.getBoundingClientRect();
      pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
      pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
    };
    const leave=()=>{pointer.set(4,4);setHover(null)};
    const zoomNearCore=(event)=>{
      const rect=renderer.domElement.getBoundingClientRect();
      core.getWorldPosition(coreWorld);
      projectedCore.copy(coreWorld).project(camera);
      const centerX=rect.left+(projectedCore.x+1)*rect.width/2;
      const centerY=rect.top+(1-projectedCore.y)*rect.height/2;
      cameraSpaceCore.copy(coreWorld).applyMatrix4(camera.matrixWorldInverse);
      const depth=Math.max(.1,Math.abs(cameraSpaceCore.z));
      const visibleWorldHeight=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*depth;
      const pixelsPerWorldUnit=rect.height/visibleWorldHeight;
      const zoomRadius=(.29*2)*2*core.scale.x*pixelsPerWorldUnit;
      if(Math.hypot(event.clientX-centerX,event.clientY-centerY)>zoomRadius)return;
      event.preventDefault();
      const offset=camera.position.clone().sub(controls.target);
      const nextDistance=THREE.MathUtils.clamp(offset.length()*Math.exp(event.deltaY*.001),controls.minDistance,controls.maxDistance);
      camera.position.copy(controls.target).add(offset.normalize().multiplyScalar(nextDistance));
      controls.update();
    };
    renderer.domElement.addEventListener("pointermove",updatePointer,{passive:true});
    renderer.domElement.addEventListener("pointerleave",leave,{passive:true});
    renderer.domElement.addEventListener("wheel",zoomNearCore,{passive:false});

    resetRef.current=()=>{camera.position.set(0,.1,10.5);controls.target.set(0,0,0);controls.update()};
    const animationStarted=performance.now();
    const render=()=>{
      if(!running)return;
      frame=requestAnimationFrame(render);
      const elapsed=(performance.now()-animationStarted)/1000;
      if(!reduceMotion){core.scale.setScalar(1+Math.sin(elapsed*2.2)*.08);halo.rotation.y=elapsed*.035}
      controls.update();
      raycaster.setFromCamera(pointer,camera);
      const hit=raycaster.intersectObjects(interactive,false)[0]?.object||null;
      if(hit!==active){
        if(active){active.scale.setScalar(1);active.material.color.copy(active.userData.baseColor)}
        active=hit;
        if(active){active.scale.setScalar(1.8);active.material.color.set(0xffffff);setHover(active.userData)}else setHover(null);
        renderer.domElement.style.cursor=active?"pointer":"grab";
      }
      renderer.render(scene,camera);
    };
    const start=()=>{
      if(running)return;
      running=true;
      render();
    };
    const stop=()=>{
      running=false;
      cancelAnimationFrame(frame);
    };
    start();

    const visibility=()=>{if(document.hidden)stop();else start()};
    document.addEventListener("visibilitychange",visibility);
    return()=>{
      stop();
      document.removeEventListener("visibilitychange",visibility);
      renderer.domElement.removeEventListener("pointermove",updatePointer);
      renderer.domElement.removeEventListener("pointerleave",leave);
      renderer.domElement.removeEventListener("wheel",zoomNearCore);
      observer.disconnect();
      controls.dispose();
      nodeGeometry.dispose();coreGeometry.dispose();lineGeometry.dispose();
      graph.traverse(object=>{if(object.material)object.material.dispose?.();if(object.geometry&&!([nodeGeometry,coreGeometry,lineGeometry].includes(object.geometry)))object.geometry.dispose?.()});
      renderer.dispose();
      renderer.domElement.remove();
    };
  },[]);

  return <div className="node-cloud-shell">
    <div className="gridlines"/>
    <div ref={mountRef} className="node-cloud-canvas" aria-hidden="true"/>
    {fallback&&<img className="node-cloud-fallback" src="/assets/apd-logo-transparent.png" alt=""/>}
    <div className="node-cloud-instruction">DRAG TO ROTATE <span>·</span> SCROLL NEAR CENTER TO ZOOM</div>
    <button className="node-cloud-reset" onClick={()=>resetRef.current?.()} aria-label="Reset 3D node cloud view"><RotateCcw size={15}/> RESET VIEW</button>
    <div className={`node-cloud-tooltip ${hover?"visible":""}`}><span>{hover?.domain||"APD"}</span><b>{hover?.label||"Decision intelligence"}</b></div>
    <span className="data-label d1">SIGNALS<br/><b>12,642</b></span>
    <span className="data-label d2">DECISIONS<br/><b>98,761</b></span>
    <span className="data-label d3">MODELS<br/><b>24.8</b></span>
    <p className="sr-only">Interactive three-dimensional network of finance, data, technology, and operations signals connected to decision intelligence.</p>
  </div>;
}
