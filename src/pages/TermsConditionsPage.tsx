import React from 'react';
import { SEO } from '../components/SEO';

export const TermsConditionsPage: React.FC = () => {
  return (
    <>
      <SEO 
        title="Terms & Conditions | EcoTots Plastic-Free Toys"
        description="Read the terms and conditions for shopping at EcoTots, including our cash on delivery policy, marketplace rules, and toy safety guidelines."
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                <strong>Last updated:</strong> {new Date().toLocaleDateString()}
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-700 mb-4">
                  By accessing and using EcoTots' website and services, including our plastic-free toy shop and marketplace, 
                  you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, 
                  please do not use our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Our Services</h2>
                <p className="text-gray-700 mb-4">EcoTots provides:</p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Retail sales of handmade, plastic-free toys for toddlers</li>
                  <li>Cash on delivery services across the United States</li>
                  <li>Online marketplace for buying and selling used plastic-free toys</li>
                  <li>Customer support via phone (+1 844 202 6767) and email</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Cash on Delivery Policy</h2>
                <p className="text-gray-700 mb-4">
                  Our cash on delivery (COD) service is available across the United States:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Payment is due upon delivery of your order</li>
                  <li>Orders must be confirmed by phone or through our website</li>
                  <li>You must be present to receive and pay for your order</li>
                  <li>If payment cannot be collected, the order will be returned</li>
                  <li>Additional handling fees may apply for returned COD orders</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Product Quality and Safety</h2>
                <p className="text-gray-700 mb-4">
                  All our toys are designed with safety in mind:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Made from natural, non-toxic materials</li>
                  <li>100% plastic-free construction</li>
                  <li>Suitable for toddlers aged 1-5 years (unless otherwise specified)</li>
                  <li>Handcrafted by skilled artisans</li>
                  <li>Regular quality checks and safety testing</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Marketplace Terms</h2>
                <p className="text-gray-700 mb-4">
                  When using our marketplace to buy or sell toys:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Sellers must provide accurate descriptions of their items</li>
                  <li>Only plastic-free, safe toys suitable for children are allowed</li>
                  <li>Sellers are responsible for the condition and safety of their items</li>
                  <li>EcoTots facilitates transactions but is not party to sales between users</li>
                  <li>Disputes between buyers and sellers should be resolved directly</li>
                  <li>We reserve the right to remove listings that violate our guidelines</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Returns and Refunds</h2>
                <p className="text-gray-700 mb-4">
                  For items purchased directly from EcoTots:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Returns accepted within 30 days of delivery</li>
                  <li>Items must be in original condition</li>
                  <li>Customer is responsible for return shipping costs</li>
                  <li>Refunds processed within 5-7 business days</li>
                  <li>Damaged items will be replaced at no charge</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Liability Limitations</h2>
                <p className="text-gray-700 mb-4">
                  While we strive for the highest quality and safety standards:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Adult supervision is always required during play</li>
                  <li>Check toys regularly for wear and damage</li>
                  <li>Follow age recommendations for each toy</li>
                  <li>EcoTots is not liable for misuse of products</li>
                  <li>Our liability is limited to the purchase price of the item</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Intellectual Property</h2>
                <p className="text-gray-700 mb-4">
                  The EcoTots website, logo, and content are protected by copyright and trademark laws. 
                  You may not use our intellectual property without written permission.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. User Conduct</h2>
                <p className="text-gray-700 mb-4">Users agree not to:</p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Use our services for illegal activities</li>
                  <li>Post false or misleading information</li>
                  <li>Harass or abuse other users</li>
                  <li>Attempt to compromise website security</li>
                  <li>Violate any applicable laws or regulations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Privacy</h2>
                <p className="text-gray-700 mb-4">
                  Your privacy is important to us. Please review our Privacy Policy to understand 
                  how we collect, use, and protect your information.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Changes to Terms</h2>
                <p className="text-gray-700 mb-4">
                  We reserve the right to modify these terms at any time. Changes will be effective 
                  immediately upon posting. Continued use of our services constitutes acceptance of the new terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Information</h2>
                <p className="text-gray-700 mb-4">
                  For questions about these terms or our services, contact us:
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-gray-700 mb-2">
                    <strong>Phone:</strong> +1 844 202 6767
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Email:</strong> support@ecotots.com
                  </p>
                  <p className="text-gray-700">
                    <strong>Business Hours:</strong> Monday - Friday, 9 AM - 6 PM EST
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Governing Law</h2>
                <p className="text-gray-700 mb-4">
                  These terms are governed by the laws of the United States. Any disputes will be 
                  resolved in accordance with applicable federal and state laws.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};