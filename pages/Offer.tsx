import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.tsx';
import SEO from '../components/SEO.tsx';
import { 
  Check, Star, Users, ArrowRight, Sparkles, 
  Move, Palette, Smile, Beaker, Wand2,
  ChevronDown, Phone, Calendar, Info, Clock,
  MapPin, UserCheck, Zap
} from 'lucide-react';
import { addOnAttractions, staffingRules } from '../data/offer.ts';

const pricingData = [
  { hours: 1, price: 500, popular: false },
  { hours: 2, price: 700, popular: false },
  { hours: 3, price: 950, popular: true },
  { hours: 4, price: 1150, popular: true },
  { hours: 5, price: 1350, popular: false },
  { hours: 6, price: 1550, popular: false },
];

const standardGroups = [
  {
    title: "Ruch i Emocje",
    description: "Dynamiczne gry i tańce, które integrują grupę, uwalniają energię i budują wspólne, radosne emocje.",
    color: "bg-kw-accent-coral",
    icon: Move,
    items: ["Zabawy ruchowe", "Zabawy z muzyką", "Tor przeszkód", "Przeciąganie liny"]
  },
  {
    title: "Hity Animacyjne",
    description: "To, co dzieci kochają najbardziej i co zostaje w pamięci.",
    color: "bg-kw-accent-blue",
    icon: Wand2,
    items: ["Tatuaże brokatowe", "Malowanie twarzy i ciała", "Skręcanie baloników", "Bańki mydlane XXL"]
  },
  {
    title: "Kreatywny Świat",
    description: "Twórcza przestrzeń, w której dzieci budują, projektują i ozdabiają swój własny, kolorowy świat.",
    color: "bg-kw-accent-turquoise",
    icon: Palette,
    items: ["Warsztaty plastyczne", "Słomki konstrukcyjne", "Piasek kinetyczny", "Artystyczne makijaże"]
  },
  {
    title: "Nauka i Fun",
    description: "Odkrywanie tajemnic natury, sensoryczne doświadczenia oraz wspólne poznawanie świata przez zabawę i współpracę.",
    color: "bg-kw-accent-yellow",
    icon: Beaker,
    items: ["Eksperymenty", "Slime (glutki)", "Chusta animacyjna", "Zabawy z wodą (lato)"]
  }
];

