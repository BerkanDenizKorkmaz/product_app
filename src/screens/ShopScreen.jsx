import React, { useState, useEffect } from 'react';
import '../App.css';

export default function ShopScreen() {
  // --- Carousel State & Logic ---
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  
  const totalSlides = 5; // The number of dots/slides you have

  // Auto-play timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 3000); // Changes every 3 seconds

    // Cleanup timer if the component unmounts or the slide changes manually
    return () => clearInterval(timer);
  }, [currentSlide]);

  // Handle manual swiping
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const distance = touchStartX - touchEndX;
    const swipeThreshold = 50; // Minimum pixel distance to register a swipe

    if (distance > swipeThreshold) {
      // Swiped Left -> Go to Next Slide
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    } else if (distance < -swipeThreshold) {
      // Swiped Right -> Go to Previous Slide
      setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    }
    
    setTouchStartX(null); // Reset after swipe
  };

  // --- Mock Data & Components ---
  const perfectProducts = [
    { id: 1, title: 'Amazing T-shirt', price: '€ 12.00' },
    { id: 2, title: 'Fabulous Pants', price: '€ 15.00' },
    { id: 3, title: 'Cool Sneakers', price: '€ 45.00' }, 
  ];

  const summerProducts = [
    { id: 4, title: 'Summer Hat', price: '€ 8.00' },
    { id: 5, title: 'Sunglasses', price: '€ 25.00' },
    { id: 6, title: 'Beach Towel', price: '€ 10.00' },
  ];

  const ProductCard = ({ title, price }) => (
    <div className="product-card">
      <div className="product-image-placeholder">
        <span className="image-icon">🖼️</span>
      </div>
      <div className="product-details">
        <span className="product-title">{title}</span>
        <span className="product-price">{price}</span>
      </div>
    </div>
  );

  return (
    <div className="shop-screen-container">
      
      {/* Interactive Carousel Banner */}
      <div 
        className="carousel-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          className="carousel-track" 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Creating 5 mock slides */}
          {[...Array(totalSlides)].map((_, index) => (
            <div key={index} className={`slide slide-${index + 1}`}>
              {/* You can place actual images inside these divs later */}
              <span className="slide-text">Slide {index + 1}</span>
            </div>
          ))}
        </div>

        {/* Dynamic Dots */}
        <div className="carousel-dots">
          {[...Array(totalSlides)].map((_, index) => (
            <span 
              key={index} 
              className={`dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)} // Allows tapping dots to navigate
            ></span>
          ))}
        </div>
      </div>

      {/* Section 1: Perfect for you */}
      <div className="shop-section">
        <div className="section-header">
          <h3 className="shop-section-title">Perfect for you</h3>
          <button className="see-more-btn">See more</button>
        </div>
        <div className="horizontal-scroll">
          {perfectProducts.map(product => (
            <ProductCard key={product.id} title={product.title} price={product.price} />
          ))}
        </div>
      </div>

      {/* Section 2: For this summer */}
      <div className="shop-section">
        <div className="section-header">
          <h3 className="shop-section-title">For this summer</h3>
          <button className="see-more-btn">See more</button>
        </div>
        <div className="horizontal-scroll">
          {summerProducts.map(product => (
            <ProductCard key={product.id} title={product.title} price={product.price} />
          ))}
        </div>
      </div>

    </div>
  );
}