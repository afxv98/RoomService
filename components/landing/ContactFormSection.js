'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    hotel: '',
    rooms: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log('Form submitted:', formData);
    alert('Thank you! We\'ll be in touch soon to schedule your pilot.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-copper font-bold uppercase tracking-widest text-xs">
            BOOK YOUR PILOT
          </span>
          <h2 className="text-4xl font-bold mt-2 mb-4 font-playfair">
            Ready to Fix Room Service?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Schedule a private demo and see how RoomService AI can transform your hotel's operations.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-sm shadow-lg border-l-4 border-copper">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-charcoal mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-charcoal mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper"
                  placeholder="john@hotel.com"
                />
              </div>

              <div>
                <label htmlFor="hotel" className="block text-sm font-bold text-charcoal mb-2">
                  Hotel Name *
                </label>
                <input
                  type="text"
                  id="hotel"
                  name="hotel"
                  required
                  value={formData.hotel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper"
                  placeholder="Grand Hotel"
                />
              </div>

              <div>
                <label htmlFor="rooms" className="block text-sm font-bold text-charcoal mb-2">
                  Number of Rooms *
                </label>
                <select
                  id="rooms"
                  name="rooms"
                  required
                  value={formData.rooms}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper"
                >
                  <option value="">Select...</option>
                  <option value="1-50">Up to 50 rooms</option>
                  <option value="51-100">51–100 rooms</option>
                  <option value="101-250">101–250 rooms</option>
                  <option value="251-400">251–400 rooms</option>
                  <option value="401-700">401–700 rooms</option>
                  <option value="700+">700+ rooms</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="phone" className="block text-sm font-bold text-charcoal mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm font-bold text-charcoal mb-2">
                  Additional Information
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper resize-none"
                  placeholder="Tell us about your current room service operation and what you'd like to achieve..."
                ></textarea>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <button
                type="submit"
                className="bg-copper text-white px-8 py-4 rounded-sm font-bold text-sm tracking-wide uppercase shadow-md hover:bg-copper-hover transition-all hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Request Private Demo
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              We'll respond within 24 hours to schedule your personalized demo.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
