
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: 'ri-calendar-line',
      title: 'Easy Booking',
      description: 'Book your preferred time slot with just a few clicks'
    },
    {
      icon: 'ri-time-line',
      title: 'Real-time Schedule',
      description: 'View live availability and schedule updates'
    },
    {
      icon: 'ri-team-line',
      title: 'Team Management',
      description: 'Organize your team and manage group bookings'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Secure Payment',
      description: 'Safe and secure online payment processing'
    }
  ];

  const testimonials = [
    {
      name: 'Mike Johnson',
      role: 'Team Captain',
      content: 'Amazing facility! The booking system is so easy to use and the field quality is top-notch.',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20football%20player%20headshot%20smiling%20confident%20athletic%20young%20man%20wearing%20sports%20jersey%20against%20clean%20white%20background%20modern%20photography%20style&width=80&height=80&seq=testimonial-1&orientation=squarish'
    },
    {
      name: 'Sarah Williams',
      role: 'Football Enthusiast',
      content: 'Perfect for our weekly games. Great location, excellent facilities, and friendly staff.',
      avatar: 'https://readdy.ai/api/search-image?query=female%20football%20player%20portrait%20smiling%20athletic%20woman%20in%20sports%20attire%20against%20clean%20white%20background%20professional%20photography%20style&width=80&height=80&seq=testimonial-2&orientation=squarish'
    },
    {
      name: 'David Chen',
      role: 'League Organizer',
      content: 'We use this facility for our entire league. The online booking makes scheduling matches so much easier.',
      avatar: 'https://readdy.ai/api/search-image?query=young%20asian%20football%20coach%20headshot%20smiling%20professional%20sports%20instructor%20wearing%20coaching%20attire%20against%20clean%20white%20background%20modern%20photography&width=80&height=80&seq=testimonial-3&orientation=squarish'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-lg">
                <i className="ri-football-line text-white text-xl"></i>
              </div>
              <span className="font-['Pacifico'] text-2xl text-gray-800">FieldBook</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Home</Link>
              <Link href="/booking" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Book Now</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Schedule</Link>
              <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Contact</Link>
              <Link href="/booking" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer">Book Field</Link>
            </div>

            <button 
              className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className="ri-menu-line text-xl text-gray-700"></i>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t">
              <div className="flex flex-col space-y-3">
                <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Home</Link>
                <Link href="/booking" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Book Now</Link>
                <Link href="/schedule" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Schedule</Link>
                <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">About</Link>
                <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Contact</Link>
                <Link href="/booking" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer inline-block text-center">Book Field</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://readdy.ai/api/search-image?query=modern%20indoor%20football%20field%20soccer%20pitch%20with%20bright%20LED%20lighting%20artificial%20turf%20professional%20sports%20facility%20clean%20spacious%20interior%20with%20white%20walls%20and%20green%20field%20markings%20wide%20angle%20view&width=1920&height=1080&seq=hero-bg&orientation=landscape')`
        }}
      >
        <div className="w-full container mx-auto px-6 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Book Your Perfect
              <span className="text-green-400 block">Football Field</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Premium indoor football facility with real-time booking system. Reserve your slot, gather your team, and play at the best field in town.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/booking" className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer text-center">
                Book Now
              </Link>
              <Link href="/schedule" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer text-center">
                View Schedule
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose FieldBook?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the easiest way to book and manage your football field reservations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-lg mb-6">
                  <i className={`${feature.icon} text-2xl text-green-600`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Premium Indoor Facility</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our state-of-the-art indoor football field features professional-grade artificial turf, 
                optimal lighting, and climate control for year-round comfort. Perfect for matches, 
                training sessions, and tournaments.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-check-line text-green-600 text-xl"></i>
                  </div>
                  <span className="text-gray-700">FIFA-standard artificial turf</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-check-line text-green-600 text-xl"></i>
                  </div>
                  <span className="text-gray-700">Professional LED lighting system</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-check-line text-green-600 text-xl"></i>
                  </div>
                  <span className="text-gray-700">Climate-controlled environment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-check-line text-green-600 text-xl"></i>
                  </div>
                  <span className="text-gray-700">Changing rooms and equipment storage</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20indoor%20football%20field%20with%20artificial%20green%20turf%20bright%20LED%20lighting%20modern%20sports%20facility%20white%20walls%20clean%20spacious%20interior%20soccer%20goals%20and%20field%20markings&width=600&height=400&seq=facility-showcase&orientation=landscape"
                alt="Indoor football field"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Simple Pricing</h2>
            <p className="text-xl text-gray-600">Affordable rates for everyone</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Peak Hours</h3>
                <p className="text-gray-600">Weekdays 6-10pm, Weekends</p>
              </div>
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-gray-800">$80</span>
                <span className="text-gray-600">/hour</span>
              </div>
              <Link href="/booking" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer block text-center whitespace-nowrap">
                Book Peak Slot
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border-2 border-green-600 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">Most Popular</span>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Off-Peak Hours</h3>
                <p className="text-gray-600">Weekdays 9am-6pm</p>
              </div>
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-gray-800">$60</span>
                <span className="text-gray-600">/hour</span>
              </div>
              <Link href="/booking" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer block text-center whitespace-nowrap">
                Book Off-Peak
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Early Morning</h3>
                <p className="text-gray-600">Daily 6-9am</p>
              </div>
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-gray-800">$45</span>
                <span className="text-gray-600">/hour</span>
              </div>
              <Link href="/booking" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer block text-center whitespace-nowrap">
                Book Morning
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Players Say</h2>
            <p className="text-xl text-gray-600">Join hundreds of satisfied players</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl">
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover object-top mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Play?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Book your field now and experience the best indoor football facility in town
          </p>
          <Link href="/booking" className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer">
            Book Your Slot Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-lg">
                  <i className="ri-football-line text-white text-xl"></i>
                </div>
                <span className="font-['Pacifico'] text-2xl">FieldBook</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                The premier indoor football facility with easy online booking and world-class amenities.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/booking" className="text-gray-400 hover:text-white transition-colors cursor-pointer block">Book Field</Link>
                <Link href="/schedule" className="text-gray-400 hover:text-white transition-colors cursor-pointer block">View Schedule</Link>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors cursor-pointer block">About Us</Link>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors cursor-pointer block">Contact</Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-map-pin-line text-green-400"></i>
                  </div>
                  <span className="text-gray-400">123 Sports Avenue, City Center</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-phone-line text-green-400"></i>
                  </div>
                  <span className="text-gray-400">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-mail-line text-green-400"></i>
                  </div>
                  <span className="text-gray-400">info@fieldbook.com</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Operating Hours</h3>
              <div className="space-y-2 text-gray-400">
                <p>Monday - Friday: 6:00 AM - 11:00 PM</p>
                <p>Saturday - Sunday: 7:00 AM - 10:00 PM</p>
                <p>Holidays: 8:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2024 FieldBook. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
