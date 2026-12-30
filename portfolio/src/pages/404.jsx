import Link from "next/link"
export default function Missing() {
  return <section className="wrap missing">
    <span className="kicker">404</span>
    <h1>Page not found.</h1>
    <Link className="button primary" href="/">Back to the portfolio</Link>
  </section>
}
