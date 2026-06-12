import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { 
  Building2, School, Utensils, Ghost, FileCheck, 
  Users, Palette, CheckCircle, ArrowRight, 
  Snowflake, MapPin, Sparkles, HeartHandshake, Briefcase,
  Sun
} from 'lucide-react';

const Cooperation: React.FC = () => {
  return (
    <>
      <SEO 
        title="Współpraca dla instytucji i firm" 
        description="Profesjonalne animacje dla przedszkoli, firm, hoteli i gmin. Bale Mikołajkowe, Halloween, Dzień Dziecka. Wystawiamy faktury. Warszawa i okolice." 
        keywords="animacje dla firm Warszawa, animator do przedszkola, organizacja imprez dla dzieci, pikniki firmowe dla dzieci, Dzień Dziecka animacje, Mikołajki dla dzieci, animator na eventy"
      />
      
      <PageHeader 
        title="Współpraca" 
        subtitle="Zaufany partner w świecie dziecięcej radości. Tworzymy wyjątkowe wydarzenia dla Twojej instytucji lub firmy." 
      />

      <div className="container-custom">
        
        {/* 1. SEKCJA: DLACZEGO WARTO */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-2 bg-kw-surface border border-kw-border rounded-full text-kw-primary font-bold text-sm mb-6">
                Oferta dla partnerów
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-kw-primary mb-6 leading-tight">
                Twoje wydarzenie w <br/><span className="text-kw-accent-coral">profesjonalnych</span> rękach
              </h2>
              <p className="text-kw-text text-lg mb-6 leading-relaxed">
                Współpracujemy z placówkami edukacyjnymi, firmami oraz sektorem hotelarskim, dostarczając animacje na najwyższym poziomie estetycznym i organizacyjnym.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: FileCheck, text: "Wystawiamy faktury", color: "bg-green-100 text-green-600" },
                  { icon: Palette, text: "Estetyczne, schludne stroje", color: "bg-blue-100 text-blue-600" },
                  { icon: Briefcase, text: "Jasne zasady współpracy", color: "bg-purple-100 text-purple-600" },
                  { icon: Sparkles, text: "Atestowane materiały", color: "bg-yellow-100 text-yellow-600" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-kw-border shadow-sm hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <item.icon size={20} />
                    </div>
                    <span className="font-bold text-kw-text text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative">
               <div className="absolute -inset-4 bg-kw-accent-turquoise/10 rounded-[40px] -rotate-2 blur-xl"></div>
               <div className="relative rounded-[32px] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://i.imgur.com/nbhKAwx.jpeg" 
                    alt="Profesjonalne animacje dla instytucji" 
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-kw-border shadow-lg">
                    <p className="text-kw-primary font-bold flex items-center gap-2">
                       <MapPin size={18} className="text-kw-accent-coral" />
                       Warszawa i okolice do 100 km
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* 2. KATEGORIE WSPÓŁPRACY */}
        <section className="mb-24">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-kw-primary mb-4">Obszary współpracy</h2>
                <p className="text-kw-muted max-w-2xl mx-auto">Dostarczamy gotowe scenariusze lub tworzymy programy pod indywidualne potrzeby.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* 1. Przedszkola i Szkoły */}
                <div className="bg-white p-8 rounded-[32px] border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 text-kw-accent-coral flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <School size={36} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-kw-text mb-6">Przedszkola i Szkoły</h3>
                    <ul className="space-y-4 mb-4">
                        {['Dzień dziecka', 'Bale karnawałowe', 'Warsztaty tematyczne', 'Festyny rodzinne'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-kw-muted text-sm font-bold">
                                <div className="w-6 h-6 bg-kw-accent-coral/10 rounded-lg flex items-center justify-center text-kw-accent-coral shrink-0 border border-kw-accent-coral/20">
                                   <CheckCircle size={14} />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 2. Firmy i Biura */}
                <div className="bg-white p-8 rounded-[32px] border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 text-kw-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Building2 size={36} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-kw-text mb-6">Firmy i Korporacje</h3>
                    <ul className="space-y-4 mb-4">
                        {['Pikniki firmowe', 'Dni Rodziny', 'Otwarcie biura', 'Eventy PR'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-kw-muted text-sm font-bold">
                                <div className="w-6 h-6 bg-kw-primary/10 rounded-lg flex items-center justify-center text-kw-primary shrink-0 border border-kw-primary/20">
                                   <CheckCircle size={14} />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 3. HoReCa */}
                <div className="bg-white p-8 rounded-[32px] border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 text-kw-accent-turquoise flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Utensils size={36} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-kw-text mb-6">Hotele i Restauracje</h3>
                    <ul className="space-y-4 mb-4">
                        {['Kąciki zabaw', 'Animacje hotelowe', 'Niedzielne obiady', 'Wesela'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-kw-muted text-sm font-bold">
                                <div className="w-6 h-6 bg-kw-accent-turquoise/10 rounded-lg flex items-center justify-center text-kw-accent-turquoise shrink-0 border border-kw-accent-turquoise/20">
                                   <CheckCircle size={14} />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 4. Gminy i Instytucje */}
                <div className="bg-white p-8 rounded-[32px] border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-orange-600">
                        <MapPin size={36} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-kw-text mb-6">Gminy i Miasta</h3>
                    <ul className="space-y-4 mb-4">
                        {['Dożynki', 'Dni Miast', 'Festyny osiedlowe', 'Wydarzenia sportowe'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-kw-muted text-sm font-bold">
                                <div className="w-6 h-6 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 shrink-0 border border-orange-100">
                                   <CheckCircle size={14} />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 5. Deweloperzy i Galerie */}
                <div className="bg-white p-8 rounded-[32px] border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 text-kw-accent-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Sparkles size={36} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-kw-text mb-6">Nieruchomości i Retail</h3>
                    <ul className="space-y-4 mb-4">
                        {['Pikniki deweloperskie', 'Dni otwarte', 'Akcje w galeriach'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-kw-muted text-sm font-bold">
                                <div className="w-6 h-6 bg-kw-accent-blue/10 rounded-lg flex items-center justify-center text-kw-accent-blue shrink-0 border border-kw-accent-blue/20">
                                   <CheckCircle size={14} />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 6. Partnerzy Eventowi */}
                <div className="bg-white p-8 rounded-[32px] border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-pink-600">
                        <HeartHandshake size={36} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-kw-text mb-6">Agencje Eventowe</h3>
                    <ul className="space-y-4 mb-4">
                        {['Podwykonawstwo', 'Wsparcie animatorów', 'Gotowe strefy warsztatowe'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-kw-muted text-sm font-bold">
                                <div className="w-6 h-6 bg-pink-50 rounded-lg flex items-center justify-center text-pink-500 shrink-0 border border-pink-100">
                                   <CheckCircle size={14} />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

        {/* 3. EVENTY SEZONOWE */}
        <section className="mb-24 py-16 px-4 bg-kw-surface rounded-[40px] border border-kw-border">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-kw-primary mb-4">Najgorętsze terminy w roku</h2>
                    <p className="text-kw-muted max-w-2xl mx-auto text-lg">Zaplanuj swoje wydarzenie z wyprzedzeniem – to daty, które znikają najszybciej!</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                     {/* Halloween */}
                     <div className="bg-white p-8 rounded-3xl shadow-soft border-t-8 border-orange-500 hover:-translate-y-2 transition-all group">
                         <div className="flex items-center gap-4 mb-6">
                             <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shadow-sm transition-transform group-hover:rotate-6">
                                <Ghost size={28} />
                             </div>
                             <h4 className="font-heading font-bold text-2xl text-kw-primary">Halloween</h4>
                         </div>
                         <p className="text-kw-text mb-6 leading-relaxed text-sm md:text-base">Strasznie fajne zabawy! Malowanie potwornych buziek, dymiące kociołki, pajęcze tory przeszkód i warsztaty "potwornych glutków" (slime).</p>
                         <div className="text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 inline-block px-3 py-1.5 rounded-xl border border-orange-100">Październik / Listopad</div>
                     </div>

                     {/* Mikołajki */}
                     <div className="bg-white p-8 rounded-3xl shadow-soft border-t-8 border-kw-accent-coral hover:-translate-y-2 transition-all group">
                         <div className="flex items-center gap-4 mb-6">
                             <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-kw-accent-coral shadow-sm transition-transform group-hover:-rotate-6">
                                <Snowflake size={28} />
                             </div>
                             <h4 className="font-heading font-bold text-2xl text-kw-primary">Mikołajki</h4>
                         </div>
                         <p className="text-kw-text mb-6 leading-relaxed text-sm md:text-base">Magiczne bale mikołajkowe. Poczta do św. Mikołaja, świąteczne warsztaty bombek, zimowe tańce z Elfami i asysta przy wręczaniu prezentów.</p>
                         <div className="text-[10px] font-bold uppercase tracking-widest text-kw-accent-coral bg-red-50 inline-block px-3 py-1.5 rounded-xl border border-red-100">Grudzień</div>
                     </div>

                     {/* Dzień Dziecka */}
                     <div className="bg-white p-8 rounded-3xl shadow-soft border-t-8 border-kw-accent-turquoise hover:-translate-y-2 transition-all group">
                         <div className="flex items-center gap-4 mb-6">
                             <div className="w-12 h-12 bg-kw-accent-turquoise/10 rounded-2xl flex items-center justify-center text-kw-accent-turquoise shadow-sm transition-transform group-hover:rotate-12 border border-kw-accent-turquoise/20">
                                <Sun size={28} />
                             </div>
                             <h4 className="font-heading font-bold text-2xl text-kw-primary">Dzień Dziecka</h4>
                         </div>
                         <p className="text-kw-text mb-6 leading-relaxed text-sm md:text-base">Wielkie święto wszystkich dzieci! Pikniki plenerowe, wielkie bańki XXL, konkurencje sportowe, żywe maskotki i morze uśmiechu.</p>
                         <div className="text-[10px] font-bold uppercase tracking-widest text-kw-accent-turquoise bg-kw-accent-turquoise/5 inline-block px-3 py-1.5 rounded-xl border border-kw-accent-turquoise/20">Maj / Czerwiec</div>
                     </div>
                </div>
            </div>
        </section>

        {/* 4. KONTAKT DLA PARTNERÓW */}
        <section className="max-w-4xl mx-auto text-center mb-24">
            <div className="bg-white border-2 border-kw-border p-10 md:p-16 rounded-[40px] shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-kw-accent-blue via-kw-accent-yellow to-kw-accent-coral"></div>
                <div className="w-20 h-20 bg-kw-surface rounded-[24px] flex items-center justify-center mx-auto mb-6 text-kw-primary border border-kw-border group-hover:scale-110 transition-transform shadow-md">
                    <Users size={40} />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-kw-text mb-4">Współpracujmy!</h2>
                <p className="mb-10 max-w-xl mx-auto text-kw-muted text-lg">
                    Chętnie przygotujemy dedykowaną ofertę i cennik dla Twojej firmy lub instytucji. Wystawiamy faktury.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/kontakt?topic=eventy" className="btn btn-primary shadow-lg text-lg px-8">
                        Zapytaj o ofertę
                        <ArrowRight size={20} className="ml-2" />
                    </Link>
                    <a 
                      href="mailto:krainywyobrazni@gmail.com" 
                      className="btn bg-kw-surface border-2 border-kw-primary text-kw-primary hover:bg-kw-primary hover:text-white transition-all text-lg px-8"
                    >
                        Wyślij wiadomość
                    </a>
                </div>
            </div>
        </section>

      </div>
    </>
  );
};

export default Cooperation;