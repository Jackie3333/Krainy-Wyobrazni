import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.tsx';
import SEO from '../components/SEO.tsx';
import { Palette, Star, CheckCircle, Clock, Phone, Sparkles, User, Users, Brush, LampFloor, Armchair } from 'lucide-react';

const galleryImages = [
  'https://i.imgur.com/eCfig8P.jpeg',
  'https://i.imgur.com/JYear9r.jpeg',
  'https://i.imgur.com/gKYjfEd.jpeg',
  'https://i.imgur.com/P4RUGRv.jpeg',
  'https://i.imgur.com/8ZI7sYf.jpeg',
];

const FacePainting: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <SEO 
        title="Profesjonalny Facepainting" 
        description="Wynajem profesjonalnej facepaintorki na eventy. Malowanie twarzy i ciała dla dzieci i dorosłych. Profesjonalne stanowisko wizażowe." 
        keywords="malowanie twarzy Warszawa, facepainting Warszawa, malowanie buziek dla dzieci, atrakcje na eventy, stanowisko wizażowe, bodypainting Warszawa, facepaintorka na urodziny"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Facepainting i Bodypainting",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Krainy Wyobraźni - Animacje dla dzieci"
          },
          "areaServed": {
            "@type": "State",
            "name": "Mazowieckie"
          },
          "offers": {
            "@type": "Offer",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": "150",
              "priceCurrency": "PLN",
              "unitCode": "HUR"
            }
          }
        }}
      />
      <PageHeader 
        title="Profesjonalny Facepainting" 
        subtitle="Artystyczne malowanie twarzy i ciała na najwyższym poziomie estetycznym." 
      />

      <div className="container-custom section-spacing">
        
        {/* Hero Section z Karuzelą */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 lg:order-1">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-kw-surface border border-kw-border rounded-full text-kw-primary font-bold text-sm mb-6 shadow-sm">
                <Sparkles size={16} className="text-kw-accent-coral" />
                Oferta Premium
             </div>
             <h2 className="text-3xl md:text-5xl font-heading font-bold text-kw-primary mb-6 leading-tight">
               Zamień swój event w <span className="text-kw-accent-turquoise relative inline-block">
                 dzieło sztuki
                 <svg className="absolute bottom-0 left-0 w-full h-2 text-kw-accent-yellow/40 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" /></svg>
               </span>
             </h2>
             
             <div className="bg-white/60 p-6 rounded-3xl border border-kw-border/50 mb-8 backdrop-blur-sm">
               <p className="text-lg md:text-xl text-kw-text leading-relaxed font-medium">
                 Oferujemy usługę profesjonalnego facepaintingu, która wykracza poza standardowe "malowanie buziek". To artystyczna atrakcja zarówno dla dzieci, jak i dorosłych, realizowana przy użyciu <strong>profesjonalnego stanowiska wizażowego</strong>.
               </p>
             </div>

             <div className="space-y-4 mb-10">
               {[
                 { text: 'Profesjonalnie oświetlona walizka charakteryzatorska', icon: <LampFloor size={20} /> },
                 { text: 'Wysokie krzesło reżyserskie do wizażu', icon: <Armchair size={20} /> },
                 { text: 'Atestowane, hipoalergiczne farby (Superstar, Global, Fusion)', icon: <Palette size={20} /> },
                 { text: 'Higiena i estetyka pracy na najwyższym poziomie', icon: <CheckCircle size={20} /> }
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-kw-border hover:border-kw-primary/30 transition-colors group">
                   <div className="w-10 h-10 rounded-xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise shrink-0 group-hover:scale-110 transition-transform">
                     {item.icon}
                   </div>
                   <span className="text-kw-text font-bold text-sm md:text-base leading-snug">{item.text}</span>
                 </div>
               ))}
             </div>

             <Link to="/kontakt?topic=facepainting" className="btn btn-primary shadow-lg hover:shadow-xl group text-lg px-8 py-4">
               Zapytaj o dostępność
               <Brush size={20} className="ml-2 group-hover:rotate-12 transition-transform" />
             </Link>
          </div>

          <div className="order-1 lg:order-2 relative h-[400px] md:h-[600px] w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white group">
            {galleryImages.map((img, index) => (
              <img 
                key={index}
                src={img} 
                alt="Facepainting realizacja" 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-kw-primary/80 via-transparent to-transparent flex flex-col justify-end p-8">
               <div className="text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                 <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest mb-2 border border-white/10">Nasze realizacje</div>
                 <p className="text-2xl font-heading font-bold">Body & Face Art</p>
               </div>
            </div>
          </div>
        </section>

        {/* Szczegóły Oferty */}
        <section className="mb-20">
          <div className="bg-kw-surface rounded-[40px] p-8 md:p-16 border border-kw-border shadow-soft">
            <div className="text-center mb-12">
               <h2 className="text-3xl font-heading font-bold text-kw-primary mb-4">Dla kogo jest ta oferta?</h2>
               <p className="text-kw-muted max-w-2xl mx-auto text-lg">Malowanie twarzy to nie tylko atrakcja dla najmłodszych. Nasze stanowisko przyciąga gości w każdym wieku.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white p-8 md:p-10 rounded-[32px] border border-kw-border shadow-sm hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-kw-accent-coral/10 rounded-2xl flex items-center justify-center text-kw-accent-coral">
                        <User size={36} />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-kw-primary">Dla Dzieci</h3>
                  </div>
                  <p className="text-kw-text text-base md:text-lg leading-relaxed">
                    Przemieniamy maluchy w ulubione postacie z bajek, superbohaterów czy zwierzątka. Używamy brokatów, cyrkonii i farb neonowych. Dzieci siadają na profesjonalnym, wysokim krześle i czują się jak prawdziwe gwiazdy.
                  </p>
               </div>

               <div className="bg-white p-8 md:p-10 rounded-[32px] border border-kw-border shadow-sm hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-kw-primary/10 rounded-2xl flex items-center justify-center text-kw-primary">
                        <Users size={36} />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-kw-primary">Dla Dorosłych</h3>
                  </div>
                  <p className="text-kw-text text-base md:text-lg leading-relaxed">
                    Festiwalowe wzory, eleganckie zdobienia oka (eye design), motywy roślinne, UV party czy bodypainting. Idealne na imprezy firmowe, wieczory panieńskie, festiwale czy tematyczne urodziny (np. Halloween, Lata 80.).
                  </p>
               </div>
            </div>
          </div>
        </section>

        {/* Cennik */}
        <section className="max-w-4xl mx-auto mb-20 text-center">
           <div className="relative overflow-hidden rounded-[40px] bg-kw-primary p-2 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] shadow-2xl">
             <div className="bg-white rounded-[32px] p-8 md:p-14 relative z-10">
                <div className="w-20 h-20 bg-kw-accent-yellow rounded-3xl flex items-center justify-center text-kw-primary mx-auto mb-8 shadow-lg border-4 border-white transform rotate-3">
                   <Clock size={40} />
                </div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-kw-primary mb-4">Cennik wynajmu</h2>
                <p className="text-kw-muted text-lg mb-10 max-w-lg mx-auto">
                  Cena obejmuje pracę artystki, profesjonalne stanowisko (krzesło + oświetlona walizka) oraz zużycie materiałów.
                </p>
                
                <div className="inline-block bg-kw-surface border-2 border-kw-primary/10 px-10 py-8 rounded-[32px] mb-10 shadow-inner">
                   <span className="block text-5xl md:text-6xl font-heading font-extrabold text-kw-primary mb-2 tracking-tight">
                     150 - 250 zł <span className="text-2xl md:text-3xl text-kw-muted font-bold">/ h</span>
                   </span>
                   <span className="text-xs md:text-sm font-bold text-kw-muted uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-kw-border">W zależności od długości eventu</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <Link to="/kontakt?topic=facepainting" className="btn btn-primary shadow-lg hover:shadow-kw-primary/30 text-lg px-10 py-4 rounded-2xl">
                     Zamów wycenę
                   </Link>
                   <a href="tel:666515777" className="btn bg-kw-accent-turquoise text-kw-text hover:bg-kw-accent-turquoise/90 shadow-lg text-lg px-10 py-4 rounded-2xl border-none">
                     <Phone size={20} className="mr-2" />
                     666 515 777
                   </a>
                </div>
             </div>
           </div>
        </section>

      </div>
    </>
  );
};

export default FacePainting;