import React, { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CropAnalyzer from './components/CropAnalyzer';
import ProductShowcase from './components/ProductShowcase';
import Newsletter from './components/Newsletter';

function App() {
  const analyzeRef = useRef<HTMLDivElement>(null);

  const scrollToAnalyze = () => {
    analyzeRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero onAnalyzeClick={scrollToAnalyze} />
      <div ref={analyzeRef}>
        <CropAnalyzer />
      </div>
      <ProductShowcase />
      <Newsletter />
    </div>
  );
}

export default App;