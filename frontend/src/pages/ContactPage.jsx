import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${BACKEND_URL}/api/contact`, formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <section className="pt-[180px] pb-[100px] px-6 md:px-12 text-center">
        <div className="max-w-[800px] mx-auto">
          <h1 className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-6 leading-tight">
            At The Frontier Of New Media
          </h1>
          <p className="font-['Cormorant_Garamond'] italic text-[24px] md:text-[28px] text-[#CCCCCC] leading-[1.4]">
            Global reach and innovative partnerships.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Globe Section */}
          <div className="text-center">
            <div className="relative w-full max-w-[400px] aspect-square mx-auto mb-8">
              <div className="w-full h-full rounded-full border border-white/5 flex items-center justify-center bg-gradient-radial from-[#2D0106]/10 via-transparent to-transparent">
                <div className="text-[120px]">🌍</div>
              </div>
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#2D0106] rounded-full animate-ping opacity-75"></div>
              <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-[#2D0106] rounded-full animate-ping opacity-75 animation-delay-200"></div>
              <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-[#2D0106] rounded-full animate-ping opacity-75 animation-delay-400"></div>
            </div>
            <p className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.2em] text-[#666666] mb-2">
              CYPRUS • NEW YORK • IRELAND • HONG KONG • INDIA
            </p>
            <p className="font-['Instrument_Serif'] text-[16px] italic text-[#999999]">
              Our client base
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 md:p-10">
            <h2 className="font-['Cormorant_Garamond'] font-semibold text-[32px] md:text-[36px] text-white mb-8">
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-['DM_Sans'] text-[11px] uppercase tracking-[0.1em] text-[#999999] ml-1 block">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-black/40 border border-white/[0.05] rounded-lg px-4 py-3 font-['Inter'] text-[16px] text-white focus:border-[#2D0106] focus:ring-1 focus:ring-[#2D0106] outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-['DM_Sans'] text-[11px] uppercase tracking-[0.1em] text-[#999999] ml-1 block">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-black/40 border border-white/[0.05] rounded-lg px-4 py-3 font-['Inter'] text-[16px] text-white focus:border-[#2D0106] focus:ring-1 focus:ring-[#2D0106] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-['DM_Sans'] text-[11px] uppercase tracking-[0.1em] text-[#999999] ml-1 block">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="w-full bg-black/40 border border-white/[0.05] rounded-lg px-4 py-3 font-['Inter'] text-[16px] text-white focus:border-[#2D0106] focus:ring-1 focus:ring-[#2D0106] outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-['DM_Sans'] text-[11px] uppercase tracking-[0.1em] text-[#999999] ml-1 block">
                    Service Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/[0.05] rounded-lg px-4 py-3 font-['Inter'] text-[16px] text-white focus:border-[#2D0106] focus:ring-1 focus:ring-[#2D0106] outline-none transition-colors appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option value="ai-ugc">AI UGC</option>
                    <option value="meta-ads">Meta Ads</option>
                    <option value="organic-content">Organic Content</option>
                    <option value="full-suite">Full Suite</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-['DM_Sans'] text-[11px] uppercase tracking-[0.1em] text-[#999999] ml-1 block">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="How can we help you?"
                  className="w-full bg-black/40 border border-white/[0.05] rounded-lg px-4 py-3 font-['Inter'] text-[16px] text-white focus:border-[#2D0106] focus:ring-1 focus:ring-[#2D0106] outline-none transition-colors resize-vertical"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#2D0106] text-white py-4 rounded-lg font-['DM_Sans'] font-bold text-[14px] uppercase tracking-[0.1em] transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(45,1,6,0.6)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
