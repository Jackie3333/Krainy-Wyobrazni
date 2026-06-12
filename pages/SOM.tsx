import React from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { Heart, ShieldCheck, Users, Scale } from 'lucide-react';

const SOM: React.FC = () => {
  return (
    <>
      <SEO 
        title="Standardy Ochrony Małoletnich" 
        description="Zasady bezpieczeństwa i ochrony dzieci w Krainach Wyobraźni zgodnie z wymogami prawnymi (Ustawa Kamilka)." 
        keywords="standardy ochrony małoletnich, bezpieczeństwo dzieci, ustawa kamilka, Krainy Wyobraźni"
      />
      <PageHeader 
        title="Ochrona Małoletnich" 
        subtitle="Standardy Ochrony Małoletnich w firmie Krainy Wyobraźni."
      />

      <section className="container mx-auto px-4 pb-24 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-soft border border-kw-border space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-kw-accent-turquoise/10 rounded-3xl flex items-center justify-center text-kw-accent-turquoise mx-auto mb-6 shadow-sm border border-kw-accent-turquoise/20">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-kw-primary mb-4">Bezpieczeństwo dzieci to nasz priorytet</h2>
            <p className="text-kw-muted">
              Wprowadziliśmy Standardy Ochrony Małoletnich, aby zapewnić każdemu dziecku bezpieczne środowisko podczas naszych animacji i warsztatów. Dokument ten powstał w oparciu o obowiązujące przepisy prawa (tzw. Ustawa Kamilka).
            </p>
          </div>

          <div className="grid gap-6">
            <div className="bg-kw-surface p-6 rounded-3xl border border-kw-border hover:shadow-md transition-shadow">
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-xl mb-4">
                <Users className="text-kw-accent-blue" />
                1. Rekrutacja Personelu
              </h3>
              <p className="text-kw-text text-sm md:text-base leading-relaxed">
                Każdy pracownik i współpracownik Krain Wyobraźni przed dopuszczeniem do pracy z dziećmi przechodzi weryfikację w Rejestrze Sprawców Przestępstw na Tle Seksualnym oraz przedkłada zaświadczenie o niekaralności z Krajowego Rejestru Karnego.
              </p>
            </div>

            <div className="bg-kw-surface p-6 rounded-3xl border border-kw-border hover:shadow-md transition-shadow">
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-xl mb-4">
                <Heart className="text-kw-accent-coral" />
                2. Zasady Bezpiecznych Relacji
              </h3>
              <p className="text-kw-text text-sm md:text-base leading-relaxed">
                Nasi animatorzy są przeszkoleni z zakresu etycznego zachowania wobec dzieci. Obowiązuje zakaz stosowania jakiejkolwiek formy przemocy (fizycznej, słownej, psychicznej). Relacja animator-dziecko opiera się na szacunku, cierpliwości i wspieraniu kreatywności w atmosferze zaufania.
              </p>
            </div>

            <div className="bg-kw-surface p-6 rounded-3xl border border-kw-border hover:shadow-md transition-shadow">
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-xl mb-4">
                <Scale className="text-kw-accent-yellow" />
                3. Procedury Interwencji
              </h3>
              <p className="text-kw-text text-sm md:text-base leading-relaxed mb-4">
                W przypadku podejrzenia krzywdzenia dziecka, animatorzy mają obowiązek podjąć natychmiastowe działania zgodnie z ustalonymi procedurami:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm text-kw-muted">
                <li>Zapewnienie dziecku natychmiastowego bezpieczeństwa.</li>
                <li>Poinformowanie rodziców/opiekunów lub organizatora wydarzenia.</li>
                <li>W uzasadnionych przypadkach – zawiadomienie odpowiednich służb (Policja, Sąd Rodzinny).</li>
              </ul>
            </div>
          </div>

          <div className="bg-kw-primary text-white p-8 rounded-[32px] text-center">
            <p className="text-sm md:text-base mb-4 font-bold">Pełna treść dokumentu</p>
            <p className="text-xs md:text-sm opacity-80 leading-relaxed">
              Szczegółowa wersja Standardów Ochrony Małoletnich jest dostępna do wglądu dla rodziców i opiekunów prawnych u Administratora firmy (Wiktoria Dziewulska) podczas realizacji usług.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default SOM;