import React, { useState, useEffect } from 'react';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { image: '/images/hero1.jpg', caption: 'Latest Kerala Styles' },
    { image: '/images/hero2.jpg', caption: 'Shop the Trend' },
    { image: '/images/hero3.jpg', caption: 'Comfort & Elegance' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div>
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Kerala Store</h1>
      </header>

      {/* Hero Section */}
      <section className="relative h-64 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute w-full h-full transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.image} alt={slide.caption} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white">
              <h2 className="text-2xl font-bold mb-2">{slide.caption}</h2>
              <a href="#products" className="bg-yellow-500 px-4 py-2 rounded-lg">Shop Now</a>
            </div>
          </div>
        ))}
      </section>

      {/* Products Section */}
      <section id="products" className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <img src="/images/sample1.jpg" alt="Kurta" className="w-full h-40 object-cover mb-2" />
          <h3 className="font-semibold">Kurta</h3>
          <p>₹1200</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <img src="/images/sample2.jpg" alt="Saree" className="w-full h-40 object-cover mb-2" />
          <h3 className="font-semibold">Saree</h3>
          <p>₹2500</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <img src="/images/sample3.jpg" alt="Sandals" className="w-full h-40 object-cover mb-2" />
          <h3 className="font-semibold">Sandals</h3>
          <p>₹800</p>
        </div>
      </section>
    </div>
  );
}

export default App;
