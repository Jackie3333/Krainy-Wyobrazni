import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { workshopsData } from '../data/workshops';
import { ArrowRight, Phone, Calendar, CheckCircle, Clock, ShieldCheck, Info, Beaker, Palette, Sparkles, Smile, Gift, Brain, ZoomIn, X, ChevronUp, ChevronDown, Sprout, Cannabis, Bath } from 'lucide-react';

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
    className={className}
  >
    <path d="M7.001 15.085A1.5 1.5 0 0 1 9 16.5"/>
    <circle cx="18.5" cy="8.5" r="3.5"/>
    <circle cx="7.5" cy="16.5" r="5.5"/>
    <circle cx="7.5" cy="4.5" r="2.5"/>
  </svg>
);

const getWorkshopIcon = (id: string) => {
  switch (id) {
    case 'eksperymentalne': return Beaker;
    case 'ekologiczne': return Sprout;
    case 'kreatywne': return Palette;
    case 'kapielowe': return Bath;
    case 'sensoryczne': return Smile;
    case 'swiateczne': return Gift;
    case 'mydlarskie': return BubblesIcon;
    case 'jesienne': return Cannabis;
    default: return Brain;
  }
};

const Workshops: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const faqData = [
    { q: "Ile trwa warsztat?", a: "Czas trwania dostosowujemy do wieku dzieci i rodzaju wydarzenia. Szczegóły znajdziesz w opisie każdego warsztatu." },
    { q: "Dla jakiego wieku są warsztaty?", a: "Większość warsztatów jest odpowiednia dla dzieci w wieku 4-12 lat. Dla młodszych dzieci (2-4 lata) polecamy warsztaty sensoryczne." },
    { q: "Czy zapewniacie materiały?", a: "Zapewniamy wszystkie niezbędne materiały, fartuszki oraz zabezpieczenie miejsca pracy. Jesteśmy elastyczni – warsztaty mogą odbyć się przy stołach udostępnionych przez Państwa lub na podłodze, na naszych wygodnych piankowych matach." },
    { q: "Czy warsztaty są bezpieczne?", a: "Tak, bezpieczeństwo to nasz priorytet. Używamy atestowanych materiałów, a eksperymenty chemiczne są w pełni kontrolowane przez instruktora." },
    { q: "Gdzie dojeżdżacie?", a: "Działamy w Warszawie i okolicach do 100 km. Koszt dojazdu ustalany jest indywidualnie." },
    { q: "Jak wygląda rezerwacja i wycena?", a: "Wycena jest indywidualna i zależy od liczby dzieci, lokalizacji oraz rodzaju warsztatu. Napisz do nas lub zadzwoń, a prześlemy ofertę." }
  ];

  return (
    <>
      <SEO 
        title="Warsztaty dla dzieci" 
        description="Kreatywne i tematyczne warsztaty dla dzieci na urodziny, eventy firmowe i imprezy rodzinne. Warszawa i okolice do 100 km. Zapytaj o termin." 
        keywords="warsztaty dla dzieci mazowieckie, eksperymenty dla dzieci, organizacja imprez dla dzieci, atrakcje dla dzieci Sulejówek, animacje dla dzieci Wołomin, kreatywne warsztaty, warsztaty slime, warsztaty mydlarskie"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Warsztaty dla dzieci",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Krainy Wyobraźni - Animacje dla dzieci"
          },
          "areaServed": {
            "@type": "State",
            "name": "Mazowieckie"
          }
        }}
      />

      <section className="relative py-16 md:py-24 px-4 bg-kw-surface overflow-hidden rounded-b-[40px] border-b border-kw-border shadow-sm mb-12">
        <div className="absolute top-0 right-0 w-64 h-64 bg-kw-accent-turquoise/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-kw-accent-yellow/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-kw-primary mb-6 leading-tight">
            Warsztaty dla dzieci
          </h1>
          <p className="text-lg md:text-xl text-kw-muted mb-10 leading-relaxed max-w-2xl mx-auto">
            Tematyczne warsztaty, które łączą zabawę z kreatywnością. Świetne na urodziny, eventy firmowe, komunie, chrzciny i festyny – Warszawa i okolice do 100 km.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link 
              to="/kontakt?topic=warsztaty" 
              className="btn btn-primary shadow-lg hover:shadow-xl group text-lg"
            >
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-2 shrink-0 transition-transform group-hover:rotate-12">
                <Calendar size={18} />
              </div>
              Zapytaj o termin
            </Link>
            <a 
              href="tel:666515777" 
              className="btn bg-white border-2 border-kw-primary text-kw-primary hover:bg-kw-surface text-lg group"
            >
              <Phone size={20} className="mr-2 shrink-0" />
              Zadzwoń: 666 515 777
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            {['dopasowane do wieku', 'materiały po naszej stronie', 'bezpieczna organizacja'].map((tag, i) => (
              <span key={i} className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-bold text-kw-muted border border-kw-border shadow-sm">
                <div className="w-6 h-6 bg-kw-accent-turquoise/20 rounded-md flex items-center justify-center text-kw-accent-turquoise">
                   <CheckCircle size={14} />
                </div>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="container-custom">
        <section className="mb-16">
          <h2 className="text-xl font-heading font-bold text-kw-muted mb-6 text-center md:text-left uppercase tracking-wider text-xs">Wybierz temat warsztatów:</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {workshopsData.map((workshop) => {
              const IconComponent = getWorkshopIcon(workshop.id);
              return (
                <button 
                  key={workshop.id}
                  onClick={() => scrollToSection(workshop.id)}
                  className="group bg-white rounded-2xl p-4 border border-kw-border shadow-sm hover:shadow-xl hover:border-kw-primary/30 transition-all duration-300 hover:-translate-y-2 flex flex-row items-center gap-4 h-full cursor-pointer active:scale-95 text-left"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shrink-0 ${workshop.color} shadow-sm group-hover:shadow-md`}>
                      <IconComponent size={24} className="text-white transform group-hover:rotate-6 transition-transform" />
                  </div>
                  <h3 className="font-heading font-bold text-kw-primary text-sm leading-snug group-hover:text-kw-primary-hover transition-colors">
                    {workshop.title}
                  </h3>
                </button>
              );
            })}
          </div>
        </section>

        <div className="space-y-24 mb-24">
          {workshopsData.map((workshop) => {
            const IconComponent = getWorkshopIcon(workshop.id);
            return (
              <section key={workshop.id} id={workshop.id} className="scroll-mt-28">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                  <div className="w-full lg:w-5/12 relative group">
                    <div className="relative rounded-[32px] overflow-hidden border border-kw-border shadow-md cursor-zoom-in" onClick={() => setLightboxImage(workshop.image)}>
                      <img 
                        src={workshop.image} 
                        alt={workshop.title} 
                        className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute bottom-4 right-4 bg-white/95 p-3 rounded-2xl text-kw-primary opacity-0 group-hover:opacity-100 transition-all shadow-lg transform translate-y-2 group-hover:translate-y-0">
                         <ZoomIn size={24} />
                      </div>
                    </div>
                    <div className={`absolute -z-10 w-full h-full top-4 left-4 rounded-[32px] ${workshop.color} opacity-10`}></div>
                  </div>

                  <div className="w-full lg:w-7/12 flex flex-col">
                    <div className="flex items-start gap-5 mb-6">
                      <div className={`w-16 h-16 rounded-[24px] ${workshop.color} flex items-center justify-center text-white shadow-soft transform -rotate-3 shrink-0 mt-1`}>
                        <IconComponent size={32} />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-heading font-bold text-kw-primary leading-tight">
                        {workshop.title}
                      </h2>
                    </div>

                    <p className="text-lg text-kw-text mb-8 leading-relaxed font-medium">
                      {workshop.description}
                    </p>

                    <div className="mb-6 bg-kw-surface rounded-[24px] p-6 border border-kw-border">
                        <div className="flex items-center gap-4 mb-3">
                             <div className={`w-10 h-10 bg-white border border-kw-border rounded-xl flex items-center justify-center text-kw-primary shadow-sm`}>
                                <Clock size={20} />
                             </div>
                             <h4 className="font-heading font-bold text-kw-primary text-lg">Czas trwania</h4>
                        </div>
                        <p className="text-kw-text leading-relaxed pl-1">{workshop.duration}</p>
                    </div>

                    <div className="mb-8">
                        <h4 className="font-heading font-bold text-kw-text mb-4 text-xl flex items-center gap-3">
                           <div className="w-8 h-8 bg-kw-accent-yellow/20 rounded-lg flex items-center justify-center text-kw-primary shrink-0">
                              <Sparkles size={18} />
                           </div>
                           {workshop.whyTitle}
                        </h4>
                        <ul className="space-y-4">
                            {workshop.whyBullets.map((bullet, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <div className={`mt-1.5 w-6 h-6 rounded-lg ${workshop.color} opacity-20 shrink-0 flex items-center justify-center`}>
                                        <div className={`w-2 h-2 rounded-sm ${workshop.color}`}></div>
                                    </div>
                                    <span className="text-kw-muted text-sm md:text-base leading-relaxed">{bullet}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-4">
                      <Link 
                        to={`/kontakt?topic=warsztaty&category=${workshop.id}`} 
                        className={`btn text-white shadow-md hover:shadow-lg transition-all ${workshop.color} hover:opacity-90 flex-1 justify-center py-4`}
                      >
                        Zapytaj o termin
                      </Link>
                      <a 
                        href="tel:666515777"
                        className="btn bg-white border-2 border-kw-primary text-kw-primary hover:bg-kw-surface flex-1 justify-center py-4 group"
                      >
                        <Phone size={20} className="mr-2 shrink-0 group-hover:text-kw-primary transition-colors" />
                        Zadzwoń
                      </a>
                    </div>
                  </div>
                </div>

                {workshop.safetyTitle && workshop.safetyText && (
                    <div className="mt-10 bg-white border border-kw-border rounded-[32px] shadow-soft p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl"></div>
                        <div className="shrink-0 bg-kw-accent-yellow p-4 rounded-2xl text-kw-primary relative z-10 shadow-md transform rotate-3">
                            <ShieldCheck size={40} />
                        </div>
                        <div className="relative z-10">
                            <h4 className="font-heading font-bold text-kw-text text-2xl mb-3">{workshop.safetyTitle}</h4>
                            <p className="text-kw-muted text-lg leading-relaxed">{workshop.safetyText}</p>
                        </div>
                    </div>
                )}
              </section>
            );
          })}
        </div>

        <section className="mb-24 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-kw-primary mb-2">Częste pytania</h2>
            <p className="text-kw-muted">Wszystko, co musisz wiedzieć o naszych warsztatach.</p>
          </div>
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl border border-kw-border overflow-hidden shadow-sm">
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none hover:bg-kw-surface transition-colors"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaqIndex === index}
                >
                  <h3 className="font-heading font-bold text-kw-text text-base md:text-lg pr-4">{item.q}</h3>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${openFaqIndex === index ? 'bg-kw-primary text-white' : 'bg-kw-surface text-kw-muted'}`}>
                    {openFaqIndex === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === index ? 'max-h-64 py-5 border-t border-kw-border' : 'max-h-0'}`}>
                  <p className="text-kw-muted leading-relaxed text-sm md:text-base">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-kw-primary text-white rounded-[48px] p-10 md:p-20 text-center relative overflow-hidden shadow-xl mb-20">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-kw-accent-coral/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-white leading-tight">Zorganizuj niezapomniane warsztaty!</h2>
            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
              Napisz do nas, a podeślemy szczegółową propozycję warsztatów oraz cennik w wiadomości prywatnej.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/kontakt?topic=warsztaty" className="btn bg-white text-kw-primary hover:bg-kw-surface shadow-lg text-lg px-10 py-4 rounded-2xl">
                Zapytaj o termin
              </Link>
              <a href="tel:666515777" className="btn bg-kw-accent-turquoise text-kw-text hover:bg-kw-accent-turquoise/90 shadow-lg text-lg px-10 py-4 rounded-2xl group">
                <Phone size={20} className="mr-2 shrink-0" />
                Zadzwoń
              </a>
            </div>
          </div>
        </section>
      </div>

      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 text-white hover:text-kw-accent-yellow transition-colors" onClick={() => setLightboxImage(null)}>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <X size={32} />
            </div>
          </button>
          <img src={lightboxImage} alt="Powiększenie" className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl border-4 border-white" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
};

export default Workshops;