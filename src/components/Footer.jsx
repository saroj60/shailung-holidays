import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <img
              src="/assets/images/shailung-logo.jpg"
              alt="Shailung Holidays Logo"
              className="brand-logo-img footer-logo-img"
            />
            <div className="brand-text">
              <span className="brand-name"><span className="white">Shailung</span> <span className="orange">Holidays</span></span>
              <span className="brand-tagline light">Tours &amp; Travels Pvt. Ltd.</span>
            </div>
          </Link>
          <p className="footer-desc">
            Licensed Himalayan tour &amp; trekking operator based in Kathmandu. Crafting unforgettable journeys across Nepal, Bhutan, and Tibet.
          </p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/tours">Tour Packages</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Top Destinations</h4>
          <ul>
            <li><Link to="/package/everest-base-camp-trek">Everest Base Camp</Link></li>
            <li><Link to="/package/kathmandu-valley-tour">Kathmandu Valley</Link></li>
            <li><Link to="/package/pokhara-getaway">Pokhara &amp; Annapurna</Link></li>
            <li><Link to="/package/bhutan-tour-package">Bhutan Cultural Tours</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>Thamel, Kathmandu, Nepal</li>
            <li><a href="tel:+97714791234">+977 1-4791234</a></li>
            <li><a href="mailto:info@shailungholidays.com.np">info@shailungholidays.com.np</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2026 Shailung Holidays Tours &amp; Travels Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
