import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title">Redefining the Luxury Driving Experience</h2>
          <p className="about-text">
            Founded on the principles of excellence and innovation, Nova Motors has been the premier destination for discerning drivers since 2010. We don't just sell cars; we deliver unparalleled driving experiences.
          </p>
          <p className="about-text">
            Our curated collection represents the pinnacle of automotive engineering, combining breathtaking performance with uncompromising comfort. Every vehicle in our fleet is meticulously maintained to ensure your journey is nothing short of perfection.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5k+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Premium Vehicles</span>
            </div>
          </div>
        </div>
        <div className="about-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80" 
            alt="Luxury car showcase" 
            className="about-image"
          />
          <div className="about-experience-badge">
            <span className="badge-text">Premium<br/>Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
}
