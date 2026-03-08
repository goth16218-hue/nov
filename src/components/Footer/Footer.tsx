import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">Nova Motors</h2>
            <p className="footer-desc">Curating the world's most luxurious and high-performance vehicles for discerning drivers since 2010.</p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Instagram">IG</a>
              <a href="#" className="social-link" aria-label="Twitter">X</a>
              <a href="#" className="social-link" aria-label="LinkedIn">LI</a>
              <a href="#" className="social-link" aria-label="YouTube">YT</a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3 className="footer-heading">Vehicles</h3>
            <ul>
              <li><a href="#">Sports Cars</a></li>
              <li><a href="#">Luxury Sedans</a></li>
              <li><a href="#">Electric Fleet</a></li>
              <li><a href="#">SUVs</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h3 className="footer-heading">Company</h3>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h3 className="footer-heading">Legal</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nova Motors Elite. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
