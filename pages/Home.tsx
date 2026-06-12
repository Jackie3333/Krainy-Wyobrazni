import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Smile, Star, Calendar, PartyPopper, Users, Coffee, CheckCircle, ArrowRight, Phone, UserCheck, Palette, Award, Puzzle, ChevronLeft, ChevronRight, Zap, Building2, Briefcase, Check } from 'lucide-react';
import SEO from '../components/SEO.tsx';
import { testimonials } from '../data/testimonials.ts';

const heroImages = [
  'https://i.imgur.com/mzL34hk.jpeg', // Dry Ice
  'https://i.imgur.com/eCfig8P.jpeg', // Face Paint
  'https://i.imgur.com/M2bOhP0.jpeg', // Bubbles
  'https://i.imgur.com/DeShFS3.jpeg', // New image 1 (Updated)
  'https://i.imgur.com/2OvYMBm.jpeg', // New image 2 (Eksperymenty)
];

// Custom Bubbles Icon component
const BubblesIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`lucide lucide-bubbles-icon lucide-bubbles ${className}`}
  >
    <path d="M7.001 15.085A1.5 1.5 0 0 1 9 16.5"/>
    <circle cx="18.5" cy="8.5" r="3.5"/>
    <circle cx="7.5" cy="16.5" r="5.5"/>
    <circle cx="7.5" cy="4.5" r="2.5"/>
  </svg>
);

