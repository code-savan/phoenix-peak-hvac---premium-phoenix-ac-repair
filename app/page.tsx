'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  CheckCircle2, 
  Star, 
  Wrench, 
  Snowflake, 
  Flame, 
  Wind, 
  ShieldCheck, 
  Clock, 
  ThumbsUp,
  MapPin,
  ArrowRight,
  Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

// ==========================================
// BUSINESS DETAILS - UPDATE THESE IN 2 MINS
// ==========================================
const BUSINESS_DETAILS = {
  name: "PHOENIX PEAK HVAC",
  phone: "(602) 555-0123",
  phoneRaw: "6025550123",
  city: "Phoenix, AZ",
  yearEstablished: "2014",
  address: "123 Desert Breeze Way, Phoenix, AZ 85001",
  email: "service@phoenixpeakhvac.com"
};

const SERVICES = [
  {
    title: "AC Repair & Emergency Service",
    description: "Broken AC in Phoenix heat? We respond fast — same day, any day.",
    icon: <Wrench className="w-8 h-8" />
  },
  {
    title: "AC Installation & Replacement",
    description: "Old unit costing you money? We install energy-efficient systems that last.",
    icon: <Snowflake className="w-8 h-8" />
  },
  {
    title: "Heating Repair & Installation",
    description: "Phoenix winters get cold. We keep your heat running when you need it.",
    icon: <Flame className="w-8 h-8" />
  },
  {
    title: "HVAC Maintenance & Tune-Ups",
    description: "Prevent breakdowns before they happen with seasonal maintenance plans.",
    icon: <Wind className="w-8 h-8" />
  },
  {
    title: "Air Quality & Filtration",
    description: "Cleaner air, better breathing. We install and service air purification systems.",
    icon: <ShieldCheck className="w-8 h-8" />
  },
  {
    title: "Commercial HVAC Services",
    description: "Offices, restaurants, retail spaces — we handle commercial systems of all sizes.",
    icon: <Building2 className="w-8 h-8" />
  }
];

const WHY_CHOOSE_US = [
  "Same-Day Emergency Service Available",
  "Upfront Pricing — No Surprise Bills",
  "Licensed, Bonded & Insured",
  "5-Star Rated by Local Homeowners",
  `Family Owned & Operated Since ${BUSINESS_DETAILS.yearEstablished}`,
  "Available 24/7 — We Actually Answer"
];

const TESTIMONIALS = [
  {
    text: "AC died at 9pm in July. They were here in under an hour. Absolute lifesavers.",
    author: "Karen M.",
    location: "Scottsdale"
  },
  {
    text: "Honest pricing, no upsells, clean work. Finally an HVAC company I can trust.",
    author: "David R.",
    location: "Mesa"
  },
  {
    text: "Replaced our entire system in one day. Professional, fast, and exactly as quoted.",
    author: "Linda T.",
    location: "Phoenix"
  }
];

