'use client';
export default function ErrorPage({reset}){return <section className="wrap section empty"><h2>We couldn’t load this page</h2><p>Please try again.</p><button className="button" onClick={reset}>Try again</button></section>}
