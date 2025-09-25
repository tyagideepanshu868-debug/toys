import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { SellPage } from './pages/SellPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { InterestsPage } from './pages/InterestsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { Product } from './components/ProductCard';

function App() {
  const [interests, setInterests] = useState<Product[]>([]);

  const handleShowInterest = (product: Product) => {
    if (interests.some(item => item.id === product.id)) {
      setInterests(interests.filter(item => item.id !== product.id));
    } else {
      setInterests([...interests, product]);
    }
  };

  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header interestCount={interests.length} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route 
                path="/products" 
                element={
                  <ProductsPage 
                    interests={interests} 
                    onShowInterest={handleShowInterest} 
                  />
                } 
              />
              <Route 
                path="/marketplace" 
                element={
                  <MarketplacePage 
                    interests={interests} 
                    onShowInterest={handleShowInterest} 
                  />
                } 
              />
              <Route path="/sell" element={<SellPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route 
                path="/interests" 
                element={
                  <InterestsPage 
                    interests={interests} 
                    onRemoveInterest={handleShowInterest} 
                  />
                } 
              />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-conditions" element={<TermsConditionsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;