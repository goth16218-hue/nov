import { useState } from 'react';
import type { FormEvent } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'test-drive',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulating API call
    console.log('Form submitted:', formData);
    setStatus('success');
    
    // Reset form after submission
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', phone: '', type: 'test-drive', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Ready to elevate your driving experience? Contact our specialists today for inquiries or test drives.</p>
        </div>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h3>Visit Us</h3>
                <p>100 Luxury Avenue<br/>Beverly Hills, CA 90210</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h3>Call Us</h3>
                <p>+1 (555) 123-4567<br/>Mon-Sat: 9am - 7pm</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <h3>Email Us</h3>
                <p>experience@novamotors.com<br/>support@novamotors.com</p>
              </div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            {status === 'success' && (
              <div style={{ padding: '1rem', background: '#dcfce3', color: '#166534', borderRadius: '12px', marginBottom: '1.5rem', fontWeight: 600 }}>
                Message sent successfully! We'll be in touch soon.
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="name" className="visually-hidden" style={{ display: 'none' }}>Full Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name" 
                required 
                className="form-input" 
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email" className="visually-hidden" style={{ display: 'none' }}>Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address" 
                  required 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone" className="visually-hidden" style={{ display: 'none' }}>Phone Number</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number" 
                  className="form-input" 
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="type" className="visually-hidden" style={{ display: 'none' }}>Inquiry Type</label>
              <select 
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="form-input custom-select"
              >
                <option value="test-drive">Book a Test Drive</option>
                <option value="inquiry">Vehicle Inquiry</option>
                <option value="service">Service & Maintenance</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message" className="visually-hidden" style={{ display: 'none' }}>Your Message</label>
              <textarea 
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message" 
                rows={5} 
                required 
                className="form-input form-textarea"
              ></textarea>
            </div>
            <button type="submit" className="submit-btn" aria-label="Send message">
              {status === 'success' ? 'Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
