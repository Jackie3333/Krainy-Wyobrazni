import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.tsx';
import SEO from '../components/SEO.tsx';
import { occasionsData } from '../data/occasions.ts';
import { Check, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';

const Occasions: React.FC = () => {
  return (
    <>
      <SEO 
        title="Okazje - Wyjątkowe Chwile" 
        description="Personalizowane animacje na urodziny, wesela, komunie i chrzciny. Dowolne motywy: Harry Potter, Stitch i inne. Warsztaty na zamówienie. Warszawa i okolice." 
        keywords="animacje na komunię, animator na wesele mazowieckie, urodziny dla dzieci Warszawa, organizacja imprez dla dzieci, animacje dla dzieci Warszawa, animator dla dzieci Mińsk Mazowiecki"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Animacje okolicznościowe",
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
      <PageHeader 
        title="Okazje" 
        subtitle="Dopasowujemy się do Twojego święta. Każda uroczystość to dla nas nowa historia, którą piszemy wspólnie z dziećmi." 
      />

      <div className="container-custom section-spacing">
        <div className="max-w-3xl mx-auto text-center mb-16 px-4">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-kw-primary mb-4">Więcej niż animacje</h2>
            <p className="text-kw-muted text-base md:text-lg leading-relaxed">
                W Krainach Wyobraźni nie wierzymy w szablony. Każda okazja jest inna, dlatego nasze programy są w pełni elastyczne.
            </p>
        </div>

        <div className="flex flex-col gap-12 md:gap-32">
          {occasionsData.map((occasion, index) => {
            const isEven = index % 2 === 0;
            return (
              <section 
                key={occasion.id} 
                id={occasion.id}
                className="scroll-mt-32"
              >
                <div className={`bg-white rounded-[32px] md:rounded-[40px] border border-kw-border shadow-soft overflow-hidden flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} transform transition-all duration-500 hover:shadow-xl`}>
                  
                  <div className={`${occasion.color} p-8 md:p-16 text-white lg:w-2/5 flex flex-col justify-center items-center text-center relative overflow-hidden group shrink-0`}>
                     <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl transition-transform duration-700 group-hover:scale-125"></div>
                     <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 blur-2xl transition-transform duration-700 group-hover:scale-110"></div>
                     
                     <div className="w-20 h-20 md:w-24 md:h-24 rounded-[24px] md:rounded-[32px] bg-white/20 flex items-center justify-center mb-6 md:mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-xl backdrop-blur-sm border border-white/20 transform -rotate-3 group-hover:rotate-0">
                        <occasion.icon size={48} className="text-white md:w-[56px] md:h-[56px]" />
                     </div>
                     <h2 className="text-2xl md:text-5xl font-heading font-bold mb-4 md:mb-6 relative z-10 text-white tracking-tight">{occasion.title}</h2>
                     <p className="text-white/95 text-base md:text-lg font-medium relative z-10 leading-relaxed max-w-sm">
                        {occasion.lead}
                     </p>
                  </div>

                  <div className="p-6 md:p-14 lg:w-3/5 flex flex-col justify-center bg-gradient-to-br from-white to-kw-surface/30">
                    <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 mb-8 md:mb-10">
                      <div>
                        <h3 className="font-heading font-bold text-kw-primary text-lg md:text-xl mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                          <div className="w-8 h-8 md:w-10 md:h-10 bg-kw-accent-turquoise/10 rounded-2xl border border-kw-accent-turquoise/20 shadow-sm flex items-center justify-center shrink-0">
                            <Check size={18} className="text-kw-accent-turquoise md:w-5 md:h-5" strokeWidth={3} />
                          </div>
                          Nasze propozycje:
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
                          {occasion.whatWeDo.map((item, i) => (
                            <li key={i} className="text-sm md:text-base text-kw-muted flex items-start gap-3 group/item">
                              <div className="w-5 h-5 bg-kw-accent-turquoise/10 rounded-lg mt-0.5 shrink-0 flex items-center justify-center border border-kw-accent-turquoise/5 group-hover/item:bg-kw-accent-turquoise group-hover/item:text-white transition-colors">
                                 <div className="w-1.5 h-1.5 bg-kw-accent-turquoise rounded-sm group-hover/item:bg-white"></div>
                              </div>
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col">
                        <h3 className="font-heading font-bold text-kw-primary text-lg md:text-xl mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                          <div className="w-8 h-8 md:w-10 md:h-10 bg-kw-accent-coral/10 rounded-2xl border border-kw-accent-coral/20 shadow-sm flex items-center justify-center shrink-0">
                            <HelpCircle size={18} className="text-kw-accent-coral md:w-5 md:h-5" strokeWidth={3} />
                          </div>
                          O co zapytamy:
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
                          {occasion.whatWeNeed.map((item, i) => (
                            <li key={i} className="text-sm md:text-base text-kw-muted flex items-start gap-3 group/item">
                              <div className="w-5 h-5 bg-kw-accent-coral/10 rounded-lg mt-0.5 shrink-0 flex items-center justify-center border border-kw-accent-coral/5 group-hover/item:bg-kw-accent-coral transition-colors">
                                 <div className="w-1.5 h-1.5 bg-kw-accent-coral rounded-sm group-hover/item:bg-white"></div>
                              </div>
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Odznaka zewnętrzna (np. Wesele z klasą) */}
                        {occasion.externalBadge && (
                          <div className="flex-grow flex items-center justify-center pt-8 pb-4 lg:pb-0">
                            <a 
                              href={occasion.externalBadge.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 hover:shadow-lg transition-all group shrink-0 hover:-translate-y-1 shadow-sm"
                            >
                              <img 
                                src="https://www.weselezklasa.pl/favicon.ico" 
                                alt="Wesele z klasą" 
                                className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform"
                              />
                              <span className="text-[10px] md:text-xs font-bold text-kw-primary uppercase tracking-wider">{occasion.externalBadge.label}</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto pt-6 md:pt-8 border-t border-kw-border/60 flex flex-col sm:flex-row justify-between items-center gap-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-kw-surface rounded-2xl flex items-center justify-center text-kw-accent-yellow border border-kw-border shadow-inner">
                            <Sparkles size={20} className="md:w-[24px] md:h-[24px]" />
                        </div>
                        <div>
                            <p className="text-[9px] md:text-[10px] font-extrabold text-kw-muted uppercase tracking-tighter leading-none mb-1">Pełna personalizacja</p>
                            <p className="text-xs font-bold text-kw-primary">Szyte na miarę Twoich marzeń</p>
                        </div>
                      </div>
                      
                      <Link 
                        to={`/kontakt?topic=${occasion.id}`}
                        className="btn btn-primary group px-8 md:px-10 py-3.5 md:py-4 rounded-2xl w-full sm:w-auto text-center shadow-lg hover:shadow-kw-primary/20 flex items-center justify-center text-sm md:text-base"
                      >
                        Zarezerwuj termin
                        <div className="w-7 h-7 md:w-8 md:h-8 bg-white/20 rounded-lg flex items-center justify-center ml-3 shrink-0 group-hover:translate-x-1 transition-transform">
                          <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-20 md:mt-24 bg-kw-primary text-white p-8 md:p-16 rounded-[32px] md:rounded-[40px] text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-4xl font-heading font-bold mb-4 md:mb-6 !text-white">Masz własny pomysł na motyw imprezy?</h2>
                <p className="text-base md:text-xl mb-8 md:mb-10 opacity-90 leading-relaxed !text-white">
                    Uwielbiamy wyzwania! Przygotujemy scenariusz, gadżety i nagrody specjalnie pod Waszą wizję.
                </p>
                <Link to="/kontakt" className="btn bg-white text-kw-primary hover:bg-kw-surface px-8 md:px-12 py-4 md:py-5 rounded-3xl font-bold text-lg md:text-xl shadow-xl transition-all hover:-translate-y-1 active:scale-95">
                    Napisz do nas
                </Link>
            </div>
        </section>
      </div>
    </>
  );
};

export default Occasions;