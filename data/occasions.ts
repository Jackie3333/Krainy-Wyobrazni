import { Cake, Heart, Baby, BookOpen, Building2 } from 'lucide-react';
import React from 'react';

export interface Occasion {
  id: string;
  title: string;
  lead: string;
  icon: React.ElementType;
  whatWeDo: string[];
  whatWeNeed: string[];
  color: string;
  externalBadge?: {
    url: string;
    label: string;
  };
}

export const occasionsData: Occasion[] = [
  {
    id: 'urodziny',
    title: 'Urodziny',
    lead: 'Sprawiamy, że Solenizant czuje się najważniejszą osobą na świecie. Nie mamy sztywnego programu – atrakcje wybierasz dowolnie z pakietu standardowego. W zależności od wieku solenizanta polecamy inne, dopasowane zestawy atrakcji.',
    icon: Cake,
    color: 'bg-kw-accent-coral',
    whatWeDo: [
      'Animacje w dowolnym motywie przewodnim (np. magiczna impreza Harrego Pottera, przygody ze Stichem i wiele innych)',
      'Spersonalizowane warsztaty plastyczne: breloczki, magnesy czy łapacze snów robione na zamówienie przed każdą imprezą',
      'Konkursy z nagrodami: quizy tematyczne z upominkami dla każdego dziecka (np. w temacie Stitch, Minecraft)',
      'Tatuaże brokatowe i malowanie buziek w dowolnym motywie, jaki tylko solenizant wymyśli (przy wcześniejszym zgłoszeniu)',
      'Dowolny wybór atrakcji z pakietu standardowego dopasowany do energii i wieku grupy'
    ],
    whatWeNeed: [
      'Wiek Solenizanta (pomożemy dobrać najlepsze atrakcje pod wiek)',
      'Wybrany motyw przewodni (daj nam znać wcześniej, abyśmy mogli przygotować spersonalizowane materiały)',
      'Liczba dzieci i dostępna przestrzeń',
      'Informacja o preferencjach dotyczących warsztatów robionych na zamówienie'
    ]
  },
  {
    id: 'wesela',
    title: 'Wesela',
    lead: 'Gdy dorośli świętują, my dbamy o uśmiech najmłodszych. Na weselach, gdzie dzieci są w różnym wieku, polecamy atrakcje angażujące całą grupę.',
    icon: Heart,
    color: 'bg-kw-accent-blue',
    externalBadge: {
      url: 'https://www.weselezklasa.pl/ogloszenia-weselne/wiktoria-dziewulska,58207/',
      label: 'Polecają nas na Wesele z klasą'
    },
    whatWeDo: [
      'Atrakcje hitowe: widowiskowe eksperymenty oraz wielkie bańki XXL',
      'Zabawy ruchowe integrujące dzieci w różnym wieku i zabawy plastyczne',
      'Im dłuższa animacja, tym więcej atrakcji z naszej oferty pojawia się w programie',
      'Dla najmłodszych: bezpieczny Kącik Malucha (rekomendowany, gdy na weselu są maluszki)',
      'Profesjonalna opieka pozwalająca rodzicom na swobodną zabawę'
    ],
    whatWeNeed: [
      'Przybliżona liczba dzieci i ich przekrój wiekowy',
      'Planowany czas trwania animacji',
      'Czy mają Państwo jakieś konkretne życzenia/wizję wesela, do której mamy dostosować animacje?',
      'Miejsce na rozstawienie strefy zabaw (sala lub ogród)'
    ]
  },
  {
    id: 'chrzciny',
    title: 'Chrzciny',
    lead: 'Kameralne przyjęcie rodzinne to czas na spokojniejszą, ale równie radosną zabawę. Skupiamy się na atrakcjach idealnych dla najmłodszych gości.',
    icon: Baby,
    color: 'bg-kw-accent-turquoise',
    whatWeDo: [
      'Rekomendowany Kącik Malucha – bezpieczna przystań dla najmłodszych gości',
      'Eksperymenty naukowe i widowiskowe pokazy baniek XXL',
      'Zabawy plastyczne i sensoryczne dostosowane do maluchów',
      'Skręcanie kolorowych baloników i malowanie buziek',
      'Zabawy ruchowe dopasowane do przestrzeni restauracyjnej'
    ],
    whatWeNeed: [
      'Liczba dzieci (ze szczególnym uwzględnieniem tych poniżej 3 roku życia)',
      'Miejsce na Kącik Malucha i strefę zabaw',
      'Godziny, w których mamy zająć się dziećmi',
      'Lokalizacja uroczystości'
    ]
  },
  {
    id: 'komunie',
    title: 'Komunie',
    lead: 'Uroczystość komunijna wymaga specjalnego podejścia. Polecamy wszelkie niebrudzące zabawy, które pozwalają dzieciom szaleć bez obaw o stroje.',
    icon: BookOpen,
    color: 'bg-kw-accent-yellow',
    whatWeDo: [
      'Wszelkie niebrudzące zabawy ruchowe i gry integracyjne',
      'Warsztaty plastyczne w temacie imprezy (np. aniołki) lub dowolny inny wybrany motyw',
      'Możliwość wyboru dowolnych atrakcji z pakietu standardowego oraz atrakcji dodatkowych',
      'Bańki XXL i bezpieczne eksperymenty',
      'Indywidualne podejście łączące zabawę z uroczystym charakterem dnia'
    ],
    whatWeNeed: [
      'Data uroczystości (rezerwuj z dużym wyprzedzeniem!)',
      'Liczba dzieci i specyfika miejsca (ogród/sala restauracyjna)',
      'Wybór motywu warsztatów plastycznych (np. aniołki)'
    ]
  },
  {
    id: 'eventy',
    title: 'Eventy firmowe',
    lead: 'Obsługujemy pikniki, mikołajki i dni otwarte. Stawiamy na dużą przepustowość atrakcji, profesjonalny wizerunek animatorów i bezpieczeństwo przy dużej liczbie uczestników.',
    icon: Building2,
    color: 'bg-kw-primary',
    whatWeDo: [
      'Rotacyjne stanowiska warsztatowe i plastyczne o dużej przepustowości',
      'Wielkie bańki XXL i widowiskowe pokazy eksperymentów',
      'Profesjonalne stanowiska animacyjne - malowanie buziek, tatuaże brokatowe, skręcanie baloników',
      'Sezonowe programy tematyczne (Halloween, Mikołajki, Dzień Dziecka)',
      'Kompleksowa koordynacja strefy dziecięcej'
    ],
    whatWeNeed: [
      'Szacowana liczba dzieci i czas trwania eventu',
      'Lokalizacja i specyfika terenu (prąd, woda, podłoże)',
      'Wymagania dotyczące tematyki lub specjalnych strojów animatorów',
      'Dane do faktury'
    ]
  }
];