const FeatureCard = ({ icon, title, text, colorClass, link }: { icon: React.ReactNode, title: string, text: string, colorClass: string, link?: string }) => {
  const content = (
    <div className={`bg-white p-8 rounded-3xl shadow-soft hover:-translate-y-2 transition-all duration-300 border border-kw-border h-full flex flex-col ${link ? 'cursor-pointer hover:border-kw-primary/30' : ''}`}>
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${colorClass} text-white shadow-md transform rotate-3`}>
        {icon}
      </div>
      <h3 className="text-xl font-heading font-bold text-kw-primary mb-3 flex items-center gap-2">
        {title}
        {link && <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />}
      </h3>
      <p className="text-kw-muted leading-relaxed flex-grow">{text}</p>
    </div>
  );

  return link ? <Link to={link} className="block h-full group">{content}</Link> : content;
};

const OccasionCard = ({ title, icon, color, path }: { title: string, icon: React.ReactNode, color: string, path: string }) => (
  <Link to={path} className="group block relative overflow-hidden rounded-[32px] bg-white border border-kw-border hover:shadow-lg transition-all duration-300 hover:border-kw-primary/30 h-full">
    <div className={`h-32 ${color} flex items-center justify-center text-white relative overflow-hidden`}>
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity"></div>
      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl border border-white/20">
        {icon}
      </div>
    </div>
    <div className="p-6 text-center">
      <h3 className="font-heading font-bold text-kw-text text-lg group-hover:text-kw-primary transition-colors leading-tight">{title}</h3>
      <div className="mt-2 flex items-center justify-center gap-1 text-[10px] text-kw-muted uppercase font-bold tracking-widest">
         <span>Zobacz szczegóły</span>
         <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </Link>
);

const TestimonialCard = ({ name, text, source, link }: { name: string, text: string, source?: string, link?: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  // Jeśli tekst jest dłuższy niż np. 200 znaków, traktujemy go jako "długi"
  const isLongText = text.length > 200;

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className="bg-white p-6 md:p-8 rounded-[28px] border border-kw-border shadow-sm flex flex-col h-full min-h-[250px] relative hover:shadow-md hover:border-kw-primary/30 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex text-kw-accent-yellow mb-4 relative z-10 group-hover:scale-105 transition-transform origin-left">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-5 h-5 bg-kw-accent-yellow/10 rounded-md flex items-center justify-center mr-1">
             <Star size={10} fill="currentColor" />
          </div>
        ))}
      </div>
      
      <div className="flex-grow">
        <p className={`text-kw-text text-sm md:text-base leading-snug mb-2 transition-all italic ${isExpanded ? '' : 'line-clamp-6'}`}>
          "{text}"
        </p>
        {isLongText && (
          <button 
            className="text-xs font-bold text-kw-primary mt-1 hover:underline focus:outline-none flex items-center gap-1"
          >
            {isExpanded ? 'Zwiń' : 'Czytaj więcej'}
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-kw-border pt-4 mt-4 mt-auto">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-kw-primary to-kw-primary-hover flex items-center justify-center font-bold text-white text-base shrink-0 shadow-md">
              {name.charAt(0)}
          </div>
          <div className="flex-grow min-w-0">
             <p className="font-heading font-bold text-kw-primary text-sm leading-none mb-1">{name}</p>
             <a 
                href={link || "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[10px] uppercase font-bold tracking-widest text-kw-muted hover:text-kw-primary transition-colors flex items-center gap-1 w-fit"
             >
                {source || 'Klient Oferteo'}
                <ArrowRight size={10} />
             </a>
          </div>
      </div>
    </div>
  );
};

const WhyUsItem = ({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) => (
  <div className="flex gap-4 md:gap-8 items-start group">
    <div className="w-14 h-14 md:w-20 md:h-20 rounded-[24px] md:rounded-[28px] bg-white border border-kw-border text-kw-primary flex items-center justify-center shrink-0 shadow-sm group-hover:bg-kw-primary group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
      {React.cloneElement(icon as React.ReactElement<any>, { size: 32 })}
    </div>
    <div className="flex-grow pt-1">
      <h3 className="font-heading font-bold text-xl md:text-3xl text-kw-primary mb-2 md:mb-3 leading-tight group-hover:translate-x-1 transition-transform">{title}</h3>
      <p className="text-kw-muted text-sm md:text-xl leading-relaxed">{text}</p>
    </div>
  </div>
);

const Home: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Carousel State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Dynamic States
  const [sliderImagesList, setSliderImagesList] = useState<string[]>(heroImages);
  const [heroTitleText, setHeroTitleText] = useState<string>('Odkryj magiczne <br />\n              <span class="text-kw-primary relative inline-block mt-1 md:mt-2">\n                Krainy Wyobraźni\n                <svg class="absolute -bottom-1 md:-bottom-2 left-0 w-full h-3 md:h-4 text-kw-accent-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">\n                  <path d="M0 5 Q 50 15 100 5" stroke="currentColor" stroke-width="8" fill="none" opacity="0.6" />\n                </svg>\n              </span>');
  const [heroDescText, setHeroDescText] = useState<string>("Tworzymy świat, w którym dziecięca wyobraźnia nie ma granic. Profesjonalne animacje od kameralnych urodzin po wielkie eventy.");
  const [homeTestimonials, setHomeTestimonials] = useState<any[]>(testimonials);
  const [oferteoLogoType, setOferteoLogoType] = useState<string>('image');
  const [oferteoLogoUrl, setOferteoLogoUrl] = useState<string>("https://www.oferteo.pl/images/buttons/badge-best-current-2026.png");
  const [oferteoLogoSvg, setOferteoLogoSvg] = useState<string>("");

  useEffect(() => {
    const fetchHomeConfig = async () => {
      try {
        const res = await fetch('/api/settings/home-config');
        if (res.ok) {
          const data = await res.json();
          if (data.sliderImages && Array.isArray(data.sliderImages) && data.sliderImages.length > 0) {
            setSliderImagesList(data.sliderImages);
          }
          if (data.heroTitle) {
            setHeroTitleText(data.heroTitle);
          }
          if (data.heroDescription) {
            setHeroDescText(data.heroDescription);
          }
          if (data.testimonials && Array.isArray(data.testimonials)) {
            const merged = [...data.testimonials];
            testimonials.forEach(def => {
              const exists = merged.some(m => (m.text || '').toLowerCase().trim() === (def.text || '').toLowerCase().trim());
              if (!exists) {
                merged.push(def);
              }
            });
            setHomeTestimonials(merged);
          }
          if (data.oferteoLogoType) {
            setOferteoLogoType(data.oferteoLogoType);
          }
          if (data.oferteoLogoUrl) {
            setOferteoLogoUrl(data.oferteoLogoUrl);
          }
          if (data.oferteoLogoSvg) {
            setOferteoLogoSvg(data.oferteoLogoSvg);
          }
        }
      } catch (e) {
        console.error("Błąd pobierania konfiguracji strony głównej", e);
      }
    };
    fetchHomeConfig();
  }, []);

  // Infinite loop helpers
  const displayTestimonials = [...homeTestimonials, ...homeTestimonials.slice(0, 4)];

  // Hero Image Slider
  useEffect(() => {
    if (sliderImagesList.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % sliderImagesList.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImagesList]);

  // Carousel Responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, visibleCount]);

  const nextSlide = () => {
    if (currentIndex >= homeTestimonials.length) {
      setIsTransitioning(false);
      setCurrentIndex(0);
      setTimeout(() => {
        setIsTransitioning(true);
        setCurrentIndex(1);
      }, 20);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(homeTestimonials.length);
      setTimeout(() => {
        setIsTransitioning(true);
        setCurrentIndex(homeTestimonials.length - 1);
      }, 20);
    } else {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const goToSlide = (index: number) => {
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) nextSlide();
    else if (distance < -minSwipeDistance) prevSlide();
    
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const totalDots = homeTestimonials.length;
  const activeDot = homeTestimonials.length > 0 ? (currentIndex % homeTestimonials.length) : 0;

  return (
    <>
      <SEO 
        title="Krainy Wyobraźni - Animacje dla dzieci Warszawa i okolice" 
        description="Profesjonalne animacje dla dzieci na urodziny, wesela i komunie. Pokazy baniek XXL, eksperymenty naukowe, zabawy ruchowe. Dojazd: Warszawa, Mińsk Mazowiecki, Otwock." 
        keywords="animacje dla dzieci Warszawa, animator dla dzieci Mińsk Mazowiecki, urodziny dla dzieci Warszawa, animator na wesele mazowieckie, pokazy baniek XXL, eksperymenty dla dzieci, organizacja imprez dla dzieci, atrakcje dla dzieci Otwock, Krainy Wyobraźni"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "EntertainmentBusiness",
              "@id": "https://krainywyobrazni.pl/#organization",
              "name": "Krainy Wyobraźni Wiktoria Dziewulska",
              "description": "Profesjonalne animacje dla dzieci, pokazy baniek XXL, eksperymenty naukowe i zabawy ruchowe na urodziny, wesela, komunie i eventy firmowe.",
              "url": "https://krainywyobrazni.pl",
              "telephone": "+48666515777",
              "email": "krainywyobrazni@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Warszawa",
                "addressRegion": "Mazowieckie",
                "addressCountry": "PL"
              },
              "areaServed": [
                {"@type": "City", "name": "Warszawa"},
                {"@type": "City", "name": "Mińsk Mazowiecki"},
                {"@type": "City", "name": "Otwock"},
                {"@type": "City", "name": "Pruszków"},
                {"@type": "City", "name": "Wołomin"}
              ],
              "priceRange": "$$"
            },
            {
              "@type": "Service",
              "name": "Pokazy Baniek XXL i Zamykanie w Bańce",
              "provider": {"@id": "https://krainywyobrazni.pl/#organization"},
              "areaServed": {"@type": "State", "name": "Mazowieckie"},
              "description": "Niezapomniane pokazy wielkich baniek mydlanych oraz atrakcja zamykania dzieci w bańce. Idealne na wesela, urodziny i komunie.",
              "serviceType": "Animacje Eventowe"
            },
            {
              "@type": "Service",
              "name": "Eksperymenty Naukowe i Warsztaty dla Dzieci",
              "provider": {"@id": "https://krainywyobrazni.pl/#organization"},
              "areaServed": {"@type": "State", "name": "Mazowieckie"},
              "description": "Bezpieczne i fascynujące eksperymenty m.in. z użyciem suchego lodu oraz tworzenie slime. Edukacyjna rozrywka (edutainment) na eventy i urodziny.",
              "serviceType": "Edukacja i Rozrywka"
            }
          ]
        }}
      />
      
      {/* 1. Hero Section */}
      <section className="relative py-8 md:py-20 px-4 overflow-hidden lg:min-h-[600px] flex items-center">
        <div className="container mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-2xl text-kw-primary font-bold text-xs md:text-sm mb-6 md:mb-8 border border-kw-border shadow-sm animate-fade-in-up">
              <div className="w-3 h-3 rounded-[4px] bg-kw-accent-turquoise animate-pulse"></div>
              Warszawa i okolice do 100km
            </div>
            
            <h1 
              className="text-3xl md:text-6xl lg:text-7xl font-heading font-extrabold text-kw-text mb-4 md:mb-8 leading-tight md:leading-[1.1]"
              dangerouslySetInnerHTML={{ __html: heroTitleText }}
            />
            
            <p className="text-sm md:text-xl text-kw-muted mb-8 md:mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {heroDescText}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center lg:justify-start">
              <Link to="/oferta" className="w-full sm:w-auto bg-kw-primary hover:bg-kw-primary-hover text-white px-10 py-5 rounded-[24px] font-bold text-lg shadow-lg hover:shadow-kw-primary/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group active:scale-95">
                Nasza Oferta
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/kontakt" className="w-full sm:w-auto bg-white hover:bg-gray-50 text-kw-primary border-2 border-kw-primary/10 hover:border-kw-primary px-10 py-5 rounded-[24px] font-bold text-lg transition-all shadow-sm hover:shadow-md text-center active:scale-95">
                Kontakt
              </Link>
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2 h-[280px] sm:h-[450px] md:h-[550px] w-full max-w-[600px] mx-auto group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-kw-accent-blue/20 to-kw-accent-coral/20 rounded-full blur-3xl opacity-60"></div>
            
            <Link to="/galeria" 
              className="block relative w-full h-full rounded-[32px] md:rounded-[56px] overflow-hidden shadow-2xl border-[6px] md:border-[8px] border-white rotate-1 hover:rotate-0 transition-all duration-700 transform-gpu z-10"
              style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)', maskImage: 'radial-gradient(white, black)' }} // Wymusza przycinanie rogów w Safari/Chrome podczas animacji
            >
                {sliderImagesList.map((img, index) => (
                    <img 
                      key={index}
                      src={img} 
                      alt="Animacje dla dzieci" 
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}
                
                {/* Overlay Text */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center z-10">
                  <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl text-kw-primary font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2">
                    <Sparkles size={20} />
                    Zobacz Galerię
                  </div>
                </div>
            </Link>
            
            {/* Widget Gwarancja */}
            <div className="absolute -bottom-2 -left-2 md:bottom-12 md:-left-12 bg-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-2xl border border-kw-border flex items-center gap-2 md:gap-3 animate-bounce-slow z-30">
                <div className="bg-kw-accent-yellow w-8 h-8 md:w-10 h-10 rounded-lg md:rounded-xl flex items-center justify-center text-kw-primary shadow-md shrink-0">
                    <Star fill="currentColor" size={18} className="md:w-5 md:h-5" />
                </div>
                <div>
                    <p className="font-extrabold text-kw-text text-[10px] md:text-sm leading-none mb-0.5 md:mb-1">Gwarancja</p>
                    <p className="text-[7px] md:text-[9px] text-kw-muted font-bold uppercase tracking-widest">Uśmiechu dziecka</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Opinie */}
      <section className="bg-white py-16 md:py-20 px-4 rounded-[40px] md:rounded-[80px] relative z-20 mx-2 md:mx-6 mb-12 overflow-hidden border border-kw-border/50">
        <div className="container mx-auto">
          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 px-4 md:px-12 gap-8">
            <div className="text-center md:text-left">
               <h2 className="text-2xl md:text-5xl font-heading font-bold text-kw-primary mb-2 md:mb-3">Co mówią o nas rodzice?</h2>
               <p className="text-kw-muted text-base md:text-lg font-medium">Prawdziwe opinie z naszych realizacji.</p>
            </div>
            
             <a 
              href="https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:scale-105 transition-transform shrink-0 block"
            >
              {oferteoLogoType === 'svg' && oferteoLogoSvg ? (
                <div 
                  className="w-28 md:w-40 h-auto flex items-center justify-center text-kw-primary"
                  dangerouslySetInnerHTML={{ __html: oferteoLogoSvg }} 
                />
              ) : (
                <img 
                  src={oferteoLogoUrl || "https://www.oferteo.pl/images/buttons/badge-best-current-2026.png"} 
                  alt="Najlepsi Animatorzy dla dzieci Warszawa 2026" 
                  className="w-28 md:w-40 h-auto" 
                />
              )}
            </a>
          </div>
          
          <div 
            className="relative max-w-7xl mx-auto px-2 md:px-12"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="overflow-hidden px-2 md:px-4">
              <div 
                className={`flex items-stretch ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : 'transition-none'}`}
                style={{ transform: `translateX(-${(currentIndex * (100 / visibleCount))}%)` }}
              >
                {displayTestimonials.map((testimonial, idx) => (
                  <div 
                    key={`${testimonial.id}-${idx}`}
                    className="flex-shrink-0 px-2 md:px-4 box-border"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <TestimonialCard 
                      name={testimonial.name} 
                      text={testimonial.text} 
                      source={testimonial.source}
                      link={testimonial.link}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={prevSlide}
              className="absolute top-1/2 -left-1 md:-left-6 -translate-y-1/2 bg-white text-kw-primary w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl shadow-xl border border-kw-border hover:bg-kw-primary hover:text-white transition-all z-10 flex items-center justify-center group"
              aria-label="Poprzednia opinia"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={nextSlide}
              className="absolute top-1/2 -right-1 md:-right-6 -translate-y-1/2 bg-white text-kw-primary w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl shadow-xl border border-kw-border hover:bg-kw-primary hover:text-white transition-all z-10 flex items-center justify-center group"
              aria-label="Następna opinia"
            >
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: totalDots }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeDot ? 'bg-kw-primary w-10 shadow-md' : 'bg-kw-border w-2 hover:bg-kw-muted'
                }`}
                aria-label={`Przejdź do opinii ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Najpopularniejsze atrakcje */}
      <section className="py-20 px-4 container mx-auto">
        <div className="text-center mb-12">
          <span className="text-kw-primary font-bold tracking-widest uppercase text-xs mb-3 block px-4 py-1.5 bg-kw-surface inline-block rounded-lg border border-kw-border">Nasze Hity</span>
          <h2 className="text-2xl md:text-5xl font-heading font-bold text-kw-text mb-4 mt-4">Ulubione atrakcje dzieci</h2>
          <p className="text-kw-muted max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            To właśnie te punkty programu sprawiają, że dzieci piszczą z radości!
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard 
              icon={<BubblesIcon size={32} />}
              title="Wielkie Bańki XXL"
              text="Pokazy zamykania w bańce i tysiące baniek mydlanych fruwających w powietrzu. Magia, która zachwyca każdego - małego i dużego."
              colorClass="bg-kw-accent-blue"
            />
            <FeatureCard 
              icon={<Smile size={32} />}
              title="Malowanie Buziek"
              text="Przemieniamy dzieci w ulubione postacie bajkowe, superbohaterów czy zwierzątka, używając wyłącznie bezpiecznych, atestowanych farb."
              colorClass="bg-kw-accent-coral"
              link="/facepainting"
            />
            <FeatureCard 
              icon={<Sparkles size={32} />}
              title="Warsztaty Slime"
              text="Kreatywna, sensoryczna zabawa w tworzenie własnego, kolorowego i ciągnącego się glutka. Absolutny hit każdego przyjęcia!"
              colorClass="bg-kw-accent-turquoise"
            />
        </div>
      </section>

      {/* 4. Safety First */}
      <section className="container mx-auto px-4 mb-20">
          <div className="bg-kw-primary rounded-[40px] md:rounded-[56px] p-8 md:p-20 relative overflow-hidden text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
            
            <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
                <div>
                    <div className="inline-block bg-white/10 px-4 py-2 rounded-2xl text-kw-accent-yellow font-bold text-xs mb-6 border border-white/20 uppercase tracking-widest">
                        Standardy Bezpieczeństwa
                    </div>
                    <h2 className="text-2xl md:text-5xl font-heading font-bold mb-6 md:mb-8 leading-tight text-white">
                        Dobra zabawa to bezpieczna zabawa
                    </h2>
                    <p className="text-indigo-100 text-base md:text-lg mb-8 leading-relaxed">
                        Stosujemy przejrzyste zasady opieki nad grupą, aby każdy rodzic mógł być spokojny o swoje dziecko podczas uroczystości.
                    </p>
                    
                    <div className="flex flex-col gap-6">
                        <div className="bg-white/10 p-5 rounded-[24px] flex items-center gap-5 border border-white/10 hover:bg-white/20 transition-all group">
                             <div className="w-14 h-14 rounded-2xl bg-kw-accent-yellow text-kw-primary flex items-center justify-center font-bold text-2xl shadow-lg transform group-hover:-rotate-6 transition-transform shrink-0">1</div>
                             <p className="font-bold text-base md:text-lg">Jeden animator na max 12-15 dzieci</p>
                        </div>
                        <div className="bg-white/10 p-5 rounded-[24px] flex items-center gap-5 border border-white/10 hover:bg-white/20 transition-all group">
                             <div className="w-14 h-14 rounded-2xl bg-kw-accent-yellow text-kw-primary flex items-center justify-center font-bold text-2xl shadow-lg transform group-hover:rotate-6 transition-transform shrink-0">2</div>
                             <p className="font-bold text-base md:text-lg">Tylko atestowany sprzęt i farby</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-10 text-kw-text shadow-3xl transform lg:rotate-2 hover:rotate-0 transition-all duration-700 border-b-[8px] border-kw-accent-turquoise">
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-kw-primary mb-6 md:mb-8">
                        Gwarancja Jakości
                    </h3>
                    <ul className="space-y-4 md:space-y-6">
                        {[
                            'Sprzęt animacyjny marki Akson',
                            'Farby wysokiej jakości (Superstar, FX Diamond, Grimmaster, Global Colours)',
                            'Scenariusze dopasowane do wieku'
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-4 text-kw-muted">
                                <div className="w-6 h-6 rounded-lg bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise shrink-0 mt-0.5">
                                    <Check size={16} strokeWidth={3} />
                                </div>
                                <span className="font-medium text-base md:text-lg leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
          </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="container mx-auto px-4 mb-20">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 bg-kw-surface p-8 md:p-10 rounded-[32px] md:rounded-[40px] border border-kw-border shadow-sm">
            <h2 className="text-2xl md:text-5xl font-heading font-bold text-kw-primary mb-4 md:mb-6">Zaufany wybór rodziców</h2>
            <p className="text-kw-text text-base md:text-2xl mb-6 md:mb-8 leading-relaxed">
              Każde wydarzenie traktujemy indywidualnie. Nasza pasja do pracy z dziećmi sprawia, że każda animacja jest autentyczna i pełna energii.
            </p>
            <div className="bg-white p-6 md:p-10 rounded-3xl border border-kw-border/50 shadow-md transform -rotate-1">
              <div className="flex items-center gap-4 md:gap-6 mb-4 md:mb-6">
                 <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-kw-accent-coral/10 flex items-center justify-center text-kw-accent-coral border border-kw-accent-coral/20">
                    <Heart fill="currentColor" size={28} />
                 </div>
                 <h3 className="font-heading font-bold text-kw-primary text-xl md:text-3xl">Wkładamy serce</h3>
              </div>
              <p className="text-kw-muted text-base md:text-xl italic leading-relaxed">
                "Cenię sobie kontakt z ludźmi – zarówno z dziećmi, jak i dorosłymi. Moim celem jest tworzenie wspomnień, które zostaną z Wami na lata."
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 grid sm:grid-cols-1 gap-y-10 md:gap-y-16 py-6 lg:py-16 px-2 md:px-10">
            <WhyUsItem 
              icon={<UserCheck />} 
              title="Indywidualne podejście" 
              text="Każda animacja jest dostosowana do specyficznych potrzeb i preferencji Twojego wydarzenia." 
            />
            <WhyUsItem 
              icon={<Palette />} 
              title="Bogata oferta" 
              text="Od malowania twarzy po eksperymenty naukowe – oferujemy atrakcje dla każdego wieku." 
            />
            <WhyUsItem 
              icon={<Award />} 
              title="Doświadczenie" 
              text="Setki zrealizowanych imprez to gwarancja wysokiej jakości i świetnej organizacji." 
            />
            <WhyUsItem 
              icon={<Coffee />} 
              title="Komfort rodziców" 
              text="Dzieci bawią się świetnie, a rodzice mogą w spokoju cieszyć się uroczystością." 
            />
          </div>
        </div>
      </section>

      {/* 6. Okazje */}
      <section className="bg-white py-20 px-4 mb-16">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-5xl font-heading font-bold text-kw-primary mb-4 md:mb-6">Na każdą okazję</h2>
            <p className="text-kw-muted text-base md:text-xl max-w-2xl mx-auto font-medium">
              Zadbamy o uśmiechy najmłodszych gości na Twoim wydarzeniu.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
            <OccasionCard 
              title="Imprezy rodzinne" 
              icon={<Heart size={36} />} 
              color="bg-kw-accent-coral" 
              path="/okazje" 
            />
            <OccasionCard 
              title="Dla firm" 
              icon={<Building2 size={36} />} 
              color="bg-kw-primary" 
              path="/wspolpraca" 
            />
            <OccasionCard 
              title="Warsztaty" 
              icon={<Palette size={36} />} 
              color="bg-kw-accent-turquoise" 
              path="/warsztaty" 
            />
            <OccasionCard 
              title="Klient indywidualny" 
              icon={<UserCheck size={36} />} 
              color="bg-kw-accent-blue" 
              path="/oferta" 
            />
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="pb-20 px-4 container mx-auto text-center">
        <div className="max-w-5xl mx-auto bg-white rounded-[40px] md:rounded-[56px] p-8 md:p-24 shadow-2xl border border-kw-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-kw-accent-blue via-kw-accent-yellow to-kw-accent-coral"></div>
          
          <h2 className="text-2xl md:text-6xl font-heading font-extrabold text-kw-text mb-6 md:mb-8">Zarezerwuj termin!</h2>
          <p className="text-base md:text-xl text-kw-muted mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
            Nie czekaj na ostatnią chwilę, zadzwoń i zapytaj o dostępność na Twój wielki dzień.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center">
            <a href="tel:666515777" className="bg-kw-accent-turquoise text-kw-text hover:bg-kw-accent-turquoise/90 px-8 py-4 md:py-5 rounded-[20px] md:rounded-[24px] font-bold text-lg md:text-xl shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-3 active:scale-95">
              <Phone size={24} className="shrink-0" />
              666 515 777
            </a>
            <Link to="/kontakt" className="bg-kw-primary text-white hover:bg-kw-primary-hover px-8 py-4 md:py-5 rounded-[20px] md:rounded-[24px] font-bold text-lg md:text-xl shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-3 group active:scale-95">
              <Calendar size={24} className="shrink-0" />
              Zapytaj o ofertę
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;