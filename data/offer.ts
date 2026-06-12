

export interface Attraction {
  title: string;
  tags?: string[];
  description: string;
  link?: string;
}

export interface StaffingRules {
  limit: number;
  standard: string;
  largeGroup: string;
  extraOption: string;
}

export const standardAttractions: Attraction[] = [
  { title: "Zabawy ruchowe", tags: ["Aktywność"], description: "" },
  { title: "Chusta animacyjna", tags: ["Integracja"], description: "" },
  { title: "Warsztaty plastyczne", tags: ["Kreatywność"], description: "" },
  { title: "Skręcanie baloników", tags: ["Pamiątka"], description: "" },
  { title: "Tatuaże brokatowe", tags: ["Hit"], description: "" },
  { title: "Malowanie twarzy i ciała", tags: ["Atestowane farby"], description: "" },
  { title: "Artystyczne makijaże", tags: ["Dla starszych"], description: "" },
  { title: "Słomki konstrukcyjne", tags: ["Budowanie"], description: "" },
  { title: "Piasek kinetyczny", tags: ["Sensoryka"], description: "" },
  { title: "Zabawy z wodą", tags: ["Sezonowo", "Lato"], description: "" },
  { title: "Zabawy z muzyką", tags: ["Tańce"], description: "" },
  { title: "Przeciąganie liny", tags: ["Rywalizacja"], description: "" },
  { title: "Tor przeszkód", tags: ["Sprawność"], description: "" },
  { title: "Slime", tags: ["Glutki", "Hit"], description: "" },
  { title: "Eksperymenty", tags: ["Nauka"], description: "" },
  { title: "Bańki mydlane XXL", tags: ["Pokaz"], description: "" }
];

