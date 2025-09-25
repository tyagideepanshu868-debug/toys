import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import { SEO } from '../components/SEO';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactMethods = [
    {
      icon: <Phone className="h-8 w-8 text-green-600" />,
      title: 'Call Us',
      details: '+1 844 202 6767',
      description: 'Speak with our friendly team',
      action: 'tel:+18442026767'
    },
    {
      icon: <Mail className="h-8 w-8 text-blue-600" />,
      title: 'Email Us',
      details: 'hello@ecotots.com',
      description: 'Send us a message anytime',
      action: 'mailto:hello@ecotots.com'
    },
    {
      icon: <MapPin className="h-8 w-8 text-orange-600" />,
      title: 'Delivery Area',
      details: 'United States',
      description: 'Cash on delivery nationwide',
      action: null
    }
  ];

  const faqs = [
    {
      question: 'How does cash on delivery work?',
      answer: 'Simply place your order online or by phone, and pay when your toys arrive at your door. Our delivery team will collect payment upon delivery.'
    },
    {
      question: 'Are all toys really plastic-free?',
      answer: 'Yes! Every toy in our collection is 100% plastic-free, made from natural materials like wood, organic cotton, bamboo, and other sustainable materials.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Most orders arrive within 3-7 business days. We\'ll provide tracking information once your order ships.'
    },
    {
      question: 'Can I return a toy if my child doesn\'t like it?',
      answer: 'Absolutely! We offer a 30-day return policy. Items must be in original condition for a full refund.'
    }
  ];

  return (
    <>
      <SEO 
        title="Contact EcoTots - Plastic-Free Toy Questions & Support"
        description="Get in touch with EcoTots for questions about our plastic-free toys, cash on delivery service, or marketplace. Call +1 844 202 6767 or send a message."
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "mainEntity": {
            "@type": "Organization",
            "name": "EcoTots",
            "telephone": "+18442026767",
            "email": "hello@ecotots.com",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+18442026767",
              "contactType": "customer service",
              "areaServed": "US",
              "availableLanguage": "English"
            }
          }
        }}
      />
      
      <div className="min-h-screen bg-gray-50 pt-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Have questions about our plastic-free toys, need help with your order, or want to join our marketplace? 
              We're here to help!
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  {method.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                {method.action ? (
                  <a 
                    href={method.action}
                    className="text-xl font-bold text-green-600 hover:text-green-700 transition-colors block mb-2"
                  >
                    {method.details}
                  </a>
                ) : (
                  <p className="text-xl font-bold text-gray-900 mb-2">{method.details}</p>
                )}
                <p className="text-gray-600">{method.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MessageSquare className="h-6 w-6 mr-2 text-green-600" />
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    >
                      <option value="">Select Subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="order-support">Order Support</option>
                      <option value="marketplace">Marketplace Question</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            {/* Business Hours & FAQ */}
            <div className="space-y-8">
              {/* Business Hours */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Clock className="h-6 w-6 mr-2 text-blue-600" />
                  Business Hours
                </h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="text-gray-700">Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="text-gray-700">Saturday</span>
                    <span className="font-medium">10:00 AM - 4:00 PM EST</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Sunday</span>
                    <span className="font-medium text-gray-500">Closed</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Need immediate help?</strong> Call our 24/7 automated order status line: 
                    <a href="tel:+18442026767" className="font-semibold hover:underline ml-1">
                      +1 844 202 6767
                    </a>
                  </p>
                </div>
              </div>

              {/* Quick FAQ */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Quick Answers
                </h2>
                
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <details key={index} className="border-b border-gray-100 pb-4">
                      <summary className="cursor-pointer text-gray-900 font-medium hover:text-green-600 transition-colors">
                        {faq.question}
                      </summary>
                      <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="mt-12 bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Safety Concern or Emergency?</h3>
            <p className="text-red-700 mb-4">
              If you have immediate safety concerns about any toy, please call us immediately at 
              <a href="tel:+18442026767" className="font-bold hover:underline ml-1">+1 844 202 6767</a>
              or email <a href="mailto:safety@ecotots.com" className="font-bold hover:underline">safety@ecotots.com</a>
            </p>
            <p className="text-sm text-red-600">
              Your child's safety is our top priority. We're available 24/7 for urgent safety matters.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};