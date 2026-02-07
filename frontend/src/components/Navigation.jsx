import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 h-20">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <span className="font-['Instrument_Serif'] text-[20px] md:text-[24px] text-white leading-none tracking-tight font-medium">
            Flinza Works
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <Link
            to="/"
            className="relative font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className="flex items-center gap-1 font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors duration-300">
              Services
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className={`absolute top-full left-0 mt-2 w-64 bg-[rgba(15,15,15,0.95)] backdrop-blur-md border border-white/10 rounded-lg shadow-2xl py-2 transition-all duration-300 ${isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
              <Link
                to="/services/ai-ugc"
                className="block px-6 py-3 font-['Inter'] text-[14px] font-medium text-[#CCCCCC] hover:bg-[#2D0106] hover:text-white transition-colors"
              >
                AI-Powered UGC Engine
              </Link>
              <a
                href="#"
                className="block px-6 py-3 font-['Inter'] text-[14px] font-medium text-[#CCCCCC] hover:bg-[#2D0106] hover:text-white transition-colors"
              >
                Creative-First Meta Advertising
              </a>
              <a
                href="#"
                className="block px-6 py-3 font-['Inter'] text-[14px] font-medium text-[#CCCCCC] hover:bg-[#2D0106] hover:text-white transition-colors"
              >
                Brand-Building Content Systems
              </a>
            </div>
          </div>

          <Link
            to="/case-studies"
            className="relative font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
          >
            Case Studies
          </Link>

          <Link
            to="/contact"
            className="relative font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
          >
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <a
          href="https://calendly.com/iemtiaz911/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block bg-[#2D0106] text-white px-7 py-3 rounded-lg font-['Inter'] font-semibold text-[16px] transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_25px_rgba(45,1,6,0.6)] hover:-translate-y-0.5"
        >
          Book A Call
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 py-6 px-6">
          <nav className="flex flex-col gap-6">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              to="/services/ai-ugc"
              onClick={() => setIsMenuOpen(false)}
              className="font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors"
            >
              AI-Powered UGC Engine
            </Link>
            <Link
              to="/case-studies"
              onClick={() => setIsMenuOpen(false)}
              className="font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors"
            >
              Case Studies
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="font-['Inter'] font-medium text-[16px] text-[#CCCCCC] hover:text-white transition-colors"
            >
              Contact
            </Link>
            <a
              href="https://calendly.com/iemtiaz911/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2D0106] text-white px-7 py-3 rounded-lg font-['Inter'] font-semibold text-[16px] text-center"
            >
              Book A Call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navigation;
