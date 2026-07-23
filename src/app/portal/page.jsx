import {Suspense} from "react";
import Portal from "../../components/portal/Portal";

export const metadata={title:"Client Workspace | Advanced Predictive Data"};

export default function PortalPage(){
  return <Suspense fallback={null}><Portal/></Suspense>;
}
