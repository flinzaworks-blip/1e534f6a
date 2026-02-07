import React from 'react';
import { Check, X, Search, Pen, Bot, TrendingUp } from 'lucide-react';

const AIUGCPage = () => {
  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <section className="pt-[180px] pb-[120px] px-6 md:px-12 text-center">
        <div className="max-w-[1000px] mx-auto">
          <div className="font-['DM_Sans'] text-[14px] text-[#666666] uppercase tracking-[0.2em] mb-6">
            SERVICE CATEGORY 01
          </div>
          <h1 className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[72px] text-white leading-[1.1] mb-6">
            AI-Powered UGC Engine
          </h1>
          <p className="font-['Cormorant_Garamond'] italic text-[28px] md:text-[32px] text-[#CCCCCC] leading-[1.4] mb-5">
            The intersection of performance and rapid iteration.
          </p>
          <p className="font-['Inter'] text-[18px] text-[#AAAAAA] leading-[1.6] max-w-[800px] mx-auto mb-12">
            Performance-obsessed content for e-commerce brands scaling past $45k/mo. AI-powered video that converts at 90x the speed of traditional production.
          </p>
          <a
            href="https://calendly.com/iemtiaz911/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#2D0106] text-white px-10 py-5 rounded-[10px] font-['Inter'] font-semibold text-[18px] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(45,1,6,0.7)] hover:-translate-y-1"
          >
            Start Your AI UGC Campaign
          </a>
        </div>
      </section>

      {/* The Bottleneck vs. The Breakthrough */}
      <section className="py-[140px] px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-['Cormorant_Garamond'] font-bold text-[54px] md:text-[60px] text-white text-center mb-20">
            The Bottleneck vs. The Breakthrough
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Traditional UGC */}
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-12">
              <h3 className="font-['Cormorant_Garamond'] text-[32px] text-white mb-8">
                Traditional UGC
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <X className="w-6 h-6 text-[#666666] flex-shrink-0 mt-1" />
                  <div>
                    <strong className="font-['Inter'] text-[18px] text-[#CCCCCC] block mb-2">
                      Expensive & High Fee
                    </strong>
                    <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.7]">
                      Finding, negotiating, and briefing creators costs time and money at scale.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <X className="w-6 h-6 text-[#666666] flex-shrink-0 mt-1" />
                  <div>
                    <strong className="font-['Inter'] text-[18px] text-[#CCCCCC] block mb-2">
                      3-Week Lead Times
                    </strong>
                    <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.7]">
                      Briefing, revising, and editing creates a massive time bottleneck.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* AI UGC */}
            <div className="bg-white/[0.03] border border-white/[0.1] rounded-2xl p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2D0106]/20 blur-[100px]"></div>
              <h3 className="font-['Cormorant_Garamond'] text-[32px] text-white mb-8 relative z-10">
                AI-Powered UGC
              </h3>
              <ul className="space-y-6 relative z-10">
                <li className="flex items-start gap-4">
                  <Check className="w-6 h-6 text-[#2D0106] flex-shrink-0 mt-1" />
                  <div>
                    <strong className="font-['Inter'] text-[18px] text-[#CCCCCC] block mb-2">
                      Cost-Effective Scaling
                    </strong>
                    <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.7]">
                      $50/video vs $300+ for creators. No agency fees wasted.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Check className="w-6 h-6 text-[#2D0106] flex-shrink-0 mt-1" />
                  <div>
                    <strong className="font-['Inter'] text-[18px] text-[#CCCCCC] block mb-2">
                      48-Hour Delivery
                    </strong>
                    <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.7]">
                      From concept to final video in 48 hours. Rapid iteration at scale.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How We Create Your AI UGC */}
      <section className="py-[160px] px-6 md:px-12 bg-[#070707]">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-20">
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.3em] text-[#666666] mb-4">
              METHODOLOGY
            </div>
            <h2 className="font-['Cormorant_Garamond'] font-bold text-[54px] md:text-[60px] text-white">
              How We Create Your AI UGC
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2D0106]/10 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-[#2D0106]" />
              </div>
              <div className="font-['DM_Sans'] text-[12px] text-[#666666] mb-3 uppercase tracking-wider">
                01
              </div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                Brand Deep Dive
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                We analyze your brand voice, product, and target market to build a custom strategy.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2D0106]/10 rounded-full flex items-center justify-center">
                <Pen className="w-8 h-8 text-[#2D0106]" />
              </div>
              <div className="font-['DM_Sans'] text-[12px] text-[#666666] mb-3 uppercase tracking-wider">
                02
              </div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                Script Development
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                Our team creates high-conversion hooks and scripts with built-in call-outs.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2D0106]/10 rounded-full flex items-center justify-center">
                <Bot className="w-8 h-8 text-[#2D0106]" />
              </div>
              <div className="font-['DM_Sans'] text-[12px] text-[#666666] mb-3 uppercase tracking-wider">
                03
              </div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                AI Production
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                Utilizing AI avatars and audio, we produce high-fidelity UGC-style videos.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2D0106]/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#2D0106]" />
              </div>
              <div className="font-['DM_Sans'] text-[12px] text-[#666666] mb-3 uppercase tracking-wider">
                04
              </div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                Testing
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                We monitor performance and iterate on hooks, angles, and creative patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-[140px] px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-20">
            <div className="font-['DM_Sans'] text-[12px] uppercase tracking-[0.3em] text-[#666666] mb-4">
              DELIVERABLES
            </div>
            <h2 className="font-['Cormorant_Garamond'] font-bold text-[54px] md:text-[60px] text-white">
              What's Included
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/[0.02] border border-white/[0.08] rounded-xl p-10 hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-300">
              <div className="text-[32px] text-[#2D0106] mb-5">🎭</div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                Custom AI Avatars
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                3+ personas trained on high-performing UGC styles.
              </p>
            </div>

            <div className="bg-white/[0.02] border border-white/[0.08] rounded-xl p-10 hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-300">
              <div className="text-[32px] text-[#2D0106] mb-5">⚡</div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                Rapid Iterations
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                48-72hr turnaround on new video variants.
              </p>
            </div>

            <div className="bg-white/[0.02] border border-white/[0.08] rounded-xl p-10 hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-300">
              <div className="text-[32px] text-[#2D0106] mb-5">📈</div>
              <h4 className="font-['Instrument_Serif'] text-[24px] text-white mb-4">
                Real-Time Data
              </h4>
              <p className="font-['Inter'] text-[16px] text-[#AAAAAA] leading-[1.6]">
                Custom-built performance tracking and creative dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[140px] px-6 md:px-12 text-center bg-[#07172E] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2D0106]/10 rounded-full blur-[120px]"></div>
        <div className="relative z-10 max-w-[900px] mx-auto">
          <h2 className="font-['Cormorant_Garamond'] font-bold text-[54px] md:text-[60px] text-white mb-6 leading-tight">
            Ready to automate your creative testing?
          </h2>
          <p className="font-['Instrument_Serif'] text-[20px] md:text-[22px] text-[#CCCCCC] mb-12">
            Book a discovery call and we'll show you exactly how AI UGC can scale your volume without increasing your overhead.
          </p>
          <a
            href="https://calendly.com/iemtiaz911/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#2D0106] text-white px-12 py-6 rounded-[10px] font-['Inter'] font-semibold text-[18px] transition-all duration-300 hover:scale-[1.08] hover:shadow-[0_0_50px_rgba(45,1,6,0.8)] hover:-translate-y-1"
          >
            Schedule Your Session
          </a>
        </div>
      </section>
    </div>
  );
};

export default AIUGCPage;
