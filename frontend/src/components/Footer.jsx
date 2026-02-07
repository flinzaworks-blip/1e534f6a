import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#030303] border-t border-white/5 py-20 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-5">
            <div className="font-['Instrument_Serif'] text-[22px] text-white mb-5 font-medium">
              Flinza Works
            </div>
            <p className="font-['Inter'] text-[14px] text-[#999999] leading-[1.6] max-w-[400px]">
              The premium performance marketing partner for high-growth e-commerce brands. We prioritize custom strategy over copy-paste campaigns.
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <h4 className="font-['Instrument_Serif'] text-[16px] text-white mb-5">
              SERVICES
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/services/ai-ugc"
                  className="font-['Inter'] text-[14px] text-[#999999] hover:text-white transition-colors"
                >
                  AI UGC
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="font-['Inter'] text-[14px] text-[#999999] hover:text-white transition-colors"
                >
                  Meta Ads
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="font-['Inter'] text-[14px] text-[#999999] hover:text-white transition-colors"
                >
                  Organic Content
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="font-['Instrument_Serif'] text-[16px] text-white mb-5">
              COMPANY
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/case-studies"
                  className="font-['Inter'] text-[14px] text-[#999999] hover:text-white transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="font-['Inter'] text-[14px] text-[#999999] hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h4 className="font-['Instrument_Serif'] text-[16px] text-white mb-5">
              CONNECT
            </h4>
            <div className="mb-4">
              <a
                href="https://www.instagram.com/flinza.works?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-['Inter'] text-[14px] text-[#999999] hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-['DM_Sans'] text-[13px] text-[#666666] uppercase tracking-wider">
            © 2024 FLINZA WORKS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="font-['DM_Sans'] text-[13px] text-[#666666] hover:text-white transition-colors uppercase tracking-wider"
            >
              PRIVACY POLICY
            </a>
            <a
              href="#"
              className="font-['DM_Sans'] text-[13px] text-[#666666] hover:text-white transition-colors uppercase tracking-wider"
            >
              TERMS OF SERVICE
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
