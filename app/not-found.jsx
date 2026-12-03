import Link from 'next/link';
export default function NotFound(){return <section className="wrap section empty"><img style={{width:180,margin:'0 auto 15px'}} src="/media/electrical.svg" alt="Repair tools"/><h1>Page not found</h1><p>This page or repair service is unavailable.</p><Link className="button" href="/">Back to home</Link></section>}
