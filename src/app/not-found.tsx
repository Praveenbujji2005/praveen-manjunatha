import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page on Praveen Manjunatha Patel's portfolio could not be found.",
};

export default function NotFound() {
  return (
    <main className="nf-page">
      <p className="mono-label">404 · Not found</p>
      <h1 className="sec-title">
        <span className="st-a">Missing </span>
        <span className="st-b">frame.</span>
      </h1>
      <p className="rc-line-text">This route is outside the artboard. Return to the main portfolio or open the contact page.</p>
      <div className="ctas">
        <Link className="btn" href="/">Back home →</Link>
        <Link className="link" href="/contact">Contact page</Link>
      </div>
    </main>
  );
}
