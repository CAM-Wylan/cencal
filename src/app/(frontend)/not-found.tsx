import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page page--plain">
      <h1>That page isn&rsquo;t here</h1>
      <p>It may have moved. The homepage links to every service and project.</p>
      <Link className="btn" href="/">
        Go to the homepage
      </Link>
    </section>
  )
}
