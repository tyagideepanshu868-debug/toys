import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Phone, Menu, X, Leaf } from 'lucide-react';

interface HeaderProps {
  interestCount: number;
}

export const Header: React.FC<HeaderProps> = ({ interestCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-green-700 hover:text-green-800 transition-colors">
            <Leaf className="h-8 w-8" />
            <span className="text-xl font-bold">EcoTots</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${isActive('/') ? 'text-green-700' : 'text-gray-700 hover:text-green-600'}`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`font-medium transition-colors ${isActive('/products') ? 'text-green-700' : 'text-gray-700 hover:text-green-600'}`}
            >
              Toys
            </Link>
            <Link 
              to="/marketplace" 
              className={`font-medium transition-colors ${isActive('/marketplace') ? 'text-green-700' : 'text-gray-700 hover:text-green-600'}`}
            >
              Marketplace
            </Link>
            <Link 
              to="/sell" 
              className={`font-medium transition-colors ${isActive('/sell') ? 'text-green-700' : 'text-gray-700 hover:text-green-600'}`}
            >
              Sell Toys
            </Link>
            <Link 
              to="/about" 
              className={`font-medium transition-colors ${isActive('/about') ? 'text-green-700' : 'text-gray-700 hover:text-green-600'}`}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`font-medium transition-colors ${isActive('/contact') ? 'text-green-700' : 'text-gray-700 hover:text-green-600'}`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <a 
              href="tel:+18442026767"
              className="hidden sm:flex items-center space-x-2 text-green-700 hover:text-green-800 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+1 844 202 6767</span>
            </a>
            
            <Link 
              to="/interests" 
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
            >
              <ShoppingBag className="h-5 w-5" />
              {interestCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {interestCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className={`font-medium transition-colors ${isActive('/') ? 'text-green-700' : 'text-gray-700'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className={`font-medium transition-colors ${isActive('/products') ? 'text-green-700' : 'text-gray-700'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Toys
              </Link>
              <Link 
                to="/marketplace" 
                className={`font-medium transition-colors ${isActive('/marketplace') ? 'text-green-700' : 'text-gray-700'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Marketplace
              </Link>
              <Link 
                to="/sell" 
                className={`font-medium transition-colors ${isActive('/sell') ? 'text-green-700' : 'text-gray-700'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Sell Toys
              </Link>
              <Link 
                to="/about" 
                className={`font-medium transition-colors ${isActive('/about') ? 'text-green-700' : 'text-gray-700'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className={`font-medium transition-colors ${isActive('/contact') ? 'text-green-700' : 'text-gray-700'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <a 
                href="tel:+18442026767"
                className="flex items-center space-x-2 text-green-700 hover:text-green-800 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span className="font-medium">+1 844 202 6767</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};