const GALLERY_IMAGES = [
  { src: "https://plus.unsplash.com/premium_photo-1663013671816-5866890c7fc1?w=900&auto=format&fit=crop&q=60", title: "Precision Installation" },
  { src: "https://images.unsplash.com/photo-1622787066476-2794c60844d3?q=80&w=1065&auto=format&fit=crop", title: "Commercial Optimization" },
  { src: "https://plus.unsplash.com/premium_photo-1663013675008-bd5a7898ac4f?w=900&auto=format&fit=crop&q=60", title: "Emergency Response" },
  { src: "https://plus.unsplash.com/premium_photo-1664298059861-1560b39fb890?w=900&auto=format&fit=crop&q=60", title: "System Maintenance" },
  { src: "https://images.unsplash.com/photo-1741062204894-3c5ac5a50c18?q=80&w=2073&auto=format&fit=crop", title: "Air Quality Setup" },
  { src: "https://plus.unsplash.com/premium_photo-1764702420139-edca42d70aa1?w=900&auto=format&fit=crop&q=60", title: "Residential Comfort" }
];

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [snowflakes, setSnowflakes] = useState<{id: number, left: string, duration: string, delay: string, size: string}[]>([]);

  useEffect(() => {
    requestAnimationFrame(() => {
      const generatedSnowflakes = [...Array(20)].map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: `${15 + Math.random() * 25}s`,
        delay: `${Math.random() * 15}s`,
        size: `${8 + Math.random() * 15}px`
      }));
      setSnowflakes(generatedSnowflakes);
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy selection:bg-electric selection:text-white relative">
      {/* Global Overlays */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'py-4' : 'py-8'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className={`mx-auto max-w-7xl rounded-full transition-all duration-500 ${
            isScrolled ? 'glass-dark px-6 py-3 shadow-2xl' : 'px-0 py-0'
          } flex justify-between items-center`}>
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => scrollToSection('hero')}
            >
              <div className="bg-electric p-2 rounded-xl rotate-3 group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_20px_rgba(0,180,216,0.3)]">
                <Snowflake className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-display font-black tracking-tighter text-white">
                {BUSINESS_DETAILS.name}
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-10">
              {['Services', 'About', 'Gallery', 'Why Us', 'Reviews'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} 
                  className="text-white/50 hover:text-white text-[10px] font-black tracking-[0.3em] uppercase transition-all relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-electric transition-all group-hover:w-full" />
                </button>
              ))}
              <a 
                href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
                className="flex items-center gap-3 bg-white text-navy px-8 py-3 rounded-full font-black text-[11px] tracking-widest uppercase transition-all hover:bg-electric hover:text-white shadow-xl"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS_DETAILS.phone}
              </a>
            </div>

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-full left-0 w-full px-6 pt-4"
            >
              <div className="glass-dark rounded-[2rem] p-8 flex flex-col gap-6 shadow-2xl">
                {['Services', 'About', 'Gallery', 'Why Us', 'Reviews'].map((item) => (
                  <button 
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} 
                    className="text-left text-white text-xl font-display font-bold"
                  >
                    {item}
                  </button>
                ))}
                <a 
                  href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
                  className="flex items-center justify-center gap-3 bg-accent text-white py-5 rounded-2xl font-black text-xl mt-4 shadow-xl"
                >
                  <Phone className="w-6 h-6" />
                  {BUSINESS_DETAILS.phone}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden">
        {/* Immersive Background */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://plus.unsplash.com/premium_photo-1661935995080-38ccb0a91045?w=1920&auto=format&fit=crop&q=80" 
            alt="Modern HVAC System" 
            fill 
            className="object-cover opacity-50 scale-105"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy" />
        </div>

        {/* Snowflake Animations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {snowflakes.map((flake) => (
            <div 
              key={flake.id}
              className="animate-snowflake"
              style={{
                left: flake.left,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                fontSize: flake.size
              }}
            >
              ❄
            </div>
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="inline-flex items-center gap-3 glass px-5 py-2 rounded-full text-electric small-caps mb-8">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-electric"></span>
                    </span>
                    Live 24/7 Emergency Response
                  </div>
                  <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-6 tracking-tighter text-white">
                    PHOENIX <br />
                    <span className="text-gradient uppercase">Peak HVAC</span>
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-white/50 mb-8 leading-relaxed max-w-xl font-medium">
                    AC breakdowns don&apos;t wait. Neither do we. Premium same-day service for Phoenix families who value precision and absolute reliability.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
                      className="bg-accent hover:bg-accent/90 text-white px-8 py-4 md:px-10 md:py-6 rounded-full font-black text-lg flex items-center justify-center gap-4 transition-all transform hover:scale-105 shadow-[0_20px_50px_rgba(255,107,53,0.3)]"
                    >
                      <Phone className="w-5 h-5" />
                      CALL NOW
                    </a>
                  </div>
                </motion.div>
              </div>
              <div className="lg:col-span-5">
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="relative"
                >
                  <div className="glass p-8 rounded-[2rem] shadow-2xl border border-white/10">
                    <h3 className="text-2xl font-black text-white mb-6 tracking-tight">BOOK SERVICE</h3>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <input 
                          type="text" 
                          placeholder="Name" 
                          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-electric transition-colors"
                        />
                        <input 
                          type="tel" 
                          placeholder="Phone" 
                          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-electric transition-colors"
                        />
                      </div>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric transition-colors appearance-none">
                        <option className="bg-navy">Select Service</option>
                        <option className="bg-navy">Emergency Repair</option>
                        <option className="bg-navy">Maintenance</option>
                        <option className="bg-navy">Installation</option>
                      </select>
                      <textarea 
                        placeholder="How can we help?" 
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-electric transition-colors"
                      ></textarea>
                      <button className="w-full bg-electric hover:bg-electric/90 text-white py-4 rounded-xl font-black tracking-widest uppercase transition-all shadow-lg">
                        SUBMIT REQUEST
                      </button>
                    </form>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Services Section */}
      <section id="services" className="py-20 md:py-32 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6 md:gap-8">
              <div className="max-w-xl">
                <div className="text-electric small-caps mb-3">Our Expertise</div>
                <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter uppercase">What We Do</h2>
              </div>
              <p className="text-white/30 max-w-xs font-medium text-[10px] md:text-xs tracking-wide">
                Precision-engineered solutions for the Phoenix climate. We optimize environments.
              </p>
            </div>
            
            <div className="grid md:grid-cols-12 gap-4 md:gap-6">
              {/* Large Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-8 bento-card min-h-[280px] md:min-h-[350px] flex flex-col justify-end group cursor-pointer"
              >
                <div className="absolute top-8 right-8 md:top-10 md:right-10 w-20 h-20 md:w-24 md:h-24 bg-electric/5 rounded-full flex items-center justify-center text-electric group-hover:scale-110 transition-transform duration-700 border border-electric/10">
                  <Snowflake className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <div className="relative z-10">
                  <div className="text-electric small-caps mb-2 md:mb-3 opacity-50">Priority Service</div>
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-3 md:mb-4 tracking-tighter">AC Repair & <br />Emergency</h3>
                  <p className="text-white/50 text-sm md:text-base max-w-md leading-relaxed">
                    Fast response for Phoenix heat. Same day, any day. Diagnostic precision to restore comfort instantly.
                  </p>
                </div>
              </motion.div>

              {/* Small Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-4 bento-card min-h-[200px] flex flex-col justify-between group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent group-hover:rotate-12 transition-transform">
                  <Flame className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white mb-1 md:mb-2">Heating Solutions</h3>
                  <p className="text-white/60 text-sm">Keep your heat running when you need it most.</p>
                </div>
              </motion.div>

              {/* Small Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-4 bento-card min-h-[200px] flex flex-col justify-between group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-electric/10 rounded-2xl flex items-center justify-center text-electric group-hover:scale-110 transition-transform">
                  <Wind className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white mb-1 md:mb-2">Air Quality</h3>
                  <p className="text-white/60 text-sm">Cleaner air, better breathing for your family.</p>
                </div>
              </motion.div>

              {/* Medium Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-8 bento-card min-h-[250px] md:min-h-[300px] flex flex-col justify-end group"
              >
                <div className="absolute top-8 right-8 w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-full flex items-center justify-center text-white/40">
                  <Building2 className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2 md:mb-3">Commercial HVAC</h3>
                  <p className="text-white/60 text-sm md:text-base max-w-sm">Offices, restaurants, and retail spaces — we handle systems of all sizes with industrial precision.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial About Section */}
      <section id="about" className="py-20 md:py-32 bg-white text-navy rounded-[3rem] md:rounded-[6rem] mx-4 md:mx-8">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <div>
                <div className="text-electric small-caps mb-4 md:mb-6">Our Story</div>
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6 md:mb-10 leading-[0.9] text-navy uppercase">
                  Local <br />
                  <span className="text-electric">Experts.</span>
                </h2>
                <div className="space-y-4 md:space-y-6 text-base md:text-lg text-navy/60 leading-relaxed font-medium max-w-lg">
                  <p>
                    We&apos;re a local Phoenix HVAC team that shows up fast, diagnoses honestly, and fixes it right the first time.
                  </p>
                  <p>
                    When it&apos;s 110 degrees outside, you need someone who picks up the phone. We&apos;ve been keeping Phoenix cool for years.
                  </p>
                </div>
                <div className="mt-10 md:mt-16 grid grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <div className="text-3xl md:text-4xl font-black text-navy mb-1 md:mb-2">2,400+</div>
                    <div className="text-navy/40 font-bold uppercase text-[10px] tracking-widest">Jobs Completed</div>
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-black text-navy mb-1 md:mb-2">10+</div>
                    <div className="text-navy/40 font-bold uppercase text-[10px] tracking-widest">Years Experience</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative">
                  <Image 
                    src="https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?q=80&w=987&auto=format&fit=crop" 
                    alt="Our Team" 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy/10" />
                </div>
                <div className="absolute -bottom-10 -left-10 glass-dark p-10 rounded-[2.5rem] hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-electric rounded-full flex items-center justify-center text-white">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-white font-black text-xl">Fully Licensed</div>
                      <div className="text-white/40 font-bold text-xs tracking-widest uppercase">Bonded & Insured</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6 md:gap-8">
              <div className="max-w-xl">
                <div className="text-electric small-caps mb-3">Showcase</div>
                <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter uppercase">Our Work</h2>
              </div>
              <p className="text-white/30 max-w-xs font-medium text-[10px] md:text-xs tracking-wide">
                A glimpse into our precision-led installations and repairs across the valley.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {GALLERY_IMAGES.map((image, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-[4/3] sm:aspect-square rounded-2xl md:rounded-3xl overflow-hidden group cursor-pointer"
                >
                  <Image 
                    src={image.src} 
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 md:inset-0 md:bg-navy/60 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 flex items-end md:items-center justify-center">
                    <span className="text-white small-caps text-center text-[10px] md:text-xs">{image.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Technical Grid */}
      <section id="why-us" className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-20">
              <div className="text-electric small-caps mb-3">The Peak Advantage</div>
              <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter uppercase">Why Phoenix <br />Calls Us First</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-[2rem] md:rounded-[3rem] overflow-hidden relative">
              <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />
              {WHY_CHOOSE_US.map((point, index) => (
                <div key={index} className="bg-navy p-8 md:p-12 hover:bg-white/[0.02] transition-colors group relative z-10">
                  <div className="text-electric small-caps mb-6 md:mb-8 opacity-30">0{index + 1}</div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-electric shrink-0 mt-1" />
                    <h3 className="text-xl md:text-2xl font-black text-white leading-tight group-hover:text-electric transition-colors">{point}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Testimonials */}
      <section id="reviews" className="py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16 gap-6 md:gap-8">
              <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter uppercase">Voices of <br />Phoenix</h2>
              <div className="flex items-center gap-3 md:gap-4 glass px-5 py-2 md:px-6 md:py-3 rounded-full">
                <div className="flex gap-1 text-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-3 h-3 md:w-4 md:h-4" />)}
                </div>
                <span className="text-white small-caps text-[8px] md:text-[9px]">4.9/5 RATING</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <div key={index} className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] flex flex-col justify-between group hover:border-electric/30 transition-all duration-500">
                  <p className="text-lg md:text-xl text-white/80 font-medium leading-relaxed mb-8 md:mb-10 italic">
                    &quot;{testimonial.text}&quot;
                  </p>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-electric/20 rounded-lg md:rounded-xl flex items-center justify-center font-black text-electric text-base md:text-lg">
                      {testimonial.author[0]}
                    </div>
                    <div>
                      <div className="text-white font-black text-sm md:text-base">{testimonial.author}</div>
                      <div className="text-white/40 font-bold text-[9px] md:text-[10px] tracking-widest uppercase">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Immersive Footer CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://plus.unsplash.com/premium_photo-1764702420139-edca42d70aa1?w=1920&auto=format&fit=crop&q=80" 
            alt="Footer BG" 
            fill 
            className="object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/90 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto glass p-10 md:p-20 rounded-[2.5rem] md:rounded-[3rem] text-center shadow-2xl">
            <h2 className="text-3xl md:text-6xl font-black text-white mb-4 md:mb-6 tracking-tighter uppercase">
              AC DOWN? <br />
              <span className="text-gradient">We&apos;re on the way.</span>
            </h2>
            <p className="text-base md:text-xl text-white/60 mb-8 md:mb-10 font-medium">
              Call or text us anytime — we answer 24/7.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
                className="bg-accent hover:bg-accent/90 text-white px-8 py-4 md:px-10 md:py-5 rounded-full font-black text-sm md:text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-2xl"
              >
                <Phone className="w-5 h-5 md:w-6 md:h-6" />
                GET A FREE QUOTE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-white pt-20 md:pt-32 pb-12 md:pb-20 border-t border-white/5 relative">
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-electric p-2 rounded-xl shadow-[0_0_15px_rgba(0,180,216,0.2)]">
                    <Snowflake className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-2xl font-display font-black tracking-tighter">
                    {BUSINESS_DETAILS.name}
                  </span>
                </div>
                <p className="text-white/30 leading-relaxed font-medium text-sm">
                  Phoenix&apos;s most reliable HVAC team. Providing 24/7 emergency service with industrial precision and local care since {BUSINESS_DETAILS.yearEstablished}.
                </p>
              </div>
              
              <div>
                <h4 className="text-electric small-caps mb-8">Services</h4>
                <ul className="space-y-4 text-white/40 font-bold text-[11px] tracking-widest uppercase">
                  <li className="hover:text-white cursor-pointer transition-colors">AC Repair & Service</li>
                  <li className="hover:text-white cursor-pointer transition-colors">New Unit Installation</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Heating Solutions</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Air Quality Testing</li>
                </ul>
              </div>

              <div>
                <h4 className="text-electric small-caps mb-8">Company</h4>
                <ul className="space-y-4 text-white/40 font-bold text-[11px] tracking-widest uppercase">
                  <li onClick={() => scrollToSection('about')} className="hover:text-white cursor-pointer transition-colors">About Us</li>
                  <li onClick={() => scrollToSection('why-us')} className="hover:text-white cursor-pointer transition-colors">Why Choose Us</li>
                  <li onClick={() => scrollToSection('reviews')} className="hover:text-white cursor-pointer transition-colors">Customer Reviews</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
                </ul>
              </div>

              <div>
                <h4 className="text-electric small-caps mb-8">Contact</h4>
                <ul className="space-y-6 text-white/40 font-bold text-[11px] tracking-widest uppercase">
                  <li className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-electric shrink-0" />
                    <span className="leading-relaxed normal-case tracking-normal font-medium text-sm">{BUSINESS_DETAILS.address}</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-electric shrink-0" />
                    <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="hover:text-white transition-colors normal-case tracking-normal font-medium text-sm">{BUSINESS_DETAILS.phone}</a>
                  </li>
                  <li className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-electric shrink-0" />
                    <span className="text-white normal-case tracking-normal font-medium text-sm">Available 24/7/365</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/10 text-[9px] font-black tracking-[0.4em] uppercase">
              <p>© {new Date().getFullYear()} {BUSINESS_DETAILS.name}. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-12">
                <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Emergency FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.a 
          href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(255,107,53,0.5)] border border-white/20 relative group"
        >
          <div className="absolute -top-2 -right-2 bg-electric text-white text-[8px] font-black px-2 py-1 rounded-full animate-bounce">
            SOS
          </div>
          <Flame className="w-8 h-8 group-hover:animate-pulse" />
        </motion.a>
      </div>
    </div>
  );
}
