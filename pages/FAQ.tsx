import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: "Z jakim wyprzedzeniem należy rezerwować termin?",
    answer: "Nie ma zbyt wczesnego ani zbyt późnego momentu na kontakt – zawsze chętnie odpowiemy na Wasze pytania i dostosujemy ofertę do Waszych potrzeb."
  },
  {
    question: "Jaki zakres godzin obejmuje usługa?",
    answer: "Standardowo nasze animacje trwają od 2 do 6 godzin, ale jesteśmy elastyczni. W zależności od potrzeb (np. całodniowe wesele, poprawiny), czas ten może się wydłużyć."
  },
  {
    question: "Na jakim sprzęcie i materiałach pracujecie?",
    answer: "Pracujemy na sprzęcie najwyższej jakości. Materiały do zabaw ruchowych posiadamy z renomowanej firmy Akson (tunele, chusty). Do malowania buziek używamy farb wysokiej jakości z atestami: Grimmaster, FX Diamond oraz Superstar. Są one hipoalergiczne i łatwo zmywalne."
  },
  {
    question: "Czy można spersonalizować usługę na życzenie?",
    answer: "Oczywiście! Nasza oferta jest w pełni elastyczna. Każde wydarzenie jest wyjątkowe, dlatego z przyjemnością spersonalizujemy usługi (temat przewodni, muzyka, zabawy), aby idealnie pasowały do charakteru Waszej imprezy i wieku dzieci."
  },
  {
    question: "Nie mam konkretnej wizji imprezy, czy pomożecie?",
    answer: "Jak najbardziej! Przedstawimy szczegółowo wszystkie dostępne atrakcje i wyjaśnimy, jak wpłyną na atmosferę. Na podstawie naszego doświadczenia zaproponujemy kilka opcji, które najlepiej sprawdzą się przy danej liczbie i wieku dzieci. Podpowiemy, co jest 'hitem' i co najbardziej angażuje maluchy."
  },
  {
    question: "Jaki jest dojazd do klienta?",
    answer: "Działamy w Warszawie i okolicach do 100 km. Dojazd w promieniu 20 km od naszej bazy wliczony jest w cenę pakietów. Powyżej tego limitu koszt dojazdu doliczany jest indywidualnie na podstawie liczby kilometrów."
  },
  {
    question: "Dla dzieci w jakim wieku są animacje?",
    answer: "Prowadzimy animacje dla dzieci W KAŻDYM WIEKU. Dobieramy odpowiedni poziom trudności zabaw i atrakcje tak, aby nikt się nie nudził – niezależnie od tego, czy są to maluszki, czy starsze dzieci."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <SEO 
        title="FAQ" 
        description="Najczęściej zadawane pytania dotyczące animacji dla dzieci w Krainach Wyobraźni." 
        keywords="animacje dla dzieci FAQ, pytania o animatora, jak wynająć animatora, animator Warszawa cennik, dojazd animatora"
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqData.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.answer
            }
          }))
        }}
      />
      <PageHeader 
        title="FAQ" 
        subtitle="Tutaj znajdziesz odpowiedzi na najczęściej zadawane pytania dotyczące naszych usług." 
      />

      <section className="container mx-auto px-4 pb-20 max-w-3xl">
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="bg-kw-surface rounded-btn border border-kw-border overflow-hidden shadow-sm">
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none hover:bg-white/50 transition-colors"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <h3 className="font-heading font-bold text-kw-primary text-lg pr-4">{item.question}</h3>
                {openIndex === index ? <ChevronUp className="text-kw-muted flex-shrink-0" /> : <ChevronDown className="text-kw-muted flex-shrink-0" />}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 py-5 border-t border-kw-border' : 'max-h-0'}`}
              >
                <p className="text-kw-text leading-relaxed">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default FAQ;