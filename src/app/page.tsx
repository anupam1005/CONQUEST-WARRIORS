"use client";

import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin, Users, Target, TrendingUp, Award } from "lucide-react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    "Tele-calling Services",
    "Field Recovery Services", 
    "Digital & Personal Loan Collection",
    "Loan Recovery & Collection Services",
    "Recovery & Compliance Assistance for Government Financial Schemes",
    "Portfolio Handling & MIS Reporting",
    "Data Analytics",
    "Training & Workforce Management",
    "Tele-Sales & Field Sales Support",
    "Customer Support & After-Sales Services",
    "Documentation & Verification Services",
    "Back-Office & Documentation Support",
    "KYC, Verification & Compliance Support",
    "Call Centre Services for Government Departments"
  ];

  const teamStats = [
    { number: "48", label: "Field Executives", description: "Direct recovery and on-ground support" },
    { number: "40", label: "Tele-callers", description: "Continuous borrower followups and negotiations" },
    { number: "3", label: "Backend Executives", description: "Data processing and documentation" },
    { number: "3", label: "Supervisors", description: "Team monitoring and documentation" }
  ];

  const regionalPresence = [
    { state: "West Bengal", count: 14 },
    { state: "Odisha", count: 18 },
    { state: "Jharkhand", count: 9 },
    { state: "Bihar", count: 13 },
    { state: "Assam", count: 24 },
    { state: "Delhi", count: 16 }
  ];

  const portfolioClients = [
    { name: "Home Credit", type: "PL & Consumer BKT 180+" },
    { name: "FairCent", type: "BL BKT 180+" },
    { name: "Urban Money", type: "PL BKT 30-90, 90-180 & 180+" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/92fdde1d-13fd-4204-affb-eb37ec56a40c.png" 
                alt="Conquest Warriors Enterprises Logo" 
                className="h-12 w-12 rounded-full"
              />
              <div>
                <h1 className="text-xl font-bold text-primary-600 font-heading">CONQUEST WARRIORS</h1>
                <p className="text-sm text-gray-600">ENTERPRISES</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">About</a>
              <a href="#services" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Services</a>
              <a href="#team" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Team</a>
              <a href="#portfolio" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Portfolio</a>
              <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Contact</a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium">Home</a>
                <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium">About</a>
                <a href="#services" className="text-gray-700 hover:text-primary-600 font-medium">Services</a>
                <a href="#team" className="text-gray-700 hover:text-primary-600 font-medium">Team</a>
                <a href="#portfolio" className="text-gray-700 hover:text-primary-600 font-medium">Portfolio</a>
                <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium">Contact</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 font-heading">
                Professional <span className="text-primary-600">Debt Collection</span> & Financial Services
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Conquest Warriors Enterprises is a certified professional services organization specialized in debt collections, 
                debt initiation, and client servicing across India. We serve as a reliable partner for companies and government institutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-center">
                  Get Started
                </a>
                <a href="#services" className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors text-center">
                  Our Services
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b82cbb93-7aa2-4596-a639-9351e7ade262.png" 
                alt="Professional debt collection and financial services" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">7900+</div>
              <div className="text-gray-600">NBFC Loan Accounts</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">45+</div>
              <div className="text-gray-600">Crore Portfolio Value</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">95+</div>
              <div className="text-gray-600">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">6</div>
              <div className="text-gray-600">States Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-heading">About Our Company</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Conquest Warriors Enterprises is a certified professional services organization specialized in business of debt collections, 
                debt initiation, client servicing inbound & outbound call support. The firm has been set up to serve as a reliable partner 
                for companies & government across India.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                <strong>Clients First:</strong> At Conquest Warriors we believe in the needs of clients. We do everything in our power to work with you and work for you.
              </p>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Target className="mr-3 text-primary-600" size={24} />
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our vision is to build a trustworthy, performance-driven debt collection debt initiation client servicing agency 
                  that sets new standards in the business sector. We aspire to grow with our clients by delivering exceptional results 
                  and maintaining long-term partnerships based on reliability and transparency.
                </p>
              </div>
            </div>
            <div>
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c2442bce-dcb9-4b10-a8f7-6cf112fc203b.png" 
                alt="Professional team working together" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-heading">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive debt collection and financial services tailored to meet your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow hover:border-primary-200">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Award className="text-primary-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{service}</h3>
                    <p className="text-gray-600 text-sm">Professional and reliable service delivery with industry expertise</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-heading">Our Team</h2>
            <p className="text-xl text-gray-600">Experienced professionals dedicated to delivering exceptional results</p>
          </div>

          {/* Team Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {teamStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md">
                <div className="text-3xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Founders */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="flex items-center mb-6">
                <img 
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9b6d452d-a53a-43a3-945c-a48811815569.png" 
                  alt="Bikram Kumar Jha" 
                  className="w-20 h-20 rounded-full mr-4"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">BIKRAM KUMAR JHA</h3>
                  <p className="text-primary-600 font-semibold">Co-Founder</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                A dynamic entrepreneur with a solid background in Sales, Customer Service, Debt Recovery, and Logistics Operations. 
                With over seven years of diverse industry experience, he has built a strong foundation in business development and 
                client success management. He started his journey from field-level responsibilities and steadily grew into leadership roles.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="flex items-center mb-6">
                <img 
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c9740f2f-5e29-4a9f-911a-6380183c0ef0.png" 
                  alt="Jaydip Mahata" 
                  className="w-20 h-20 rounded-full mr-4"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">JAYDIP MAHATA</h3>
                  <p className="text-primary-600 font-semibold">Co-Founder</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                A visionary leader with a strong passion for business growth. With over six years of experience in industries like Banking, 
                NBFC, Financial Services & Recovery Operations, he has worked closely with top market players and understands ground-level 
                challenges as well as strategic business needs.
              </p>
            </div>
          </div>

          {/* Regional Presence */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Regional Presence</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {regionalPresence.map((region, index) => (
                <div key={index} className="bg-white rounded-lg p-4 text-center shadow-md">
                  <div className="text-2xl font-bold text-primary-600 mb-1">{region.count}</div>
                  <div className="text-sm font-medium text-gray-900">{region.state}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-heading">Our Portfolio</h2>
            <p className="text-xl text-gray-600">Proven track record with leading financial institutions</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Portfolio Stats */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Achievements</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <TrendingUp className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Successfully managed 7900+ NBFC loan accounts</div>
                    <div className="text-gray-600">Comprehensive portfolio management</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Award className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Portfolio value of 45+ crore</div>
                    <div className="text-gray-600">Covering DPD 30+, 60+, 90+ & 180+ buckets</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Users className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Expertise in secured recoveries</div>
                    <div className="text-gray-600">Mortgage & Personal Loan specialization</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Portfolio */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Clients</h3>
              <div className="space-y-4">
                {portfolioClients.map((client, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{client.name}</h4>
                    <p className="text-gray-600">{client.type}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-primary-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Overview</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-primary-600">5000</div>
                    <div className="text-sm text-gray-600">Accounts Handled</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary-600">55 Cr</div>
                    <div className="text-sm text-gray-600">Value Managed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-heading">Contact Us</h2>
            <p className="text-xl text-gray-600">Get in touch with our team for professional debt collection services</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Phone className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">03345228459</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Mail className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">contact@conquestwarriorse.in</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <MapPin className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-600">
                      GR-FR 24, PILKHANA 2ND BYE LANE LP - MPB<br />
                      C 76, HOWRAH - 711101
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Your phone number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b7baacd4-b408-4205-a52e-d9741611b218.png" 
                  alt="Conquest Warriors Logo" 
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <h3 className="text-lg font-bold">CONQUEST WARRIORS</h3>
                  <p className="text-sm text-gray-400">ENTERPRISES</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Professional debt collection and financial services across India. 
                Your trusted partner for reliable and efficient recovery solutions.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="#team" className="text-gray-400 hover:text-white transition-colors">Our Team</a></li>
                <li><a href="#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400">
                <p>📞 03345228459</p>
                <p>✉️ contact@conquestwarriorse.in</p>
                <p>📍 GR-FR 24, PILKHANA 2ND BYE LANE LP - MPB C 76, HOWRAH - 711101</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Conquest Warriors Enterprises. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}