import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Trusted by 500+ clients in Kolkata
        </div>

        <h1>
          Find Best{" "}
          <span className="gradient-text">Decorators & Caterers</span>{" "}
          in Kolkata
        </h1>

        <p>
          Planning a wedding, birthday, or puja? Get instant quotes from
          verified vendors — no calls, no hassle. Just fill a quick form
          and we'll connect you.
        </p>

        <Link href="/quote">
          <button className="btn btn-primary" id="get-quote-btn">
            Get Instant Quote →
          </button>
        </Link>

        <div className="features">
          <div className="feature-card">
            <span className="feature-icon">🎨</span>
            <span className="feature-label">Decorators</span>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🍽️</span>
            <span className="feature-label">Caterers</span>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎉</span>
            <span className="feature-label">Event Planners</span>
          </div>
        </div>
      </section>
    </div>
  );
}
