import React from 'react';
import { Leaf, Heart, Shield, Users, Award, Globe } from 'lucide-react';
import { SEO } from '../components/SEO';

export const AboutPage: React.FC = () => {
  const values = [
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: 'Sustainability First',
      description: 'Every toy we offer is 100% plastic-free, made from renewable materials that are kind to our planet.'
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Child Safety',
      description: 'All our toys meet the highest safety standards, using non-toxic finishes and child-safe materials.'
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: 'Handcrafted Quality',
      description: 'Each toy is lovingly handmade by skilled artisans, ensuring unique character and lasting durability.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Families' },
    { number: '50,000+', label: 'Toys Delivered' },
    { number: '100%', label: 'Plastic-Free' },
    { number: '5★', label: 'Average Rating' }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
      bio: 'Mother of two, environmental advocate, and passionate about sustainable parenting.'
    },
    {
      name: 'Michael Chen',
      role: 'Product Safety Director',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
      bio: 'Child safety expert with 15 years of experience in toy safety standards.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Artisan Relations',
      image: 'https://images.pexels.com/photos/1181685/pexels-photo-1181685.jpeg',
      bio: 'Connects with talented craftspeople worldwide to bring you the finest handmade toys.'
    }
  ];

  return (
    <>
      <SEO 
        title="About EcoTots - Our Mission for Plastic-Free Childhood | Handmade Toys"
        description="Learn about EcoTots' mission to provide safe, plastic-free toys for children. Meet our team, discover our values, and see how we're making a difference in sustainable parenting."
        structuredData={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "mainEntity": {
            "@type": "Organization",
            "name": "EcoTots",
            "description": "Leading provider of plastic-free, handmade toys for toddlers",
            "foundingDate": "2020",
            "founder": {
              "@type": "Person",
              "name": "Sarah Johnson"
            },
            "mission": "To provide safe, sustainable, plastic-free toys that spark imagination while protecting our planet",
            "employee": team.map(member => ({
              "@type": "Person",
              "name": member.name,
              "jobTitle": member.role,
              "image": member.image
            }))
          }
        }}
      />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Story & Mission
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe every child deserves safe, sustainable toys that spark imagination without harming our planet. 
              That's why we've dedicated ourselves to creating the most comprehensive collection of plastic-free, 
              handmade toys for toddlers.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  How EcoTots Began
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  It all started when our founder, Sarah Johnson, became a mother and realized how difficult 
                  it was to find truly safe, plastic-free toys for her toddler. Every toy aisle was filled 
                  with colorful plastic items, but she wanted something different - something natural, 
                  sustainable, and safe.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  After months of searching and connecting with artisans worldwide, Sarah discovered 
                  incredible handmade toys crafted from natural materials. The quality was exceptional, 
                  the craftsmanship beautiful, and most importantly, they were completely safe for children.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Today, EcoTots serves over 10,000 families across the United States, providing access 
                  to the finest plastic-free toys while supporting skilled artisans and promoting 
                  sustainable parenting practices.
                </p>
              </div>
              <div>
                <img 
                  src="https://images.pexels.com/photos/6262876/pexels-photo-6262876.jpeg" 
                  alt="Child playing with wooden toys"
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These principles guide everything we do, from selecting artisans to delivering your order
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
                  <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-green-600">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Our Impact by the Numbers
              </h2>
              <p className="text-xl text-green-100 opacity-90">
                See how we're making a difference in families' lives across America
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-green-100">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600">
                Passionate parents and experts dedicated to your child's safety and joy
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-green-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <Globe className="h-16 w-16 text-white mx-auto mb-8" />
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Our Mission for Tomorrow
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 leading-relaxed">
                We envision a world where every child grows up with safe, natural toys that inspire creativity 
                while teaching respect for our environment. Through our marketplace, we're also helping families 
                embrace circular economy principles - giving toys second lives and reducing waste.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/products"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Shop Our Collection
                </a>
                <a 
                  href="/marketplace"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                >
                  Join Our Marketplace
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications & Awards */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
              Recognized for Excellence
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Safety Certified</h3>
                <p className="text-gray-600 text-sm">All toys meet CPSC safety standards</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Leaf className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Eco-Certified</h3>
                <p className="text-gray-600 text-sm">Certified sustainable materials & practices</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Parent Approved</h3>
                <p className="text-gray-600 text-sm">4.9/5 rating from verified customers</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};