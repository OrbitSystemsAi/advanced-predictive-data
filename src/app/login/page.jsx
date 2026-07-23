import {Suspense} from "react";
import Login from "../../components/marketing/Login";

export const metadata={title:"Client Login | Advanced Predictive Data"};

export default function LoginPage(){
  return <Suspense fallback={null}><Login/></Suspense>;
}
