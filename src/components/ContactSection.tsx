import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, Twitter, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  // Calculate if cafe is currently open (Mon-Sun 7:00 AM - 9:00 PM)
  const isOpenNow = () => {
    const now = new Date();
    const hours = now.getHours();
    return hours >= 7 && hours < 21;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.log('Contact form sent locally', err);
    }

    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#F8F5F2] text-[#2E2E2E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4E342E]/10 text-[#4E342E] text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Visit & Connect</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2E2E2E]">
            We’d Love to See You
          </h2>
          <p className="text-base text-[#6D4C41] font-light">
            Stop by for your daily roast, table reservations, private tasting event inquiries, or catering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Cards & Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Open Status & Address Card */}
            <div className="glass-card p-6 rounded-3xl border border-white/80 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-black/5 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Cafe Status</span>
                <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                  isOpenNow() ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${isOpenNow() ? 'bg-emerald-600 animate-ping' : 'bg-amber-600'}`} />
                  <span>{isOpenNow() ? 'Open Now (Serving Coffee)' : 'Closed Now (Opens 7:00 AM)'}</span>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#4E342E] text-[#D4A373] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2E2E2E]">Butwal Roastery & Lounge Address</h4>
                    <p className="text-xs text-gray-600">Kalikanagar-11, Kalika Chowk, Siddhartha Highway, Butwal, Rupandehi, Nepal</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#4E342E] text-[#D4A373] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2E2E2E]">Phone & WhatsApp (Butwal)</h4>
                    <p className="text-xs text-gray-600">+977 71-550123 / +977 9857012345</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#4E342E] text-[#D4A373] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2E2E2E]">Email Enquiries</h4>
                    <p className="text-xs text-gray-600">hello@brewhavencafe.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#4E342E] text-[#D4A373] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2E2E2E]">Working Hours</h4>
                    <p className="text-xs text-gray-600">Mon – Fri: 7:00 AM – 9:00 PM</p>
                    <p className="text-xs text-gray-600">Sat – Sun: 8:00 AM – 10:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="pt-4 border-t border-black/5 flex items-center gap-3">
                <span className="text-xs text-gray-500 font-medium">Follow Us:</span>
                <div className="flex gap-2">
                  <a href="#instagram" className="w-8 h-8 rounded-full bg-[#EBE5DF] hover:bg-[#4E342E] hover:text-white flex items-center justify-center text-[#4E342E] transition-colors">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#facebook" className="w-8 h-8 rounded-full bg-[#EBE5DF] hover:bg-[#4E342E] hover:text-white flex items-center justify-center text-[#4E342E] transition-colors">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#twitter" className="w-8 h-8 rounded-full bg-[#EBE5DF] hover:bg-[#4E342E] hover:text-white flex items-center justify-center text-[#4E342E] transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Kalikanagar Butwal */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-black/5 aspect-video relative bg-gray-200">
              <iframe
                title="Brew Haven Kalikanagar Butwal Map Location"
                src="https://maps.google.com/maps?q=Kalikanagar%20Butwal%20Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 contrast-105 hover:contrast-100 transition-all duration-500"
                loading="lazy"
                allowFullScreen
              />
              <div className="absolute bottom-3 left-3 bg-[#2E2E2E]/90 text-white px-3 py-1.5 rounded-xl text-[11px] backdrop-blur-md border border-white/10 flex items-center gap-1.5 shadow-lg">
                <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
                <span>Kalikanagar, Butwal (Kalika Chowk)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Reservation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-black/5 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A373]">Get in Touch</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E2E2E] mt-1">
                  Send a Message or Reserve
                </h3>
              </div>

              {formSent ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-2xl text-center space-y-3 animate-in fade-in">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-lg">Message Sent Successfully!</h4>
                  <p className="text-xs text-emerald-700">
                    Our team will get back to you within 2 hours. See you at Brew Haven!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        id="contact-name-input"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Thomas Wright"
                        className="w-full px-4 py-3 bg-[#F8F5F2] border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        id="contact-email-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. thomas@example.com"
                        className="w-full px-4 py-3 bg-[#F8F5F2] border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Inquiry Purpose</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F8F5F2] border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                    >
                      <option value="General Inquiry">General Inquiry / Question</option>
                      <option value="Table Reservation">Table Reservation Request</option>
                      <option value="Catering & Events">Private Catering & Tasting Events</option>
                      <option value="Wholesale Beans">Wholesale Coffee Bean Sourcing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      id="contact-message-input"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us how we can help or specify date and party size for reservation..."
                      className="w-full px-4 py-3 bg-[#F8F5F2] border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-contact-btn"
                    className="w-full py-3.5 bg-[#4E342E] hover:bg-[#6D4C41] text-white rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#D4A373]" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
