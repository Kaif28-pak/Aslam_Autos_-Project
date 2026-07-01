import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Fuel, Gauge } from 'lucide-react';
import './CarCard.css';

const CarCard = ({ car }) => {
  return (
    <div className="car-card glass animate-fade-in">
      <div className="car-image-wrapper">
        <img src={car.image} alt={`${car.make} ${car.model}`} className="car-image" />
        <div className="car-condition-badge">
          {car.condition}
        </div>
      </div>
      <div className="car-content">
        <div className="car-header">
          <h3 className="car-title">{car.make} {car.model}</h3>
          <span className="car-year">{car.year}</span>
        </div>
        
        <p className="car-price">${car.price.toLocaleString()}</p>
        
        <div className="car-features">
          <div className="feature">
            <Gauge size={16} />
            <span>{car.mileage.toLocaleString()} mi</span>
          </div>
          <div className="feature">
            <Fuel size={16} />
            <span>{car.fuelType}</span>
          </div>
          <div className="feature">
            <Settings size={16} />
            <span>{car.transmission}</span>
          </div>
        </div>
        
        <Link to={`/car/${car.id}`} className="btn btn-primary w-full mt-4">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
