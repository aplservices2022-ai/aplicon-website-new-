import { useState, useEffect, useRef } from "react";
import { 
  Sun, 
  Flame, 
  Cpu, 
  Zap, 
  Droplet, 
  Waves,
  HardHat, 
  Award, 
  TrendingUp, 
  Package, 
  ShieldCheck, 
  Check, 
  ChevronRight, 
  ChevronUp, 
  MessageSquare, 
  Menu, 
  X, 
  Star, 
  Quote, 
  ArrowRight, 
  ArrowLeft,
  Clock, 
  Mail, 
  Phone, 
  MapPin 
} from "lucide-react";

import { 
  SERVICES, 
  WHY_US_ITEMS, 
  TESTIMONIALS, 
  TICKER_BRANDS,
  ServiceItem 
} from "./data";

import ServiceModal from "./components/ServiceModal";
import RepairDetailsModal from "./components/RepairDetailsModal";
import SparesDetailsModal from "./components/SparesDetailsModal";
import StatsSection from "./components/StatsSection";
import ContactForm from "./components/ContactForm";
import Logo from "./components/Logo";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedSubject, setSelectedSubject] = useState("Solar Project");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [repairModalOpen, setRepairModalOpen] = useState(false);
  const [sparesModalOpen, setSparesModalOpen] = useState(false);

  // Simulated asset mounting sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  // Back to Top and Scroll-active indicator
  useEffect(() => {
    const handleScroll = () => {
      // Back to top visibility
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Track active section via window coordinates
      const sections = ["home", "about", "services", "why-us", "products", "testimonials", "contact"];
      const scrollPosition = window.scrollY + 200; // Offset for sticky navbar

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Map service emoji to React graphic icons
  const getServiceIcon = (id: string, className: string) => {
    switch(id) {
      case "solar": return <Sun className={className} />;
      case "thermal": return <Flame className={className} />;
      case "automation": return <Cpu className={className} />;
      case "captive-power": return <Zap className={className} />;
      case "water-treatment": return <Droplet className={className} />;
      case "stp": return <Waves className={className} />;
      case "manpower": return <HardHat className={className} />;
      default: return <Sun className={className} />;
    }
  };

  // Map Differentiator index to custom Lucide icons
  const getDifferentiatorIcon = (id: number, className: string) => {
    switch(id) {
      case 1: return <TrendingUp className={className} />;
      case 2: return <HardHat className={className} />;
      case 3: return <Package className={className} />;
      case 4: return <ShieldCheck className={className} />;
      default: return <Award className={className} />;
    }
  };

  const handleEnquireService = (title: string) => {
    setSelectedSubject(title);
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-slate-800">
        {/* Subtle, premium technical loader featuring official Logo */}
        <div className="relative mb-6 animate-pulse">
          <Logo className="h-16 w-auto text-slate-900" />
        </div>
        <div className="font-rajdhani text-sm font-bold tracking-[0.3em] uppercase text-slate-600">
          APLICON ENGINEERING &amp; SERVICES
        </div>
        <div className="text-[10px] text-[#f97316] font-mono tracking-widest uppercase mt-2">
          Initializing Core Assets...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#f97316] selection:text-white">
      
      {/* 1. STICKY NAVBAR */}
      <header className="fixed top-0 inset-x-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 h-20 transition-all duration-300 shadow-sm">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 h-full flex items-center justify-between">
          
          {/* Brand Logo Wrapper */}
          <a href="#home" className="flex items-center gap-4.5 group focus:outline-none shrink-0">
            <Logo className="h-13 md:h-14 w-auto shrink-0 text-slate-900 transition-all duration-300" />
            <div className="flex flex-col">
              <span className="font-rajdhani text-2xl sm:text-3xl font-black tracking-widest text-slate-900 leading-none">APLICON</span>
              <span className="text-[9.5px] sm:text-[10px] font-bold tracking-[0.12em] text-slate-500 uppercase mt-1 leading-none shrink-0">
                ENGINEERING &amp; SERVICES PVT LTD
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {["Home", "About", "Services", "Why Us", "Products", "Contact"].map((item) => {
              const id = item.toLowerCase().replace(" ", "-");
              return (
                <a 
                  key={item} 
                  id={`nav-link-${id}`}
                  href={`#${id}`} 
                  className={`font-rajdhani text-base xl:text-lg font-bold tracking-widest uppercase transition-colors hover:text-[#f97316] ${
                    activeSection === id ? "text-[#f97316]" : "text-slate-600"
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Button */}
          <div className="hidden lg:block">
            <a 
              id="desktop-quote-nav-btn"
              href="#contact"
              className="px-6 py-2.5 bg-[#f97316] text-white text-xs font-semibold uppercase tracking-widest font-rajdhani rounded-sm hover:bg-[#ea580c] transition-all duration-300 shadow hover:shadow-md"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Hamburg Toggle */}
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-[#f97316] transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed left-0 right-0 top-20 bg-white/95 backdrop-blur-lg border-b border-slate-200 py-6 px-4 space-y-4 shadow-xl max-h-[80vh] overflow-y-auto">
            {["Home", "About", "Services", "Why Us", "Products", "Contact"].map((item) => {
              const id = item.toLowerCase().replace(" ", "-");
              return (
                <a 
                  key={item}
                  id={`mobile-nav-link-${id}`}
                  href={`#${id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-rajdhani text-lg sm:text-xl font-bold tracking-widest uppercase py-2 border-l-2 pl-3 transition-all duration-300 ${
                    activeSection === id ? "text-[#f97316] border-[#f97316] bg-[#f97316]/5" : "text-slate-700 border-transparent"
                  }`}
                >
                  {item}
                </a>
              );
            })}
            <a 
              id="mobile-quote-drawer-btn"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#f97316] text-white text-sm font-semibold uppercase tracking-widest font-rajdhani rounded hover:bg-[#ea580c] transition-colors"
            >
              Get a Quote
            </a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section id="home" className="min-h-screen pt-20 flex items-center relative overflow-hidden bg-[#f8fafc]">
        {/* Subtle coordinate dot grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
        
        {/* Amber radial glow from left-center */}
        <div className="absolute left-0 top-[20%] w-[500px] h-[500px] bg-[#f97316]/8 rounded-full blur-[130px] pointer-events-none" />
        
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 sm:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Texts */}
            <div className="lg:col-span-6 text-left space-y-8 lg:space-y-10">
              
              <div className="inline-flex items-center gap-3">
                <span className="h-1.5 w-10 bg-[#f97316] rounded-full" />
                <span className="font-rajdhani text-sm sm:text-base font-extrabold tracking-[0.25em] text-[#f97316] uppercase">
                  INDIA's TRUSTED ENGINEERING PARTNER
                </span>
              </div>

              <h1 className="font-rajdhani text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.95] sm:leading-[0.9] lg:leading-[0.85]">
                <span className="heading-glossy py-1 pr-4">Powering India’s</span> <br />
                <span className="text-[#f97316]">
                  Industrial Future
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg lg:text-xl leading-relaxed text-slate-700 font-medium max-w-2xl">
                End-to-end engineering solutions for Solar, Thermal, Automation, Water treatment Plant, Sewage Treatment Plant and Industrial power — from initial project conceptualization to meticulous commissioning and strategic O&amp;M support.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-6">
                <a 
                  id="hero-explore-btn"
                  href="#services"
                  className="px-10 py-4 bg-[#f97316] text-white text-xs sm:text-sm font-bold uppercase tracking-widest font-rajdhani rounded hover:bg-[#ea580c] active:scale-[0.98] transition-all duration-300 shadow hover:shadow-md text-center"
                >
                  Explore Services
                </a>
                <a 
                  id="hero-contact-btn"
                  href="#contact"
                  className="px-10 py-4 bg-transparent border-2 border-[#f97316] text-[#f97316] hover:text-white hover:bg-[#f97316] text-xs sm:text-sm font-bold uppercase tracking-widest font-rajdhani rounded text-center active:scale-[0.98] transition-all duration-300 shadow hover:shadow-md"
                >
                  Contact Us
                </a>
              </div>

            </div>

            {/* Right Column Frame Card */}
            <div className="lg:col-span-6 relative group select-none">
              
              {/* Premium matching-shape soft ambient backdrop glows */}
              <div 
                className="absolute -inset-2 sm:-inset-3 rounded-l-none rounded-r-[3.3rem] sm:rounded-r-[5.4rem] lg:rounded-r-[6.4rem] bg-gradient-to-tr from-[#f97316]/20 via-[#ea580c]/12 to-slate-400/5 blur-2xl opacity-60 group-hover:opacity-85 transition-all duration-500 pointer-events-none" 
              />
              <div 
                className="absolute -inset-1 rounded-l-none rounded-r-[3.1rem] sm:rounded-r-[5.1rem] lg:rounded-r-[6.1rem] bg-gradient-to-br from-slate-900/10 via-[#ea580c]/5 to-[#f97316]/10 blur-lg opacity-80 group-hover:opacity-100 transition-all duration-500 pointer-events-none" 
              />
              
              {/* Precise shape-matching drop shadows to lift it from the page */}
              <div 
                className="absolute inset-0 rounded-l-none rounded-r-[3rem] sm:rounded-r-[5rem] lg:rounded-r-[6rem] pointer-events-none transition-all duration-500"
                style={{
                  boxShadow: "0 30px 70px -15px rgba(15, 23, 42, 0.45), 0 20px 40px -20px rgba(249, 115, 22, 0.4), 0 0 45px -5px rgba(249, 115, 22, 0.25)"
                }}
              />
              
              {/* Main Video Frame */}
              <div className="relative rounded-l-none rounded-r-[3rem] sm:rounded-r-[5rem] lg:rounded-r-[6rem] overflow-hidden border border-slate-200 bg-slate-950 transition-all duration-500 group-hover:border-[#f97316]/75 w-full">
                
                {/* Visual Video Loop */}
                <div className="aspect-[4/3] lg:aspect-[1.25/1] w-full overflow-hidden relative">
                  <video
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-102"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80"
                  >
                    <source src="/untitled-design.mp4" type="video/mp4" />
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-industrial-facility-with-pipes-and-structures-at-sunset-41485-large.mp4" type="video/mp4" />
                    <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c05434316713dc2e6e3cdae3fb5cb7bd&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                
              </div>

            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 inset-x-0 mx-auto flex flex-col items-center justify-center gap-1.5 animate-bounce z-10 pointer-events-none">
          <span className="font-rajdhani text-[9px] font-bold tracking-[0.2em] text-slate-500 uppercase">
            SCROLL DOWN
          </span>
          <div className="w-1 h-3 bg-[#f97316] rounded-full" />
        </div>
      </section>

      {/* 3. MARQUEE / CLIENT TICKER */}
      <section className="py-8 bg-slate-100 border-y border-slate-200 relative overflow-hidden marquee-container">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pb-3 flex items-center justify-between border-b border-slate-200/60">
          <span className="font-rajdhani text-[11px] font-bold tracking-[0.25em] text-[#f97316] uppercase">
            RELIABLE SOLUTIONS DEPLOYED FOR NATION UTILITIES
          </span>
          <span className="hidden sm:inline font-mono text-[9px] text-slate-400 uppercase tracking-widest">
            STABLE OPERATION // 100%
          </span>
        </div>

        {/* Primary Row L-to-R */}
        <div className="overflow-hidden w-full relative mt-4">
          <div className="animate-marquee-ltr gap-16 items-center">
            {/* Double the list to support perfect infinite loops */}
            {[...TICKER_BRANDS, ...TICKER_BRANDS].map((brand, idx) => (
              <span 
                key={idx} 
                className="font-rajdhani text-xl sm:text-2xl font-black text-slate-400 tracking-[0.15em] shrink-0 hover:text-slate-700 uppercase transition-colors select-none flex items-center gap-3"
              >
                <span>{brand}</span>
                <span className="text-[#f97316] text-sm">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Reversed Row R-to-L */}
        <div className="overflow-hidden w-full relative mt-4 border-t border-slate-200/40 pt-4">
          <div className="animate-marquee-rtl gap-16 items-center">
            {[...TICKER_BRANDS, ...TICKER_BRANDS].reverse().map((brand, idx) => (
              <span 
                key={idx} 
                className="font-rajdhani text-xl sm:text-2xl font-black text-slate-300 tracking-[0.15em] shrink-0 hover:text-[#f97316]/70 uppercase transition-colors select-none flex items-center gap-3"
              >
                <span>{brand}</span>
                <span className="text-[#16a34a] text-sm">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="py-24 bg-white relative">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Left Column */}
            <div className="lg:col-span-8 space-y-6">
              
              <span className="font-rajdhani text-[#f97316] text-sm font-semibold tracking-[0.2em] uppercase block">
                ABOUT APLICON
              </span>
              
              <h2 className="heading-glossy font-rajdhani text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight mb-2 leading-none block">
                Engineering Excellence <br className="hidden sm:inline" />
                Since Inception
              </h2>
              
              <div className="h-1 w-20 bg-[#f97316]" />

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 font-sans">
                <p>
                  Aplicon Engineering &amp; Services is a leading technical solutions provider specialising in solar energy, thermal power, industrial automation, water treatment, and engineering manpower services across India.
                </p>
                <p>
                  We deliver end-to-end solutions — from project design and equipment supply to installation, commissioning, and long-term O&amp;M support. Our experienced team of engineers, technicians, and project managers ensures every project meets international quality standards and client specifications.
                </p>
                <p>
                  Trusted by India's top power utilities, renewable energy developers, and industrial enterprises, Aplicon is committed to engineering excellence, on-time delivery, and lasting partnerships.
                </p>
              </div>

              {/* Highlight Badges */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                
                {[
                  { title: "ISO Certified Quality", col: "text-[#f97316]" },
                  { title: "Pan-India Operations", col: "text-[#f97316]" },
                  { title: "OEM Partnerships", col: "text-[#16a34a]" },
                  { title: "24/7 Emergency Support", col: "text-[#16a34a]" }
                ].map((badge, idx) => (
                  <div 
                    key={badge.title} 
                    className="flex items-center gap-2.5 p-3.5 bg-slate-50 border border-slate-200 hover:border-[#f97316]/40 rounded text-xs font-semibold uppercase tracking-wider font-rajdhani text-slate-800 transition-colors"
                  >
                    <Check className={`w-4 h-4 ${idx < 2 ? "text-[#f97316]" : "text-[#16a34a]"} flex-shrink-0`} />
                    <span>{badge.title}</span>
                  </div>
                ))}

              </div>

            </div>

            {/* Image Right Column */}
            <div className="lg:col-span-4 relative max-w-md mx-auto lg:max-w-none w-full">
              <div className="absolute right-0 top-0 w-44 h-44 bg-[#f97316]/5 rounded-full blur-3xl" />
              
              <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-50 p-3">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80" 
                  alt="Industrial quality control checking mechanical boiler metrics" 
                  className="w-full h-auto rounded object-cover shadow-md transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section id="services" className="py-24 bg-slate-50 border-t border-slate-200 relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-10 w-11/12 h-[300px] bg-slate-200/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <span className="font-rajdhani text-[#f97316] text-sm font-semibold tracking-[0.2em] uppercase block mb-3">
              WHAT WE DELIVER
            </span>
            <h2 className="heading-glossy font-rajdhani text-5xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase mb-4 block">
              OUR SERVICES
            </h2>
            <div className="h-1 w-20 bg-[#f97316] mx-auto mb-4" />
            <p className="font-sans text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Comprehensive turnkey design, erection, modernization, and technical operator services for utility power plant systems.
            </p>
          </div>

          {/* Bento-Grid Services list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((srv) => (
              <div 
                key={srv.id}
                id={`srv-card-${srv.id}`}
                className="group relative flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#f97316] hover:shadow-md"
              >
                {/* Visual Top Image */}
                <div className="h-44 w-full overflow-hidden bg-slate-100 relative">
                  <img 
                    src={srv.image} 
                    alt={srv.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                  
                  {/* Floating index */}
                  <div className="absolute top-3 right-3 bg-white/90 border border-slate-200 text-slate-800 font-mono text-xs h-8 w-8 rounded-full flex items-center justify-center">
                    {getServiceIcon(srv.id, "w-4 h-4 text-[#f97316]")}
                  </div>
                </div>

                {/* Card Content body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 mb-5">
                    <div className="flex items-center gap-2">
                       <span className="text-xl">{srv.emoji}</span>
                      <h3 className="font-rajdhani text-lg sm:text-xl font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#f97316] transition-colors">
                        {srv.title}
                      </h3>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  <button 
                    id={`srv-btn-${srv.id}`}
                    onClick={() => setSelectedService(srv)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest font-rajdhani text-[#f97316] hover:text-[#ea580c] transition-colors cursor-pointer text-left w-full focus:outline-none"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. WHY CHOOSE APLICON — "WHY US" */}
      <section id="why-us" className="py-24 bg-white relative">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <span className="font-rajdhani text-[#f97316] text-sm font-semibold tracking-[0.2em] uppercase block mb-3">
              OUR ADVANTAGES
            </span>
            <h2 className="heading-glossy font-rajdhani text-5xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase mb-4 block">
              WHY CHOOSE APLICON
            </h2>
            <div className="h-1 w-20 bg-[#f97316] mx-auto mb-4" />
          </div>

          {/* Differentiators Grid 2x2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_US_ITEMS.map((item) => (
              <div 
                key={item.id}
                id={`why-card-${item.id}`}
                className={`bg-slate-50 border rounded-lg p-6 sm:p-8 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group ${
                  item.accent === "red" ? "border-l-4 border-l-[#f97316] border-slate-200" : "border-l-4 border-l-[#16a34a] border-slate-200"
                }`}
              >
                {/* Accent glow corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] pointer-events-none transition-opacity duration-300 ${
                  item.accent === "red" ? "bg-[#f97316]/3 group-hover:bg-[#f97316]/5" : "bg-[#16a34a]/10"
                }`} />

                <div className="flex items-start gap-4">
                  {/* Icon Block */}
                  <div className={`p-3 rounded border flex-shrink-0 transition-colors ${
                    item.accent === "red" 
                      ? "bg-slate-100 border-slate-200 text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white" 
                      : "bg-slate-100 border-slate-200 text-[#16a34a]"
                  }`}>
                    {getDifferentiatorIcon(item.id, "w-6 h-6")}
                  </div>

                  <div>
                    <h3 className="font-rajdhani text-lg sm:text-xl font-bold uppercase tracking-wider text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. STATS COUNTER */}
      <StatsSection />

      {/* 9. PRODUCTS & EQUIPMENT SUPPLY */}
      <section id="products" className="py-24 bg-slate-50 border-y border-slate-200 relative animate-fadeIn">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#f97316]/3 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <h2 className="heading-glossy font-rajdhani text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-wider uppercase mb-5 block">
              PRODUCTS &amp; EQUIPMENT SUPPLY
            </h2>
            <div className="flex justify-center items-center gap-2">
              <span className="h-[3px] w-16 bg-[#f97316] rounded-full" />
              <div className="h-2.5 w-2.5 bg-[#f97316] rotate-45" />
              <span className="h-[3px] w-16 bg-[#f97316] rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            
            {/* 1. REPAIR & MAINTENANCE SERVICES CARD */}
            <div 
              onClick={() => setRepairModalOpen(true)}
              className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 to-transparent hover:from-[#f97316] hover:via-[#f97316]/50 hover:to-orange-500/20 shadow-sm hover:shadow-lg transition-all duration-500 cursor-pointer flex flex-col transform hover:-translate-y-1.5 overflow-hidden"
            >
              {/* Card Inner Wrapper */}
              <div className="bg-white rounded-[15px] overflow-hidden flex flex-col h-full relative z-10">
                
                {/* Image Container with Gloss Shine Reflection */}
                <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-100">
                  <img 
                    src="/inverter-repair-services.jpg" 
                    alt="REPAIR & MAINTENANCE SERVICES" 
                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-all duration-700 opacity-95 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  {/* Sheen reflection sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  
                  {/* Modern tech grid pattern/scrim overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Action Badge */}
                  <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest text-[#f97316] uppercase font-bold flex items-center gap-1.5 shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f97316] animate-pulse" />
                    CLICK TO EXPAND
                  </div>
                </div>
                
                {/* Text Content Area */}
                <div className="p-8 sm:p-10 text-center bg-white flex-1 flex flex-col justify-between items-center relative overflow-hidden">
                  {/* Modern ambient line separating image and text */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                  
                  <div className="space-y-3 my-auto">
                    <span className="text-[10px] font-mono font-black tracking-[0.2em] text-[#f97316] uppercase block">
                      ENGINEERING COMPONENT DIVISION
                    </span>
                    <h3 className="font-rajdhani text-2xl sm:text-3xl font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#f97316] transition-colors duration-300">
                      REPAIR &amp; MAINTENANCE SERVICES
                    </h3>
                    <div className="flex justify-center items-center gap-1 text-[11px] font-mono text-slate-400 mt-2">
                      <span>[</span>
                      <span className="text-slate-600 font-bold uppercase tracking-widest group-hover:text-slate-800 transition-colors">8 SPECIALIZED DIVISIONS</span>
                      <span>]</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 2. SPARE PARTS & EQUIPMENT SUPPLY CARD */}
            <div 
              onClick={() => setSparesModalOpen(true)}
              className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 to-transparent hover:from-blue-600 hover:via-blue-600/50 hover:to-cyan-500/20 shadow-sm hover:shadow-lg transition-all duration-500 cursor-pointer flex flex-col transform hover:-translate-y-1.5 overflow-hidden"
            >
              {/* Card Inner Wrapper */}
              <div className="bg-white rounded-[15px] overflow-hidden flex flex-col h-full relative z-10">
                
                {/* Image Container with Gloss Shine Reflection */}
                <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-100">
                  <img 
                    src="/untitled-design-1.jpg" 
                    alt="SPARE PARTS & EQUIPMENT SUPPLY" 
                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-all duration-700 opacity-95 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  {/* Sheen reflection sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  
                  {/* Modern tech grid pattern/scrim overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Action Badge */}
                  <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest text-[#2563eb] uppercase font-bold flex items-center gap-1.5 shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb] animate-pulse" />
                    CLICK TO EXPAND
                  </div>
                </div>
                
                {/* Text Content Area */}
                <div className="p-8 sm:p-10 text-center bg-white flex-1 flex flex-col justify-between items-center relative overflow-hidden">
                  {/* Modern ambient line separating image and text */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                  
                  <div className="space-y-3 my-auto">
                    <span className="text-[10px] font-mono font-black tracking-[0.2em] text-[#2563eb] uppercase block">
                      SUPPLY &amp; LOGISTICS DIVISION
                    </span>
                    <h3 className="font-rajdhani text-2xl sm:text-3xl font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#2563eb] transition-colors duration-300">
                      SPARE PARTS &amp; EQUIPMENT SUPPLY
                    </h3>
                    <div className="flex justify-center items-center gap-1 text-[11px] font-mono text-slate-400 mt-2">
                      <span>[</span>
                      <span className="text-slate-600 font-bold uppercase tracking-widest group-hover:text-slate-800 transition-colors">10 CERTIFIED DIVISIONS</span>
                      <span>]</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 10. CLIENT TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <span className="font-rajdhani text-[#f97316] text-sm font-semibold tracking-[0.2em] uppercase block mb-3">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="heading-glossy font-rajdhani text-5xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase mb-4 block">
              WHAT OUR PARTNERS SAY
            </h2>
            <div className="h-1 w-20 bg-[#f97316] mx-auto mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id}
                id={`testimonial-${t.id}`}
                className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-[#f97316]/50 transition-colors relative group"
              >
                <div className="absolute top-6 right-6 text-slate-200 opacity-50 group-hover:text-[#f97316] group-hover:opacity-40 transition-all">
                  <Quote className="w-10 h-10" />
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-[#eab308]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Quote content */}
                  <p className="font-sans text-xs sm:text-sm text-slate-700 leading-relaxed italic font-medium">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author profile */}
                <div className="border-t border-slate-100 pt-5 mt-6">
                  <h4 className="font-rajdhani text-sm font-bold uppercase text-slate-900">
                    {t.author}
                  </h4>
                  <p className="text-xs text-[#f97316] font-mono mt-0.5 uppercase tracking-wider">
                    {t.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. CONTACT SECTION */}
      <ContactForm 
        selectedSubject={selectedSubject} 
        onSubjectChange={(subj) => setSelectedSubject(subj)} 
      />

      {/* 12. FOOTER */}
      <footer className="bg-slate-100 border-t border-slate-200 pt-16 pb-8 text-xs text-slate-600 relative">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-200">
          
          {/* Col 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4.5">
              <Logo className="h-13 w-auto text-slate-900" />
              <div className="flex flex-col">
                <span className="font-rajdhani text-2xl sm:text-3xl font-black text-slate-900 tracking-widest leading-none">APLICON</span>
                <span className="text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.10em] text-slate-500 uppercase mt-1 leading-none">
                  ENGINEERING &amp; SERVICES PVT LTD
                </span>
              </div>
            </div>
            
            <p className="text-xs leading-relaxed max-w-sm text-slate-500">
              Aplicon Engineering &amp; Services Pvt Ltd delivers premium end-to-end support for solar thermal systems, thermal power O&amp;M, automation, and custom water treatments. Powering India's Industrial Future.
            </p>
            
            <span className="text-[10px] text-[#f97316] font-bold uppercase tracking-widest block font-rajdhani">
              ● ISO 9001:2015 CERTIFIED QUALITY
            </span>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-rajdhani text-sm font-bold uppercase tracking-widest text-[#f97316] border-b border-slate-200 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 font-semibold">
              {["Home", "About", "Services", "Why Us", "Products", "Contact"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="hover:text-slate-900 hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-rajdhani text-sm font-bold uppercase tracking-widest text-[#f97316] border-b border-slate-200 pb-2">
              Expert Areas
            </h4>
            <ul className="space-y-2 font-semibold">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button 
                    onClick={() => {
                      setSelectedService(srv);
                    }}
                    className="hover:text-slate-900 hover:underline text-left cursor-pointer"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Primary Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-rajdhani text-sm font-bold uppercase tracking-widest text-[#f97316] border-b border-slate-200 pb-2">
              Corporate Office
            </h4>
            <ul className="space-y-3 leading-relaxed text-slate-500">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#f97316] shrink-0" />
                <span className="text-[11px] font-semibold leading-normal">FF-23-25, Ajnara Arcade, Crossing Republik, Ghaziabad (UP), India – 201016</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 mt-0.5 text-[#f97316] shrink-0" />
                <div className="flex flex-col gap-2 text-[11px] font-semibold text-slate-500 w-full">
                  <div className="border-b border-slate-200/50 pb-1.5">
                    <span className="text-[9px] font-extrabold uppercase text-[#f97316] block tracking-widest mb-0.5">Sales Dept</span>
                    <a href="mailto:sales@aplicon.co.in" className="hover:text-[#f97316] block leading-snug">sales@aplicon.co.in</a>
                    <a href="tel:+919910415644" className="text-slate-400 hover:text-[#f97316] block font-mono text-[10px] mt-0.5">+91 9910415644</a>
                  </div>
                  <div className="border-b border-slate-200/50 pb-1.5">
                    <span className="text-[9px] font-extrabold uppercase text-[#f97316] block tracking-widest mb-0.5">Spares Dept</span>
                    <a href="mailto:spares@aplicon.co.in" className="hover:text-[#f97316] block leading-snug">spares@aplicon.co.in</a>
                    <a href="tel:+918090413114" className="text-slate-400 hover:text-[#f97316] block font-mono text-[10px] mt-0.5">+91 8090413114</a>
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold uppercase text-[#f97316] block tracking-widest mb-0.5">Services Dept</span>
                    <a href="mailto:services@aplicon.co.in" className="hover:text-[#f97316] block leading-snug">services@aplicon.co.in</a>
                    <a href="tel:+919319684422" className="text-slate-400 hover:text-[#f97316] block font-mono text-[10px] mt-0.5">+91 9319684422</a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-medium text-[11px] text-slate-500 border-t border-slate-200/50">
          <p>© 2026 Aplicon Engineering &amp; Services Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:text-slate-900 hover:underline">Privacy Policy</a>
            <a href="#about" className="hover:text-slate-900 hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>


      {/* INTERACTIVE FLOATING ELEMENTS REQUIRED */}

      {/* A. Fixed Bottom CTA Bar on Mobile only */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-4 py-3 z-30 flex items-center justify-between gap-3 shadow-md">
        <div>
          <span className="font-rajdhani text-[9px] font-black tracking-widest text-[#f97316] uppercase block">
            OFFICIAL B2B OUTLET
          </span>
          <span className="text-slate-800 text-[11px] font-bold">
            services@aplicon.co.in
          </span>
        </div>
        <a 
          id="mobile-bottom-quote-btn"
          href="#contact"
          className="px-5 py-2.5 bg-[#f97316] text-[#f0f4ff] hover:text-white text-xs font-bold uppercase tracking-wider font-rajdhani rounded hover:bg-[#ea580c]"
        >
          Get a Quote
        </a>
      </div>

      {/* B. Floating green WhatsApp Button */}
      <a 
        id="floating-whatsapp-btn"
        href="https://wa.me/919910415644?text=Hi%20Aplicon%20team,%20I'd%20like%20to%20request%20a%20technical%20quote%20regarding%20Industrial%20Engineering%20Services."
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-6 right-6 z-40 p-4 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-full transition-all duration-300 shadow-md hover:scale-105 animate-pulse cursor-pointer flex items-center justify-center border border-white/20"
        aria-label="Connect on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
      </a>

      {/* C. Scroll Back to Top Button */}
      {showBackToTop && (
        <button 
          id="scroll-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-36 md:bottom-24 right-6 z-40 p-3 bg-white hover:bg-[#f97316] border border-slate-200 text-slate-700 hover:text-white rounded-full transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center focus:outline-none"
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5 focus:outline-none" />
        </button>
      )}


      {/* D. Services detailed list modal overlay */}
      <ServiceModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
        onEnquire={handleEnquireService}
      />

      {/* E. Technical Repair and Maintenance Catalogue modal */}
      <RepairDetailsModal
        isOpen={repairModalOpen}
        onClose={() => setRepairModalOpen(false)}
        onEnquire={handleEnquireService}
      />

      {/* F. Technical Spare Parts Supply Catalogue modal */}
      <SparesDetailsModal
        isOpen={sparesModalOpen}
        onClose={() => setSparesModalOpen(false)}
        onEnquire={handleEnquireService}
      />

    </div>
  );
}