const Offer: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [pricesList, setPricesList] = useState(pricingData);
  const [attractionsList, setAttractionsList] = useState(addOnAttractions);

  useEffect(() => {
    fetch('/api/settings/offer-config')
      .then(res => res.json())
      .then(data => {
        if (data && data.prices && Array.isArray(data.prices)) {
          setPricesList(data.prices);
        }
        if (data && data.attractions && Array.isArray(data.attractions)) {
          setAttractionsList(data.attractions);
        }
      })
      .catch(err => console.error('Błąd pobierania konfiguracji oferty:', err));
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <SEO 
        title="Oferta Animacji" 
        description="Sprawdź ofertę Krain Wyobraźni: pakiet standardowy i atrakcje dodatkowe. Profesjonalne animacje w Warszawie, Mińsku Mazowieckim, Piasecznie i okolicach." 
        keywords="animacje dla dzieci Warszawa, animator dla dzieci Mińsk Mazowiecki, cennik animatora, atrakcje dla dzieci Otwock, animator Piaseczno, animator Legionowo, animator Pruszków, animator Józefów, animator z dojazdem"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Animacje dla dzieci",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Krainy Wyobraźni - Animacje dla dzieci"
          },
          "areaServed": {
            "@type": "State",
            "name": "Mazowieckie"
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Pakiety Animacyjne",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Pakiet Standardowy 1h"
                },
                "price": "500",
                "priceCurrency": "PLN"
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Pakiet Standardowy 2h"
                },
                "price": "700",
                "priceCurrency": "PLN"
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Pakiet Standardowy 3h"
                },
                "price": "950",
                "priceCurrency": "PLN"
              }
            ]
          }
        }}
      />
      <PageHeader 
        title="Nasza Oferta" 
        subtitle="Stwórz idealny plan imprezy wybierając z naszych pakietów i dodatków." 
      />

      <div className="container-custom section-spacing">
        
        {/* Sekcja Standard */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <span className="inline-block py-1.5 px-4 rounded-full bg-kw-surface text-kw-primary text-xs font-bold tracking-wider uppercase mb-3 border border-kw-border">
              Fundament Zabawy
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-kw-primary">Pakiet Standardowy</h2>
            <p className="text-kw-muted max-w-2xl mx-auto text-lg leading-relaxed">
              Nie robimy "sztywnych" programów. Poniższe atrakcje dowolnie miksujemy i dopasowujemy 
              na bieżąco do energii dzieci i charakteru Twojej imprezy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {standardGroups.map((group, index) => (
              <div 
                key={index}
                className="group bg-white rounded-[32px] md:rounded-[40px] border border-kw-border shadow-soft overflow-hidden flex flex-col sm:flex-row hover:shadow-xl transition-all duration-500"
              >
                <div className={`${group.color} p-6 md:p-8 sm:w-1/3 flex flex-col items-center justify-center text-white text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 shadow-lg border border-white/20 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <group.icon size={32} />
                  </div>
                  <h3 className="font-heading font-bold text-xl relative z-10 leading-tight">{group.title}</h3>
                </div>

                <div className="p-6 md:p-8 sm:w-2/3">
                  <p className="text-sm text-kw-muted mb-6 font-medium leading-relaxed">
                    {group.description}
                  </p>
                  <ul className="space-y-3">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-kw-text font-bold text-sm md:text-base">
                        <div className={`w-6 h-6 rounded-lg ${group.color} bg-opacity-10 flex items-center justify-center shrink-0`}>
                           <Check size={14} className={`${group.color.replace('bg-', 'text-')}`} strokeWidth={3} />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CENNIK */}
        <section className="mb-24 bg-kw-surface py-10 md:py-12 px-4 md:px-8 rounded-[40px] md:rounded-[48px] border border-kw-border shadow-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <span className="inline-block py-1 px-3 rounded-full bg-white text-kw-primary text-[10px] font-bold tracking-widest uppercase mb-3 border border-kw-border">
                Przejrzyste zasady
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-kw-primary">Cennik pakietu standardowego</h2>
              <p className="text-kw-muted text-sm md:text-lg max-w-2xl mx-auto mb-8">
                Ceny dla grup do 15 dzieci z jedną animatorką. Dojazd w promieniu <strong>20 km</strong> wliczony jest w cenę. 
                Dojeżdżamy do <strong>100 km</strong>.
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 md:gap-3 text-[10px] md:text-xs font-bold text-kw-primary mb-10 md:mb-12">
                <div className="flex items-center gap-2 bg-white px-3 md:px-4 py-2 rounded-xl border border-kw-border shadow-sm">
                  <Users size={14} className="text-kw-accent-coral" />
                  Max 15 dzieci
                </div>
                <div className="flex items-center gap-2 bg-white px-3 md:px-4 py-2 rounded-xl border border-kw-border shadow-sm">
                  <MapPin size={14} className="text-kw-accent-blue" />
                  Zasięg do 100 km
                </div>
                <div className="flex items-center gap-2 bg-white px-3 md:px-4 py-2 rounded-xl border border-kw-border shadow-sm">
                  <UserCheck size={14} className="text-kw-accent-turquoise" />
                  Extra animatorka: 120 zł/h
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-4 mb-10 md:mb-12 max-w-4xl mx-auto">
              {pricesList.map((item, idx) => (
                <div 
                  key={idx}
                  className={`relative group bg-white p-3 md:p-5 rounded-[20px] md:rounded-[24px] border transition-all duration-300 text-center flex flex-col justify-between ${
                    item.popular 
                    ? 'border-kw-primary shadow-md ring-1 ring-kw-primary/20 bg-gradient-to-b from-white to-kw-surface' 
                    : 'border-kw-border hover:border-kw-primary/30'
                  }`}
                >
                  {item.popular && (
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-kw-primary text-white text-[8px] md:text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1 whitespace-nowrap z-20">
                      <Zap size={10} fill="currentColor" />
                      Popularny wybór
                    </div>
                  )}
                  
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center mb-2 md:mb-3 transition-colors ${
                      item.popular ? 'bg-kw-primary text-white' : 'bg-kw-surface text-kw-primary'
                    }`}>
                      <Clock size={18} className="md:w-5 md:h-5" />
                    </div>
                    <span className="text-lg md:text-2xl font-heading font-bold text-kw-text leading-none">{item.hours}h</span>
                    <span className="text-[8px] md:text-[9px] text-kw-muted font-extrabold uppercase tracking-widest mt-1">animacji</span>
                  </div>

                  <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-kw-border/50">
                    <div className="flex flex-col items-center">
                      <span className="text-xl md:text-3xl font-heading font-extrabold text-kw-primary leading-none">{item.price}</span>
                      <span className="text-[9px] md:text-[10px] font-bold text-kw-muted mt-1 uppercase">PLN</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-6 md:gap-8">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full justify-center">
                <Link to="/kontakt" className="btn btn-primary px-8 py-4 rounded-2xl shadow-md text-base group w-full sm:w-auto">
                  <Calendar size={18} className="mr-2.5" />
                  Zapytaj o termin
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="tel:666515777" className="btn bg-white border-2 border-kw-primary text-kw-primary hover:bg-kw-surface px-8 py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-2.5 w-full sm:w-auto">
                  <Phone size={18} />
                  666 515 777
                </a>
              </div>
              
              <div className="flex items-start gap-2 text-kw-muted text-[10px] font-medium max-w-xl bg-white p-3 rounded-lg border border-kw-border/50 italic">
                <Info size={14} className="text-kw-primary shrink-0 mt-0.5" />
                <p>
                  Podane ceny są orientacyjne dla pakietu standardowego do 15 dzieci. Do 20 km dojazd w cenie, powyżej tego limitu koszt ustalamy indywidualnie.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Atrakcje Dodatkowe */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <span className="inline-block py-1.5 px-4 rounded-full bg-kw-surface text-kw-accent-turquoise text-xs font-bold tracking-wider uppercase mb-3 border border-kw-border">
              Coś Wyjątkowego
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-kw-primary">Atrakcje Dodatkowe</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-3 px-0 md:px-0">
            {attractionsList.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-[24px] border transition-all duration-300 overflow-hidden ${
                    isOpen 
                    ? 'border-kw-primary shadow-lg ring-1 ring-kw-primary/10' 
                    : 'border-kw-border shadow-soft hover:border-kw-primary/30'
                  }`}
                >
                  <button 
                    onClick={() => toggleAccordion(index)}
                    className="w-full px-5 py-4 md:px-8 md:py-5 flex items-center justify-between text-left group transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? 'bg-kw-primary text-white scale-105' : 'bg-kw-surface text-kw-primary group-hover:bg-kw-primary/5'
                      }`}>
                        <Sparkles size={20} className="md:w-6 md:h-6" />
                      </div>
                      <span className={`font-heading font-bold text-base md:text-xl transition-colors pr-2 ${
                        isOpen ? 'text-kw-primary' : 'text-kw-text group-hover:text-kw-primary'
                      }`}>
                        {item.title}
                      </span>
                    </div>
                    <div className={`transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-kw-primary' : 'text-kw-muted'}`}>
                      <ChevronDown size={20} className="md:w-6 md:h-6" />
                    </div>
                  </button>
                  
                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 md:px-8 pb-5 md:pb-8 pt-2">
                      <div className="p-4 md:p-5 bg-kw-surface rounded-2xl border border-kw-border/50">
                        <p className="text-kw-muted text-sm md:text-lg leading-relaxed">
                          {item.description}
                        </p>
                        {item.link && (
                          <Link to={item.link} className="inline-flex items-center gap-2 mt-4 text-kw-primary font-bold hover:underline">
                            Dowiedz się więcej <ArrowRight size={16} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Zasady */}
        <section className="mb-24">
          <div className="bg-white border border-kw-border rounded-[32px] md:rounded-[40px] p-6 md:p-16 relative overflow-hidden shadow-soft group hover:shadow-lg transition-shadow duration-300">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-kw-accent-blue via-kw-accent-yellow to-kw-accent-coral"></div>
             
             <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start md:items-center relative z-10">
                <div className="bg-kw-primary text-white p-6 md:p-8 rounded-[24px] md:rounded-[32px] shrink-0 mx-auto md:mx-0 shadow-xl group-hover:scale-105 transition-transform duration-300 transform -rotate-2">
                  <Users size={40} className="md:w-12 md:h-12" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-4xl font-heading font-bold mb-4 md:mb-6 text-kw-primary">Bezpieczeństwo i Animatorzy</h3>
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise shrink-0 border border-kw-accent-turquoise/20 shadow-sm mt-0.5">
                        <Check size={18} strokeWidth={3} className="md:w-5 md:h-5" />
                      </div>
                      <span className="text-sm md:text-lg text-kw-muted leading-relaxed pt-1">{staffingRules.standard}</span>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise shrink-0 border border-kw-accent-turquoise/20 shadow-sm mt-0.5">
                        <Check size={18} strokeWidth={3} className="md:w-5 md:h-5" />
                      </div>
                      <span className="text-sm md:text-lg text-kw-text font-bold leading-relaxed pt-1">{staffingRules.largeGroup}</span>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-kw-surface p-8 md:p-20 rounded-[32px] md:rounded-[48px] border border-kw-border shadow-soft relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-5xl font-heading font-bold mb-6 md:mb-8 text-kw-primary">Gotowi na magiczną zabawę?</h2>
            <Link to="/kontakt" className="btn btn-primary text-base md:text-lg px-8 md:px-12 py-4 md:py-5 rounded-3xl shadow-lg hover:shadow-xl group active:scale-95 transition-all">
              Zapytaj o wycenę
              <ArrowRight size={18} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

      </div>
    </>
  );
};

export default Offer;