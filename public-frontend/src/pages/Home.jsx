import React, { useEffect, useState } from 'react';
import { getCars } from '../services/api';
import CarCard from '../components/CarCard';
import './Home.css';
import { ChevronRight } from 'lucide-react';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await getCars();
        setCars(data);
      } catch (error) {
        console.error("Failed to fetch cars", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const newCars = cars.filter(car => car.condition === 'New');
  const usedCars = cars.filter(car => car.condition === 'Used');

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">Find Your Dream <span className="text-gradient">Drive</span></h1>
            <p className="hero-subtitle">
              Discover the most extensive collection of premium new and used vehicles. Your next adventure starts here.
            </p>
            <div className="hero-buttons">
              <a href="#new-cars" className="btn btn-primary">
                Browse New <ChevronRight size={20} />
              </a>
              <a href="#used-cars" className="btn btn-outline">
                Explore Used
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* New Cars Section */}
      <section id="new-cars" className="car-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest <span className="text-gradient">Arrivals</span></h2>
            <p className="section-subtitle">Experience the newest models with cutting-edge technology.</p>
          </div>
          <div className="car-grid">
            {newCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Used Cars Section */}
      <section id="used-cars" className="car-section bg-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Certified <span className="text-gradient">Pre-Owned</span></h2>
            <p className="section-subtitle">High-quality used vehicles, thoroughly inspected for your peace of mind.</p>
          </div>
          <div className="car-grid">
            {usedCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
