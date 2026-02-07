import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const HomePage = () => {
  const [metricsVisible, setMetricsVisible] = useState(false);
  const [metrics, setMetrics] = useState({
    roi: 0,
    views: 0,
    brands: 0,
    rating: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMetricsVisible(true);
          }
        });
      },
      { threshold: 0.4 }
    );

    const metricsSection = document.getElementById('metrics-section');
    if (metricsSection) {
      observer.observe(metricsSection);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (metricsVisible) {
      animateNumber('roi', 120, 1500);
      animateNumber('views', 50, 1500);
      animateNumber('brands', 12, 1500);
      animateNumber('rating', 4.9, 1500);
    }
  }, [metricsVisible]);

  const animateNumber = (key, target, duration) => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setMetrics(prev => ({ ...prev, [key]: target }));
        clearInterval(timer);
      } else {
        setMetrics(prev => ({ ...prev, [key]: Math.floor(start * 10) / 10 }));
      }
    }, 16);
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <section className="relative pt-[220px] pb-[180px] px-6 md:px-12 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] blur-[120px] rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-[1000px] mx-auto">
          <div className="mb-10">
            <span className="inline-block bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full text-[12px] uppercase tracking-[0.2em] text-[#CCCCCC] font-['DM_Sans']">
              ● ENGINEERING CONVERSIONS FOR ECOM BRANDS
            </span>
          </div>

          <h1 className="font-['Cormorant_Garamond'] font-bold text-[72px] md:text-[96px] leading-[1.1] text-white mb-6">
            Most Agencies Create Content.<br />
            We Engineer Conversions.
          </h1>

          <p className="font-['Cormorant_Garamond'] italic text-[28px] md:text-[36px] text-[#CCCCCC] leading-[1.4] mb-5 max-w-[900px] mx-auto">
            Launch videos, AI UGC, and Meta ads that don't just look good—they're built to scale revenue.
          </p>

          <p className="font-['Inter'] text-[18px] md:text-[20px] text-[#AAAAAA] leading-[1.6] mb-12 max-w-[800px] mx-auto">
            For ecommerce brands spending $20K-100K+ monthly who are done with pretty content that doesn't perform.
          </p>

          <div className="flex flex-col md:flex-row gap-5 justify-center items-center">
            <a
              href="https://calendly.com/iemtiaz911/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#2D0106] text-white px-10 py-5 rounded-[10px] font-['Inter'] font-semibold text-[18px] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(45,1,6,0.7)] hover:-translate-y-1 inline-block"
            >
              Start Engineering Conversions
            </a>
            <Link
              to="/case-studies"
              className="group bg-transparent border-2 border-[#07172E] text-white px-10 py-[18px] rounded-[10px] font-['Inter'] font-medium text-[18px] transition-all duration-300 hover:bg-[#07172E]/10 hover:shadow-[0_0_30px_rgba(7,23,46,0.4)] hover:scale-[1.02] inline-block"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section id="metrics-section" className="py-[100px] px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20">
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-2">
              {metrics.roi}%
            </div>
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.2em] text-[#666666]">
              AVG. ROI BOOST
            </div>
          </div>
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-2">
              {metrics.views}M+
            </div>
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.2em] text-[#666666]">
              VIEWS MANAGED
            </div>
          </div>
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-2">
              {metrics.brands}+
            </div>
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.2em] text-[#666666]">
              ACTIVE BRANDS
            </div>
          </div>
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-2">
              {metrics.rating}/5
            </div>
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.2em] text-[#666666]">
              PARTNER RATING
            </div>
          </div>
        </div>
      </section>

      {/* What We Do - Services */}
      <section className="py-[160px] px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-20">
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.3em] text-[#666666] mb-4">
              SERVICES
            </div>
            <h2 className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white mb-4">
              What We Do
            </h2>
            <p className="font-['Instrument_Serif'] text-[22px] md:text-[24px] text-[#CCCCCC]">
              Three systems engineered for one outcome: revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {/* Card 1: AI UGC */}
            <div className="group service-card bg-white/[0.02] border border-white/[0.08] rounded-2xl p-12 relative overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:bg-white/[0.04] hover:border-white/[0.15] hover:shadow-[0_40px_80px_rgba(0,0,0,0.8)]">
              <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#2D0106]/40 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="font-['DM_Sans'] text-[14px] text-[#666666] mb-6 group-hover:text-[#2D0106] transition-colors duration-400">
                  01
                </div>
                <h3 className="font-['Cormorant_Garamond'] font-semibold text-[42px] md:text-[48px] text-white leading-[1.2] mb-5 group-hover:scale-[1.02] transition-transform duration-300">
                  AI-Powered UGC Engine
                </h3>
                <p className="font-['Inter'] text-[18px] text-[#AAAAAA] leading-[1.7] mb-8">
                  Scalable, authentic AI-generated user content. 20+ video variants per month, systematically tested for performance. No creators, no delays, pure conversion engineering.
                </p>
                <Link
                  to="/services/ai-ugc"
                  className="inline-flex items-center gap-2 font-['Inter'] font-semibold text-[16px] text-[#2D0106] group-hover:scale-105 transition-all duration-300"
                >
                  Explore <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-250" />
                </Link>
              </div>
            </div>

            {/* Card 2: Meta Ads */}
            <div className="group service-card bg-white/[0.02] border border-white/[0.08] rounded-2xl p-12 relative overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:bg-white/[0.04] hover:border-white/[0.15] hover:shadow-[0_40px_80px_rgba(0,0,0,0.8)]">
              <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#2D0106]/40 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="font-['DM_Sans'] text-[14px] text-[#666666] mb-6 group-hover:text-[#2D0106] transition-colors duration-400">
                  02
                </div>
                <h3 className="font-['Cormorant_Garamond'] font-semibold text-[42px] md:text-[48px] text-white leading-[1.2] mb-5 group-hover:scale-[1.02] transition-transform duration-300">
                  Creative-First Meta Advertising
                </h3>
                <p className="font-['Inter'] text-[18px] text-[#AAAAAA] leading-[1.7] mb-8">
                  Meta ads that don't just spend budget—they scale revenue. Real-time dashboards, profit-first optimization, and weekly creative testing that keeps performance climbing.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 font-['Inter'] font-semibold text-[16px] text-[#2D0106] group-hover:scale-105 transition-all duration-300"
                >
                  Explore <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-250" />
                </a>
              </div>
            </div>

            {/* Card 3: Organic Content */}
            <div className="group service-card bg-white/[0.02] border border-white/[0.08] rounded-2xl p-12 relative overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:bg-white/[0.04] hover:border-white/[0.15] hover:shadow-[0_40px_80px_rgba(0,0,0,0.8)]">
              <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#2D0106]/40 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="font-['DM_Sans'] text-[14px] text-[#666666] mb-6 group-hover:text-[#2D0106] transition-colors duration-400">
                  03
                </div>
                <h3 className="font-['Cormorant_Garamond'] font-semibold text-[42px] md:text-[48px] text-white leading-[1.2] mb-5 group-hover:scale-[1.02] transition-transform duration-300">
                  Brand-Building Content Systems
                </h3>
                <p className="font-['Inter'] text-[18px] text-[#AAAAAA] leading-[1.7] mb-8">
                  Strategic content across Instagram, TikTok, YouTube. Build brand equity while your ads drive revenue. One feeds the other, both compound over time.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 font-['Inter'] font-semibold text-[16px] text-[#2D0106] group-hover:scale-105 transition-all duration-300"
                >
                  Explore <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-250" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-[160px] px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-20">
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.3em] text-[#666666] mb-4">
              PROVEN RESULTS
            </div>
            <h2 className="font-['Cormorant_Garamond'] font-bold text-[54px] md:text-[60px] text-white">
              Case Studies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Case 1: Still Ring */}
            <div className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(45,1,6,0.2)]">
              <div className="inline-block bg-[#2D0106]/10 border border-[#2D0106]/30 text-[#2D0106] px-3 py-1.5 rounded-xl font-['DM_Sans'] text-[11px] uppercase tracking-wider mb-5">
                VERIFIED SUCCESS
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
              <Link
                to="/case-studies#still-ring"
                className="font-['Inter'] font-semibold text-[16px] text-[#2D0106] hover:drop-shadow-[0_0_8px_rgba(45,1,6,0.8)] transition-all"
              >
                View Deep Dive →
              </Link>
            </div>

            {/* Case 2: Jewelry */}
            <div className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(45,1,6,0.2)]">
              <div className="inline-block bg-[#07172E]/10 border border-[#07172E]/30 text-[#07172E] px-3 py-1.5 rounded-xl font-['DM_Sans'] text-[11px] uppercase tracking-wider mb-5">
                NDA PROTECTED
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
              <Link
                to="/case-studies#jewelry"
                className="font-['Inter'] font-semibold text-[16px] text-[#2D0106] hover:drop-shadow-[0_0_8px_rgba(45,1,6,0.8)] transition-all"
              >
                View Results →
              </Link>
            </div>

            {/* Case 3: Skincare */}
            <div className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(45,1,6,0.2)]">
              <div className="inline-block bg-[#07172E]/10 border border-[#07172E]/30 text-[#07172E] px-3 py-1.5 rounded-xl font-['DM_Sans'] text-[11px] uppercase tracking-wider mb-5">
                NDA PROTECTED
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
              <Link
                to="/case-studies#skincare"
                className="font-['Inter'] font-semibold text-[16px] text-[#2D0106] hover:drop-shadow-[0_0_8px_rgba(45,1,6,0.8)] transition-all"
              >
                View Results →
              </Link>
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

export default HomePage;
