import { useState } from 'react';
import './Cars.css';
import car1 from '../../assets/cars/car1.jpg';
import car2 from '../../assets/cars/car2.jpg';
import car3 from '../../assets/cars/car3.jpg';
import car4 from '../../assets/cars/car4.jpg';
import car5 from '../../assets/cars/car5.jpg';
import car6 from '../../assets/cars/car6.jpg';
import car7 from '../../assets/cars/car7.jpg';
import car8 from '../../assets/cars/car8.jpg';
import car9 from '../../assets/cars/car9.jpg';
import car10 from '../../assets/cars/car10.jpg';
import car11 from '../../assets/cars/car11.jpg';
import car12 from '../../assets/cars/car12.jpg';
import car13 from '../../assets/cars/car13.jpg';
import car14 from '../../assets/cars/car14.jpg';
import car15 from '../../assets/cars/car15.jpg';
import car16 from '../../assets/cars/car16.jpg';
import car17 from '../../assets/cars/car17.jpg';
import car18 from '../../assets/cars/car18.jpg';
import car19 from '../../assets/cars/car19.jpg';
import car20 from '../../assets/cars/car20.jpg';

const MOCK_CARS = [
  { id: 1, name: 'Porsche 911 GT3', type: 'Track Performance', price: '$169,700', specs: '502 hp • 0-60 in 3.2s', image: car1 },
  { id: 2, name: 'Tesla Model S Plaid', type: 'Electric Innovation', price: '$89,990', specs: '1,020 hp • 0-60 in 1.99s', image: car2 },
  { id: 3, name: 'Mercedes-AMG GT', type: 'Luxury Coupe', price: '$132,700', specs: '469 hp • 0-60 in 3.9s', image: car3 },
  { id: 4, name: 'Audi RS e-tron GT', type: 'Electric Performance', price: '$147,100', specs: '637 hp • 0-60 in 3.1s', image: car4 },
  { id: 5, name: 'BMW M8 Competition', type: 'Luxury Coupe', price: '$136,800', specs: '617 hp • 0-60 in 3.0s', image: car5 },
  { id: 6, name: 'Aston Martin Vantage', type: 'Sports Car', price: '$146,986', specs: '503 hp • 0-60 in 3.6s', image: car6 },
  { id: 7, name: 'Ferrari F8 Tributo', type: 'Supercar', price: '$280,000', specs: '710 hp • 0-60 in 2.9s', image: car7 },
  { id: 8, name: 'Lamborghini Huracán', type: 'Supercar', price: '$212,000', specs: '602 hp • 0-60 in 2.5s', image: car8 },
  { id: 9, name: 'McLaren 720S', type: 'Supercar', price: '$305,000', specs: '710 hp • 0-60 in 2.8s', image: car9 },
  { id: 10, name: 'Bentley Continental GT', type: 'Grand Tourer', price: '$238,325', specs: '650 hp • 0-60 in 3.5s', image: car10 },
  { id: 11, name: 'Rolls-Royce Wraith', type: 'Ultra Luxury', price: '$343,000', specs: '624 hp • 0-60 in 4.4s', image: car11 },
  { id: 12, name: 'Maserati MC20', type: 'Supercar', price: '$215,000', specs: '621 hp • 0-60 in 2.9s', image: car12 },
  { id: 13, name: 'Acura NSX Type S', type: 'Hybrid Supercar', price: '$171,495', specs: '600 hp • 0-60 in 2.7s', image: car13 },
  { id: 14, name: 'Lexus LC 500', type: 'Luxury Coupe', price: '$94,300', specs: '471 hp • 0-60 in 4.4s', image: car14 },
  { id: 15, name: 'Polestar 1', type: 'Hybrid Coupe', price: '$155,000', specs: '619 hp • 0-60 in 4.2s', image: car15 },
  { id: 16, name: 'Jaguar F-Type R', type: 'Sports Car', price: '$108,500', specs: '575 hp • 0-60 in 3.5s', image: car16 },
  { id: 17, name: 'Alfa Romeo Giulia Quadrifoglio', type: 'Performance Sedan', price: '$81,850', specs: '505 hp • 0-60 in 3.8s', image: car17 },
  { id: 18, name: 'Nissan GT-R Nismo', type: 'Track Performance', price: '$215,690', specs: '600 hp • 0-60 in 2.5s', image: car18 },
  { id: 19, name: 'Chevrolet Corvette Z06', type: 'Sports Car', price: '$105,300', specs: '670 hp • 0-60 in 2.6s', image: car19 },
  { id: 20, name: 'Pagani Huayra', type: 'Hypercar', price: '$3,400,000', specs: '791 hp • 0-60 in 2.8s', image: car20 },
];

export default function Cars() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="cars" className="cars-section">
      <div className="cars-container">
        <div className="section-header">
          <h2 className="section-title">Featured Vehicles</h2>
          <p className="section-subtitle">Experience engineering mastery across our premium collection of luxury automobiles.</p>
        </div>
        
        <div className="cars-grid">
          {(showAll ? MOCK_CARS : MOCK_CARS.slice(0, 6)).map(car => (
            <div key={car.id} className="car-card">
              <div className="car-image-container">
                <img src={car.image} alt={car.name} className="car-image" loading="lazy" />
                <div className="car-type-badge">{car.type}</div>
              </div>
              <div className="car-details">
                <div className="car-info-header">
                  <h3 className="car-name">{car.name}</h3>
                  <p className="car-price">Starting at {car.price}</p>
                </div>
                <p className="car-specs">{car.specs}</p>
                <button className="car-action-btn">Configure & Order</button>
              </div>
            </div>
          ))}
        </div>
        
        {!showAll && MOCK_CARS.length > 6 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
            <button 
              className="car-action-btn" 
              style={{ maxWidth: '300px' }} 
              onClick={() => setShowAll(true)}
            >
              View More Cars
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
