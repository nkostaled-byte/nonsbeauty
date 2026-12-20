import { WHATSAPP_URL } from '../data.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-tag">Beauty that speaks <em>before you do.</em></p>
          </div>
          <div className="footer-cols">
            <div>
              <h4>Explore</h4>
              <a href="#looks">The looks</a>
              <a href="#services">Services</a>
              <a href="#book">Bookings</a>
            </div>
            <div>
              <h4>Studio</h4>
              <p>Amersfoort, eZamokuhle<br />Mpumalanga, South Africa</p>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="tel:+27842931263">084 293 1263</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>
              <a href="https://www.instagram.com/nons_beauty/" target="_blank" rel="noopener">@nons_beauty</a>
            </div>
          </div>
        </div>
        <p className="footer-word" aria-hidden="true">Nons Beauty</p>
        <div className="footer-bottom">
          <span>© {year} Nons Beauty. All rights reserved.</span>
          <span>Makeup · Lash application · Bridal</span>
        </div>
      </div>
    </footer>
  );
}