export const addOnAttractions: Attraction[] = [
  { 
    title: "Eksperymenty z suchym lodem", 
    description: "Fascynujący pokaz, w którym dzieci obserwują widowiskowe dymy i \"magiczne\" mikstury powstające w wyniku sublimacji dwutlenku węgla. Jest to bezpieczna lekcja nauki przez zabawę, która zawsze wywołuje efekt wow i gromadzi wszystkich małych odkrywców. Atrakcja najlepiej sprawdza się jako efektowny punkt kulminacyjny przyjęcia, angażując uczestników w odkrywanie tajemnic fizyki i chemii. Dopłata za tę atrakcję do wybranego pakietu wynosi 150 zł." 
  },
  { 
    title: "Kolorowe koktajle", 
    description: "Pyszne, kolorowe soki wzbogacone smakowymi syropami, podawane z zakręconymi słomkami (które mogą posiadać motywy z bajek lub inne, dopasowane do tematu imprezy) oraz dekoracyjnymi parasolkami. To niezwykle efektowna i smaczna atrakcja, która zachwyca wizualnie i stanowi idealne dopełnienie każdego radosnego przyjęcia. Cena dopłaty to 15 zł za każde dziecko." 
  },
  { 
    title: "Zamykanie w bańce", 
    description: "Każde dziecko ma niepowtarzalną okazję stanąć wewnątrz gigantycznej, mieniącej się bańki mydlanej. To niezwykle fotogeniczny moment, który sprawia radość zarówno najmłodszym, jak i nieco starszym gościom. Atrakcję wykonujemy wyłącznie wewnątrz pomieszczeń, gdzie dbamy o czystość i bezpieczeństwo, zabezpieczając podłogę specjalnymi wodoodpornymi matami. Koszt dodania tej atrakcji do animacji to 80 zł." 
  },
  { 
    title: "Warsztaty robienia mydełek glicerynowych", 
    description: "Podczas tych kreatywnych zajęć dzieci tworzą własne, pachnące i kolorowe mydełka w wybranych kształtach. Warsztaty rozwijają zmysł estetyczny i pozwalają każdemu uczestnikowi zabrać do domu praktyczną pamiątkę z imprezy. Rekomendujemy je przy animacjach trwających minimum 3 godziny, aby proces tężenia mydełek przebiegł spokojnie. Dodatkowy koszt warsztatów w ramach pakietu to 150 zł." 
  },
  { 
    title: "Disco z fluorescencyjnym confetti", 
    description: "Energetyczne zakończenie imprezy w blasku świateł przy wystrzałach kolorowego confetti, które wiruje w powietrzu. Dzieci uwielbiają taneczne szaleństwo w deszczu barwnych papierków, co tworzy niesamowitą atmosferę wspólnej zabawy. Atrakcja świetnie integruje grupę i zostawia niezapomniane wspomnienia. Dopłata za disco z confetti do pakietu wynosi 200 zł." 
  },
  { 
    title: "Kącik malucha z basenikiem z kulkami", 
    description: "Specjalnie wydzielona i bezpieczna strefa dla najmłodszych uczestników wydarzenia, wyposażona w mały basen z miękkimi kulkami. Pozwala maluszkom na swobodną, sensoryczną zabawę w ich własnym tempie, z dala od zgiełku starszych dzieci. Jest to idealne rozwiązanie na chrzciny, wesela czy rodzinne obiady. Koszt doposażenia animacji o kącik malucha to 100 zł." 
  },
  { 
    title: "Bubble show", 
    description: "Profesjonalny pokaz artystyczny z użyciem specjalistycznego płynu, podczas którego animator tworzy niesamowite konstrukcje z baniek. Widowisko obejmuje bańki dymne, płonące oraz gigantyczne tunele, angażując dzieci do aktywnego udziału. Pokaz trwa około 30 minut i stanowi spektakularną atrakcję na eventy plenerowe oraz duże urodziny. Dopłata za Bubble Show wynosi 300 zł." 
  },
  { 
    title: "Przebranie dla animatora", 
    description: "Chcesz, aby animator wcielił się w konkretną postać i jeszcze bardziej uatrakcyjnił zabawę? Oferujemy możliwość poprowadzenia animacji w tematycznym stroju. Dostępne od ręki przebrania to: wróżka, czarownica, pirat, biedronka oraz wampir – koszt dopłaty to 60 zł. Jeśli marzysz o innej postaci, której nie ma na liście, możemy przygotować specjalne przebranie na zamówienie – koszt takiej usługi wynosi 120 zł." 
  },
  { 
    title: "Dodatkowa animatorka", 
    description: "Zapewnienie opieki drugiej osoby pozwala na realizację bardziej złożonych atrakcji i zapewnia wyższy poziom bezpieczeństwa przy licznych grupach. Druga animatorka może prowadzić równolegle malowanie buziek, podczas gdy pierwsza zajmuje się zabawami ruchowymi. Jest to rozwiązanie niezbędne przy grupach powyżej 15 dzieci. Koszt dodatkowego wsparcia to 120 zł za każdą godzinę pracy." 
  },
  { 
    title: "Malowanie koszulek", 
    description: "Artystyczne warsztaty projektowania własnych t-shirtów przy użyciu specjalnych pisaków do tkanin. Dzieci mogą wyrazić swoją kreatywność i stworzyć unikalną część garderoby, która pozostanie pamiątką na długi czas. Warsztaty są bardzo angażujące dla starszych dzieci. Cena to dopłata w wysokości 20 zł za każde dziecko biorące udział w zabawie." 
  },
  { 
    title: "Malowanie toreb płóciennych", 
    description: "Ekologiczne warsztaty polegające na ozdabianiu bawełnianych toreb wielorazowego użytku trwałymi farbami i pisakami. Uczestnicy projektują wzory, które po wyschnięciu stają się estetycznym i praktycznym dodatkiem do codziennego użytku. To doskonała propozycja na spokojniejsze, twórcze momenty podczas przyjęcia. Koszt udziału jednego dziecka w tych warsztatach to 20 zł doliczane do ceny pakietu." 
  },
  {
    title: "Profesjonalne stanowisko do Facepaintingu",
    description: "Malowanie buziek jest dostępne w pakiecie standardowym (wykonywane przez animatorkę prowadzącą). Ta opcja to zamówienie dodatkowej animatorki, która zajmuje się wyłącznie artystycznym malowaniem twarzy przy profesjonalnym stanowisku przez cały czas trwania imprezy. Idealne rozwiązanie, gdy na animacji jest dużo dzieci (unikamy kolejek) lub zależy Ci na ciągłej dostępności usługi wizażu bez przerywania zabaw ruchowych.",
    link: "/facepainting"
  }
];

export const staffingRules: StaffingRules = {
  limit: 15,
  standard: "Do 15 dzieci zapewniamy opiekę jednej doświadczonej animatorki.",
  largeGroup: "Powyżej 15 dzieci zalecamy udział dwóch animatorek dla zachowania bezpieczeństwa i płynności zabaw.",
  extraOption: "Zawsze istnieje możliwość dobrania drugiej animatorki jako opcji dodatkowej, nawet przy mniejszej grupie."
};