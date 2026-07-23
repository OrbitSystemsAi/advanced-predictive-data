import Link from "next/link";

export default function NotFound(){
  return <main className="empty-feature"><h1>Page not found.</h1><p>The page you requested is not part of this APD prototype.</p><Link className="button" href="/">Return home</Link></main>;
}
