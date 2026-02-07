import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, VolumeX, Volume2, ChevronLeft, ChevronRight } from 'lucide-react';

const CaseStudiesPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const testimonials = [
    {
      brand: 'Jewelry Brand',
      metric: '+154% YoY Growth',
      duration: '3-Month Sprint',
      category: 'E-Commerce'
    },
    {
      brand: 'Skincare Brand',
      metric: '0 to $1M Revenue',
      duration: '8-Month Journey',
      category: 'Beauty & Wellness'
    },
    {
      brand: 'Fashion Brand',
      metric: 'ROAS: 6.8x',
      duration: '6-Month Campaign',
      category: 'Fashion'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <section className="pt-[180px] pb-[100px] px-6 md:px-12 text-center">
        <div className="max-w-[1000px] mx-auto">
          <h1 className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-6 leading-tight">
            Case Studies
          </h1>
          <p className="font-['Cormorant_Garamond'] italic text-[28px] md:text-[32px] text-[#CCCCCC] leading-[1.4] mb-5">
            Scaling profitability through precision data.
          </p>
          <p className="font-['Inter'] text-[18px] text-[#AAAAAA] leading-[1.6] max-w-[700px] mx-auto">
            Real partnerships. Real results. Explore how we help high-growth e-commerce brands dominate their categories.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Case 1: Still Ring */}
          <div className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(45,1,6,0.2)]">
            <div className="inline-block bg-[#2D0106]/10 border border-[#2D0106]/30 text-[#2D0106] px-3 py-1.5 rounded-xl font-['DM_Sans'] text-[11px] uppercase tracking-wider mb-5">
              VERIFIED SUCCESS
            </div>
            <div className="w-full h-48 bg-white/5 rounded-lg mb-6 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1611166498484-5585e08d5656?w=800&q=80" 
                alt="Still Ring Brand"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <h3 className="font-['Cormorant_Garamond'] font-semibold text-[30px] md:text-[32px] text-white mb-4 leading-tight">
              The Partnership That Changed Everything
            </h3>
            <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6] mb-6">
              How we moved Still Ring from stagnation to market dominance through narrative-driven performance marketing.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-[#2D0106]/10 border border-[#2D0106]/30 text-[#2D0106] px-4 py-2 rounded-full font-['Inter'] text-[14px] font-medium">
                ROAS: +124%
              </span>
            </div>
            <a
              href="#still-ring"
              className="font-['Inter'] font-semibold text-[16px] text-[#2D0106] hover:drop-shadow-[0_0_8px_rgba(45,1,6,0.8)] transition-all"
            >
              View Deep Dive →
            </a>
          </div>

          {/* Case 2: Jewelry */}
          <div className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(45,1,6,0.2)]">
            <div className="inline-block bg-[#07172E]/10 border border-[#07172E]/30 text-[#07172E] px-3 py-1.5 rounded-xl font-['DM_Sans'] text-[11px] uppercase tracking-wider mb-5">
              NDA PROTECTED
            </div>
            <div className="w-full h-48 bg-white/5 rounded-lg mb-6 overflow-hidden flex items-center justify-center">
              <div className="w-16 h-16 bg-[#07172E] rounded-full flex items-center justify-center border border-white/5">
                <svg className="w-8 h-8 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="font-['Cormorant_Garamond'] font-semibold text-[30px] md:text-[32px] text-white mb-4 leading-tight">
              Scaling Luxury Jewelry via Omnichannel
            </h3>
            <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6] mb-6">
              Building a content engine that drove sustainable growth across paid and organic channels.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-[#2D0106]/10 border border-[#2D0106]/30 text-[#2D0106] px-4 py-2 rounded-full font-['Inter'] text-[14px] font-medium">
                ROAS: 6.2x
              </span>
            </div>
            <a
              href="#jewelry"
              className="font-['Inter'] font-semibold text-[16px] text-[#2D0106] hover:drop-shadow-[0_0_8px_rgba(45,1,6,0.8)] transition-all"
            >
              View Results →
            </a>
          </div>

          {/* Case 3: Skincare */}
          <div className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(45,1,6,0.2)]">
            <div className="inline-block bg-[#07172E]/10 border border-[#07172E]/30 text-[#07172E] px-3 py-1.5 rounded-xl font-['DM_Sans'] text-[11px] uppercase tracking-wider mb-5">
              NDA PROTECTED
            </div>
            <div className="w-full h-48 bg-white/5 rounded-lg mb-6 overflow-hidden flex items-center justify-center">
              <div className="w-16 h-16 bg-[#07172E] rounded-full flex items-center justify-center border border-white/5">
                <svg className="w-8 h-8 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
            </div>
            <h3 className="font-['Cormorant_Garamond'] font-semibold text-[30px] md:text-[32px] text-white mb-4 leading-tight">
              Skincare Growth: 0 to $1M in 8 Months
            </h3>
            <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6] mb-6">
              Complete Meta ad account rebuild that doubled profit margin through systematic testing.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-[#2D0106]/10 border border-[#2D0106]/30 text-[#2D0106] px-4 py-2 rounded-full font-['Inter'] text-[14px] font-medium">
                CPA: -38%
              </span>
            </div>
            <a
              href="#skincare"
              className="font-['Inter'] font-semibold text-[16px] text-[#2D0106] hover:drop-shadow-[0_0_8px_rgba(45,1,6,0.8)] transition-all"
            >
              View Results →
            </a>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-[140px] px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['Cormorant_Garamond'] font-bold text-[42px] md:text-[48px] text-white mb-4">
              Hear From Our Partners
            </h2>
            <p className="font-['Instrument_Serif'] text-[18px] text-[#CCCCCC]">
              Documented journeys of scale and profitability.
            </p>
          </div>

          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 w-14 h-14 rounded-full bg-black/70 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-[#2D0106]/50 hover:bg-[#2D0106]/10 hover:shadow-[0_0_20px_rgba(45,1,6,0.4)] transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 w-14 h-14 rounded-full bg-black/70 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-[#2D0106]/50 hover:bg-[#2D0106]/10 hover:shadow-[0_0_20px_rgba(45,1,6,0.4)] transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Video Container */}
            <div className="relative max-w-[900px] mx-auto">
              {/* Info Card */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-30 animate-in">
                <div className="bg-black/70 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-lg flex items-center gap-6 shadow-2xl">
                  <div className="flex flex-col border-r border-white/10 pr-6">
                    <span className="font-['DM_Sans'] text-[11px] text-white/40 uppercase tracking-widest mb-1">
                      {testimonials[currentSlide].category}
                    </span>
                    <span className="font-['Instrument_Serif'] text-[20px] text-white leading-none">
                      {testimonials[currentSlide].brand}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-[14px] font-medium text-[#2D0106]">
                      {testimonials[currentSlide].metric}
                    </span>
                    <span className="font-['DM_Sans'] text-[10px] text-white/40 uppercase tracking-wide">
                      {testimonials[currentSlide].duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Video Placeholder */}
              <div className="relative w-full aspect-video bg-[#0A0A0A] rounded-lg overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors duration-500">
                  <div className="w-20 h-20 rounded-full bg-[#2D0106]/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-[0_0_40px_rgba(45,1,6,0.4)] z-10">
                    <Play className="w-10 h-10 text-white ml-1 fill-white" />
                  </div>
                </div>

                {/* Mute Button */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-[#2D0106] transition-all z-20"
                >
                  {isMuted ? (
                    <VolumeX className="w-6 h-6 text-white/70" />
                  ) : (
                    <Volume2 className="w-6 h-6 text-white/70" />
                  )}
                </button>

                {/* Background Image */}
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80"
                  alt="Testimonial"
                  className="w-full h-full object-cover opacity-30"
                />
              </div>

              {/* Slide Indicators */}
              <div className="flex justify-center gap-4 mt-12">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`rounded-full transition-all ${
                      index === currentSlide
                        ? 'w-3 h-3 bg-[#2D0106] shadow-[0_0_10px_#2D0106]'
                        : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[140px] px-6 md:px-12 text-center">
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-['Cormorant_Garamond'] font-bold text-[54px] md:text-[60px] text-white mb-6 leading-tight">
            Ready to Engineer Your Success?
          </h2>
          <p className="font-['Instrument_Serif'] text-[20px] md:text-[22px] text-[#CCCCCC] mb-12">
            Book a discovery call and see how we become your media arm.
          </p>
          <a
            href="https://calendly.com/iemtiaz911/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#2D0106] text-white px-12 py-6 rounded-[10px] font-['Inter'] font-semibold text-[18px] transition-all duration-300 hover:scale-[1.08] hover:shadow-[0_0_50px_rgba(45,1,6,0.8)] hover:-translate-y-1"
          >
            Book Your Discovery Call
          </a>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
