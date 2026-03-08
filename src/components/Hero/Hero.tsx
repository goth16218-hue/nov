import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Experience the Future of Driving</h1>
        <p className="hero-subtitle">Discover our premium selection of luxury vehicles designed for unparalleled performance, comfort, and elegance.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Explore Fleet</button>
          <button className="btn-secondary">Book a Test Drive</button>
        </div>
      </div>
    </section>
  );
}
