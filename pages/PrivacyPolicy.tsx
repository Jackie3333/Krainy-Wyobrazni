import React from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <>
      <SEO 
        title="Polityka Prywatności" 
        description="Informacje o przetwarzaniu danych osobowych w Krainach Wyobraźni zgodnie z RODO. Dowiedz się, jak dbamy o Twoje dane." 
        keywords="polityka prywatności, RODO, dane osobowe, Krainy Wyobraźni"
      />
      <PageHeader 
        title="Polityka Prywatności" 
        subtitle="Twoje dane są u nas bezpieczne. Dowiedz się, jak o nie dbamy."
      />

      <section className="container mx-auto px-4 pb-20 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-soft border border-kw-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-kw-primary"></div>
          
          <div className="prose prose-purple max-w-none text-kw-text space-y-8">
            <section>
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-2xl mb-4">
                <ShieldCheck className="text-kw-accent-turquoise" />
                1. Administrator Danych Osobowych
              </h3>
              <p className="leading-relaxed">
                Administratorem Twoich danych osobowych jest firma <strong>Krainy Wyobraźni – Wiktoria Dziewulska</strong> z siedzibą w Warszawie, NIP: 5253044243, REGON: 541569155. W sprawach związanych z ochroną danych możesz skontaktować się z nami pod adresem e-mail: <a href="mailto:krainywyobrazni@gmail.com" className="text-kw-primary font-bold underline">krainywyobrazni@gmail.com</a>.
              </p>
            </section>

            <section>
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-2xl mb-4">
                <Lock className="text-kw-accent-coral" />
                2. Cele i podstawy przetwarzania
              </h3>
              <p className="mb-4">Przetwarzamy Twoje dane w celu:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Udzielenia odpowiedzi na zapytanie</strong> przesłane przez formularz kontaktowy (podstawa: art. 6 ust. 1 lit. f RODO – nasz prawnie uzasadniony interes).</li>
                <li><strong>Przygotowania oferty i realizacji usługi</strong> animacyjnej (podstawa: art. 6 ust. 1 lit. b RODO – działania niezbędne do zawarcia i wykonania umowy).</li>
                <li><strong>Rozliczeń finansowych</strong> i wypełnienia obowiązków podatkowych (podstawa: art. 6 ust. 1 lit. c RODO).</li>
                <li><strong>Dochodzenia roszczeń</strong> lub obrony przed nimi (podstawa: art. 6 ust. 1 lit. f RODO).</li>
              </ul>
            </section>

            <section>
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-2xl mb-4">
                <Eye className="text-kw-accent-blue" />
                3. Okres przechowywania danych
              </h3>
              <p className="leading-relaxed">
                Twoje dane będziemy przechowywać przez okres niezbędny do realizacji celu, dla którego zostały zebrane:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Dane z formularza kontaktowego: do czasu zakończenia komunikacji lub wniesienia sprzeciwu.</li>
                <li>Dane związane z umową: przez okres jej trwania oraz czas przedawnienia roszczeń (zwykle 3-6 lat).</li>
                <li>Dane księgowe: przez 5 lat od końca roku budżetowego (wymóg prawny).</li>
              </ul>
            </section>

            <section>
              <h3 className="flex items-center gap-3 text-kw-primary font-heading font-bold text-2xl mb-4">
                <FileText className="text-kw-accent-yellow" />
                4. Twoje prawa
              </h3>
              <p className="mb-4">W związku z RODO przysługuje Ci prawo do:</p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Dostępu do swoich danych",
                  "Sprostowania (poprawienia) danych",
                  "Usunięcia danych („prawo do bycia zapomnianym”)",
                  "Ograniczenia przetwarzania",
                  "Przenoszenia danych",
                  "Sprzeciwu wobec przetwarzania"
                ].map((prawo, i) => (
                  <div key={i} className="bg-kw-surface p-3 rounded-xl border border-kw-border text-sm font-bold flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-kw-primary"></div>
                    {prawo}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm italic">
                Masz również prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (PUODO), jeśli uznasz, że przetwarzamy Twoje dane niezgodnie z prawem.
              </p>
            </section>

            <section className="bg-kw-surface p-6 rounded-3xl border border-kw-border">
              <h3 className="text-kw-primary font-heading font-bold text-xl mb-3">5. Pliki Cookies</h3>
              <p className="text-sm leading-relaxed">
                Nasza strona korzysta z plików cookies (tzw. ciasteczka) w celach statystycznych i funkcjonalnych. Pozwalają one nam zrozumieć, jak korzystasz ze strony i ułatwiają nawigację. Możesz zarządzać plikami cookies w ustawieniach swojej przeglądarki. Wyłączenie ich może jednak wpłynąć na poprawne działanie niektórych funkcji serwisu.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;