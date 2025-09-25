import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Shield, Truck, Heart, Star, ArrowRight, Phone } from 'lucide-react';
import { SEO } from '../components/SEO';

export const HomePage: React.FC = () => {
  const features = [
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: '100% Plastic-Free',
      description: 'Made from natural materials like wood, organic cotton, and bamboo'
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Safe & Non-Toxic',
      description: 'All toys are tested for safety and made with child-safe finishes'
    },
    {
      icon: <Truck className="h-8 w-8 text-orange-600" />,
      title: 'Cash on Delivery',
      description: 'Pay when you receive your order - available across USA'
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: 'Handmade with Love',
      description: 'Each toy is carefully crafted by skilled artisans'
    }
  ];

  const featuredProducts = [
    {
      name: 'Wooden Building Blocks Set',
      image: 'https://images.pexels.com/photos/6262876/pexels-photo-6262876.jpeg',
      price: '$45',
      rating: 4.8
    },
    {
      name: 'Organic Cotton Soft Toys',
      image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg',
      price: '$25',
      rating: 4.9
    },
    {
      name: 'Natural Wood Puzzle',
      image: 'https://images.pexels.com/photos/4473775/pexels-photo-4473775.jpeg',
      price: '$35',
      rating: 4.7
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'California',
      text: 'Amazing quality toys! My daughter loves her wooden blocks and I love that they\'re completely safe and plastic-free.',
      rating: 5
    },
    {
      name: 'Mike Chen',
      location: 'Texas',
      text: 'Fast delivery with cash on delivery option made it so convenient. The toys are beautifully crafted.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      location: 'Florida',
      text: 'Perfect for eco-conscious parents. High quality, safe materials, and my kids absolutely love them!',
      rating: 5
    }
  ];

  return (
    <>
      <SEO />
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Safe, Natural <span className="text-green-600">Plastic-Free</span> Toys for Your Little Ones
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Discover our collection of handmade, eco-friendly toys crafted from natural materials. 
                  Safe for toddlers, kind to the planet, delivered with cash on delivery across USA.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to="/products" 
                    className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <a 
                    href="tel:+18442026767"
                    className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-colors flex items-center justify-center space-x-2"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/6262876/pexels-photo-6262876.jpeg" 
                  alt="Child playing with wooden toys"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold">4.9/5 Rating</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Over 1000+ Happy Parents</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Choose EcoTots?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're committed to providing safe, sustainable toys that spark imagination while protecting our planet
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center group hover:scale-105 transition-transform">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Featured Toys
              </h2>
              <p className="text-xl text-gray-600">
                Our most popular plastic-free toys loved by parents and children alike
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {featuredProducts.map((product, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-green-600">{product.price}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link 
                to="/products" 
                className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
              >
                <span>View All Toys</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Marketplace CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Have Toys to Sell? Join Our Marketplace!
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Turn your gently used plastic-free toys into cash. List them on our marketplace and connect with parents looking for sustainable options.
              </p>
              <Link 
                to="/sell" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
              >
                <span>Start Selling</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                What Parents Say
              </h2>
              <p className="text-xl text-gray-600">
                Real reviews from satisfied customers across the USA
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <div className="flex text-yellow-400 mb-4">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-green-600">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Ready to Give Your Child the Best?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of parents who choose safe, sustainable toys. Call us now or browse our collection online.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:+18442026767"
                  className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
                >
                  <Phone className="h-5 w-5" />
                  <span>+1 844 202 6767</span>
                </a>
                <Link 
                  to="/products" 
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors inline-flex items-center space-x-2"
                >
                  <span>Browse Toys</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};