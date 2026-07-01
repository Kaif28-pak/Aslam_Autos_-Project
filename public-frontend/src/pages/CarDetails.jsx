import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCarById } from '../services/api';
import { ArrowLeft, CheckCircle, Calendar, Gauge, Fuel, Settings, Zap } from 'lucide-react';
import './CarDetails.css';

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const data = await getCarById(id);
        setCar(data);
      } catch (error) {
        console.error("Failed to fetch car", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container error-container">
        <h2>Car not found</h2>
        <Link to="/" className="btn btn-primary mt-4">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="car-details-page">
      <div className="container pt-8 pb-16">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} /> Back to Inventory
        </Link>
        
        <div className="details-grid animate-fade-in">
          {/* Left Column: Image & Gallery */}
          <div className="details-image-section">
            <div className="main-image-wrapper glass">
              <img src={car.image} alt={`${car.make} ${car.model}`} className="main-image" />
              <div className="badge-condition">{car.condition}</div>
            </div>
            
            <div className="description-card glass mt-8">
              <h3>Vehicle Overview</h3>
              <p>{car.description}</p>
            </div>
          </div>
          
          {/* Right Column: Info & Actions */}
          <div className="details-info-section">
            <div className="info-card glass">
              <h1 className="details-title">{car.make} {car.model}</h1>
              <p className="details-price">${car.price.toLocaleString()}</p>
              
              <div className="specs-grid">
                <div className="spec-item">
                  <Calendar className="spec-icon" />
                  <div>
                    <span className="spec-label">Year</span>
                    <p className="spec-value">{car.year}</p>
                  </div>
                </div>
                <div className="spec-item">
                  <Gauge className="spec-icon" />
                  <div>
                    <span className="spec-label">Mileage</span>
                    <p className="spec-value">{car.mileage.toLocaleString()} mi</p>
                  </div>
                </div>
                <div className="spec-item">
                  <Fuel className="spec-icon" />
                  <div>
                    <span className="spec-label">Fuel Type</span>
                    <p className="spec-value">{car.fuelType}</p>
                  </div>
                </div>
                <div className="spec-item">
                  <Settings className="spec-icon" />
                  <div>
                    <span className="spec-label">Transmission</span>
                    <p className="spec-value">{car.transmission}</p>
                  </div>
                </div>
              </div>
              
              <div className="action-buttons">
                <button className="btn btn-primary btn-large">Schedule Test Drive</button>
                <button className="btn btn-outline btn-large">Contact Sales</button>
              </div>
            </div>
            
            <div className="features-card glass mt-8">
              <h3>Premium Features</h3>
              <ul className="features-list">
                <li><CheckCircle size={18} className="text-secondary" /> Navigation System</li>
                <li><CheckCircle size={18} className="text-secondary" /> Bluetooth Connectivity</li>
                <li><CheckCircle size={18} className="text-secondary" /> Backup Camera</li>
                <li><CheckCircle size={18} className="text-secondary" /> Premium Audio System</li>
                <li><CheckCircle size={18} className="text-secondary" /> Leather Seats</li>
                <li><CheckCircle size={18} className="text-secondary" /> Apple CarPlay / Android Auto</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
