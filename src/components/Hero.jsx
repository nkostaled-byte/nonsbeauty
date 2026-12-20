import { ArrowRight, ArrowUpRight } from '../icons.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <img
          src="/hero-backdrop.webp"
          srcSet="/hero-backdrop-900.webp 900w, /hero-backdrop.webp 1400w"
          sizes="(max-width: 920px) 100vw, 56vw"
          width="1400"
          height="1875"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-title">
            <span className="hero-cap">Beauty</span>{' '}
            <span className="hero-script">that speaks</span>
          </h1>
          <p className="hero-tagline">Before you do.</p>
          <p className="hero-sub">Soft glam, lashes and bridal makeup at the studio in eZamokuhle, or at your place in Amersfoort, Daggakraal and Volkrust.</p>
          <div className="hero-actions">
            <a className="btn hero-book" href="#book">
              Book an appointment <ArrowUpRight />
            </a>
            <a className="hero-link" href="#services">
              View services &amp; pricing <ArrowRight />
            </a>
          </div>
          <p className="hero-meta">
            <span>Makeup R350</span><i aria-hidden="true">·</i>
            <span>Lash application only R50</span><i aria-hidden="true">·</i>
            <span>Bridal on request</span>
          </p>
        </div>
      </div>
    </section>
  );
}
