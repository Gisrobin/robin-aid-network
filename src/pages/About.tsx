import React from 'react';
import { Heart, Users, Globe, Award, Target, Zap } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Target, value: '$2.5M+', label: 'Total Raised' },
    { icon: Users, value: '50K+', label: 'Lives Impacted' },
    { icon: Globe, value: '25+', label: 'Countries Served' },
    { icon: Award, value: '100+', label: 'Projects Completed' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion First',
      description: 'Every decision we make is guided by empathy and genuine care for the communities we serve.'
    },
    {
      icon: Zap,
      title: 'Maximum Impact',
      description: 'We focus on solutions that create lasting change and sustainable improvement in people\'s lives.'
    },
    {
      icon: Award,
      title: 'Complete Transparency',
      description: 'Every dollar donated is tracked and reported, ensuring full accountability to our supporters.'
    },
    {
      icon: Globe,
      title: 'Global Partnership',
      description: 'We work closely with local organizations to ensure culturally appropriate and effective solutions.'
    }
  ];

  const team = [
    {
         name: 'Robin Ezeobi',
      role: 'Managing Director',
      image: '/images/me.jpg',
      bio: 'worked with various NGOs to improve community health outcomes.'
    },
    {
      name: 'Sarah Chen',
      role: 'Executive Director',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: '15+ years in international development with focus on sustainable community solutions.'
    },
    {
      name: 'Marcus Johnson',
      role: 'Program Director',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Former Peace Corps volunteer with expertise in water sanitation and education programs.'
    },
    {
      name: 'Dr. Amara Okafor',
      role: 'Medical Advisor',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Public health specialist focusing on healthcare access in underserved communities.'
    },
    {
      name: 'David Park',
      role: 'Operations Manager',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Technology and logistics expert ensuring efficient resource distribution worldwide.'
    },
    {
   
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            About Robin Aid Network
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            We're a global nonprofit organization dedicated to creating sustainable positive change 
            in communities worldwide through transparent, impactful charitable initiatives.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600">
              To empower communities worldwide through sustainable charitable initiatives 
              that address critical needs and create lasting positive change.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-6">
              Robin Aid Network was founded on the belief that every person deserves access to basic human needs: 
              clean water, education, healthcare, food security, and safe shelter. Since our inception, we've 
              worked tirelessly to bridge the gap between generous donors and communities in need.
            </p>
            <p className="mb-6">
              What sets us apart is our commitment to transparency and local partnership. We don't just send 
              aid; we build relationships with local organizations who understand their communities' unique 
              challenges and cultural context. This approach ensures that our interventions are not only 
              effective but also sustainable long-term.
            </p>
            <p>
              Every dollar donated through Robin Aid Network is tracked from contribution to impact, with 
              regular reporting that shows exactly how funds are being used and what outcomes they're achieving. 
              We believe donors deserve to see the real-world impact of their generosity.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated professionals working every day to create positive change around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-emerald-600 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Join Our Mission?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Every donation, no matter the size, contributes to our shared goal of creating 
            a more equitable and compassionate world. Join thousands of supporters who 
            are making a real difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
            >
              Start Donating Today
            </a>
            <a
              href="/causes"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
            >
              Explore Our Causes
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;