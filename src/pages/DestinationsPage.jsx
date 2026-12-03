import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';

export default function DestinationsPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Destinations</span>
          </nav>
          <h1 className="page-banner-title">Explore Nepal &amp; Beyond</h1>
          <p className="page-banner-sub">From high-altitude Sherpa trails to tranquil lakes and sacred Himalayan kingdoms.</p>
        </div>
      </section>

      <section className="tours-section">
        <div className="container">
          <div className="dest-grid">
            {DESTINATIONS.map((d) => (
              <article key={d.slug} className="dest-card">
                <img src={d.img} alt={d.title} />
                <div className="dest-body">
                  <span className="dest-tag">{d.tag}</span>
                  <h2>{d.title}</h2>
                  <p>{d.desc}</p>
                  <Link to={`/package/${d.slug}`} className="btn btn-orange btn-pill">{d.cta} &rarr;</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
