export default function Brand({compact=false}){
  return <div className={`brand ${compact?"compact":""}`}><img src="/assets/apd-logo-transparent.png" alt="Advanced Predictive Data"/><span>ADVANCED<br/>PREDICTIVE DATA</span></div>;
}
