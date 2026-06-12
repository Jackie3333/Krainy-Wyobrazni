export interface WorkshopCategory {
  id: string;
  title: string;
  description: string;
  image: string; // Used for detailed poster (with text)
  thumbnailImage: string; // Used for clean grid card (no text)
  activities: string[];
  targetAudience: string;
  duration: string;
  whyTitle: string;
  whyBullets: string[];
  safetyTitle?: string;
  safetyText?: string;
  color: string;
}

export const workshopsData: WorkshopCategory[] = [
  {
    id: 'eksperymentalne',
    title: 'Warsztaty eksperymentalne',
    description: 'Fascynująca podróż do świata nauki. Wybuchy, dymy i magiczne mikstury.',
    image: 'https://i.imgur.com/OwbTlW7.jpeg',
    thumbnailImage: 'https://i.imgur.com/j87VfSt.jpeg',
    color: 'bg-kw-primary',
    activities: ['Wybuchy', 'Suche lody'],
    targetAudience: '5–12 lat',
    duration: "Od 2 do 4 godzin lekcyjnych – dopasowujemy program do wieku i możliwości dzieci.",
    safetyTitle: "Bezpieczeństwo przede wszystkim",
    safetyText: "Każde doświadczenie prowadzone jest przez animatorów z odpowiednim przeszkoleniem i z użyciem atestowanych materiałów. Dzieci mogą uczestniczyć w eksperymentach, ale zawsze w bezpieczny i kontrolowany sposób.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "dzieci uczą się poprzez zabawę i doświadczenie,",
      "warsztaty rozwijają ciekawość, kreatywność i logiczne myślenie,",
      "to świetna atrakcja na zajęcia dodatkowe, projekty szkolne, dni otwarte, pikniki rodzinne czy imprezy okolicznościowe,",
      "gwarantujemy efekt „WOW!”, o którym dzieci będą mówić jeszcze długo po zakończeniu zajęć."
    ]
  },
  {
    id: 'mydlarskie',
    title: 'Warsztaty mydlarskie',
    description: 'Tworzymy naturalne, pachnące mydełka glicerynowe.',
    image: 'https://i.imgur.com/T4HgD49.jpeg',
    thumbnailImage: 'https://i.imgur.com/KPOYgXN.jpeg',
    color: 'bg-kw-accent-turquoise',
    activities: ['Mydła glicerynowe'],
    targetAudience: '4–12 lat',
    duration: "Od 1 do 3 godzin lekcyjnych – w zależności od liczby uczestników i ilości wykonywanych mydełek.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "warsztaty rozwijają kreatywność, zmysł estetyczny i zdolności manualne,",
      "uczą dzieci cierpliwości i dokładności,",
      "to połączenie zabawy, nauki i praktycznego efektu,",
      "sprawdzają się na zajęciach szkolnych, eventach rodzinnych, piknikach i imprezach sezonowych."
    ]
  },
  {
    id: 'kapielowe',
    title: 'Warsztaty: kule i proszki do kąpieli',
    description: 'Pachnące i kolorowe warsztaty, podczas których dzieci tworzą własne kosmetyki kąpielowe.',
    image: 'https://i.imgur.com/ylsObWd.jpeg',
    thumbnailImage: 'https://i.imgur.com/ylsObWd.jpeg', 
    color: 'bg-kw-accent-blue',
    activities: ['Kule musujące', 'Sole'],
    targetAudience: '5–12 lat',
    duration: "Od 1 do 2 godzin lekcyjnych – w zależności od liczby uczestników i wybranego zestawu (kule/proszki lub oba warianty).",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "dzieci uczą się poprzez działanie i eksperymentowanie,",
      "rozwijają kreatywność, cierpliwość i poczucie estetyki,",
      "to warsztaty praktyczne – każdy zabiera coś pięknego i użytecznego do domu,",
      "świetnie sprawdzają się na imprezach szkolnych, eventach rodzinnych czy zajęciach tematycznych."
    ]
  },
  {
    id: 'kreatywne',
    title: 'Warsztaty kreatywne',
    description: 'Rozwijamy zdolności manualne i wyobraźnię. Dzieci tworzą unikalne pamiątki.',
    image: 'https://i.imgur.com/2QESFMI.jpeg',
    thumbnailImage: 'https://i.imgur.com/ewaflsC.jpeg',
    color: 'bg-kw-accent-coral',
    activities: ['Łapacze snów', 'Breloki'],
    targetAudience: '4–12 lat',
    duration: "Od 1 do 4 godzin lekcyjnych – w zależności od wybranego zestawu atrakcji i wieku uczestników.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "warsztaty rozwijają zdolności manualne i twórcze myślenie,",
      "pozwalają dzieciom wyrazić siebie poprzez sztukę i rękodzieło,",
      "każde dziecko wychodzi z zajęć z własnoręcznie wykonaną pamiątką,",
      "świetnie sprawdzają się na festynach, zajęciach pozalekcyjnych i rodzinnych eventach."
    ]
  },
  {
    id: 'sensoryczne',
    title: 'Warsztaty sensoryczne',
    description: 'Raj dla zmysłów! Dotykamy, gniatamy i tworzymy masy plastyczne.',
    image: 'https://i.imgur.com/5F1XhQj.jpeg',
    thumbnailImage: 'https://i.imgur.com/4m4E3m5.jpeg',
    color: 'bg-kw-accent-yellow',
    activities: ['Slime', 'Gniotki'],
    targetAudience: '3–10 lat',
    duration: "Od 1 do 3 godzin lekcyjnych – w zależności od wybranych atrakcji.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "zajęcia rozwijają zmysły, motorykę małą i kreatywność,",
      "to forma relaksu i zabawy, która angażuje każde dziecko,",
      "każde dziecko zabiera do domu własnoręcznie przygotowany slime, gniotka czy glinianą figurkę,",
      "warsztaty świetnie sprawdzają się na festynach, eventach i zajęciach dodatkowych."
    ]
  },
  {
    id: 'ekologiczne',
    title: 'Warsztaty ekologiczne',
    description: 'Uczymy szacunku do natury poprzez kreatywną zabawę. Tworzymy coś z niczego i pokazujemy, jak dbać o planetę.',
    image: 'https://i.imgur.com/I8oDiJd.jpeg',
    thumbnailImage: 'https://i.imgur.com/ghrdjBQ.jpeg',
    color: 'bg-kw-accent-turquoise',
    activities: ['Mini-ogrody', 'Recykling artystyczny'],
    targetAudience: '4–12 lat',
    duration: "Od 2 do 4 godzin lekcyjnych, z możliwością dobrania zestawu atrakcji do wieku dzieci i charakteru wydarzenia.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "dzieci uczą się ekologii poprzez działanie, a nie teorię,",
      "rozwijają wrażliwość na przyrodę i poczucie odpowiedzialności za środowisko,",
      "tworzą coś, co mogą zabrać do domu – a to daje im satysfakcję i utrwala wiedzę,",
      "warsztaty są idealne zarówno na lekcje tematyczne, eventy szkolne, jak i imprezy plenerowe."
    ]
  },
  {
    id: 'jesienne',
    title: 'Warsztaty jesienne',
    description: 'Wykorzystujemy dary jesieni do tworzenia pięknych dekoracji. Klimatyczne zajęcia pełne kolorów.',
    image: 'https://i.imgur.com/JX2az7R.jpeg',
    thumbnailImage: 'https://i.imgur.com/JX2az7R.jpeg',
    color: 'bg-kw-accent-coral',
    activities: ['Lampiony', 'Dynie'],
    targetAudience: '4–12 lat',
    duration: "Od 2 do 4 godzin lekcyjnych, w zależności od wybranych atrakcji.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "dzieci uczą się wykorzystywać naturalne materiały w twórczy sposób,",
      "rozwijają wrażliwość na przyrodę i estetykę,",
      "każde dziecko tworzy coś wyjątkowego, co może zabrać do domu,",
      "warsztaty idealne na jesienne festyny, dni dyni, pikniki szkolne i rodzinne."
    ]
  },
  {
    id: 'swiateczne',
    title: 'Warsztaty świąteczne / mikołajkowe',
    description: 'Magia świąt zaklęta w rękodziele. Tematyczne warsztaty idealne na Mikołajki w szkołach, przedszkolach i firmach.',
    image: 'https://i.imgur.com/dStFBbV.jpeg',
    thumbnailImage: 'https://i.imgur.com/MVALobj.jpeg',
    color: 'bg-kw-primary',
    activities: ['Bombki', 'Stroiki'],
    targetAudience: '4–12 lat',
    duration: "Od 1,5 do 3 godzin lekcyjnych – program dopasowujemy do wieku dzieci i rodzaju wydarzenia.",
    whyTitle: "Dlaczego warto?",
    whyBullets: [
      "warsztaty wprowadzają dzieci w świąteczny nastrój,",
      "każde dziecko wychodzi z własnoręcznie przygotowaną ozdobą lub prezentem,",
      "rozwijają kreatywność, zdolności manualne i integrują grupę,",
      "idealne na szkolne jasełka, kiermasze, mikołajki i rodzinne eventy."
    ]
  }
];