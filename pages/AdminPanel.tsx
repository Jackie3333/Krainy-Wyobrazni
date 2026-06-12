import React, { useState, useEffect } from 'react';
import { Save, Plus, LogOut, Settings, FileText, Trash2, KeyRound, UserPlus, ArrowLeft, Calendar, Pencil, CheckCircle, Clock, ChevronDown, ChevronUp, Image as ImageIcon, Layers, Eye, EyeOff, ExternalLink, ChevronRight, Check, X } from 'lucide-react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import toast, { Toaster } from 'react-hot-toast';
import WysiwygEditor from '../components/WysiwygEditor';
import { galleryData, GalleryItem } from './Gallery';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

const defaultOfferPrices = [
  { hours: 1, price: 500, popular: false },
  { hours: 2, price: 700, popular: false },
  { hours: 3, price: 950, popular: true },
  { hours: 4, price: 1150, popular: true },
  { hours: 5, price: 1350, popular: false },
  { hours: 6, price: 1550, popular: false },
];

const defaultOfferAttractions = [
  { title: "Eksperymenty z suchym lodem", description: "Fascynujący pokaz, w którym dzieci obserwują widowiskowe dymy i \"magiczne\" mikstury powstające w wyniku sublimacji dwutlenku węgla. Jest to bezpieczna lekcja nauki przez zabawę, która zawsze wywołuje efekt wow i gromadzi wszystkich małych odkrywców. Atrakcja najlepiej sprawdza się jako efektowny punkt kulminacyjny przyjęcia, angażując uczestników w odkrywanie tajemnic fizyki i chemii. Dopłata za tę atrakcję do wybranego pakietu wynosi 150 zł." },
  { title: "Kolorowe koktajle", description: "Pyszne, kolorowe soki wzbogacone smakowymi syropami, podawane z zakręconymi słomkami (które mogą posiadać motywy z bajek lub inne, dopasowane do tematu imprezy) oraz dekoracyjnymi parasolkami. To niezwykle efektowna i smaczna atrakcja, która zachwyca wizualnie i stanowi idealne dopełnienie każdego radosnego przyjęcia. Cena dopłaty to 15 zł za każde dziecko." },
  { title: "Zamykanie w bańce", description: "Każde dziecko ma niepowtarzalną okazję stanąć wewnątrz gigantycznej, mieniącej się bańki mydlanej. To niezwykle fotogeniczny moment, który sprawia radość zarówno najmłodszym, jak i nieco starszym gościom. Atrakcję wykonujemy wyłącznie wewnątrz pomieszczeń, gdzie dbamy o czystość i bezpieczeństwo, zabezpieczając podłogę specjalnymi wodoodpornymi matami. Koszt dodania tej atrakcji do animacji to 80 zł." },
  { title: "Warsztaty robienia mydełek glicerynowych", description: "Podczas tych kreatywnych zajęć dzieci tworzą własne, pachnące i kolorowe mydełka w wybranych kształtach. Warsztaty rozwijają zmysł estetyczny i pozwalają każdemu uczestnikowi zabrać do domu praktyczną pamiątkę z imprezy. Rekomendujemy je przy animacjach trwających minimum 3 godziny, aby proces tężenia mydełek przebiegł spokojnie. Dodatkowy koszt warsztatów w ramach pakietu to 150 zł." },
  { title: "Disco z fluorescencyjnym confetti", description: "Energetyczne zakończenie imprezy w blasku świateł przy wystrzałach kolorowego confetti, które wiruje w powietrzu. Dzieci uwielbiają taneczne szaleństwo w deszczu barwnych papierków, co tworzy niesamowitą atmosferę wspólnej zabawy. Atrakcja świetnie integruje grupę i zostawia niezapomniane wspomnienia. Dopłata za disco z confetti do pakietu wynosi 200 zł." },
  { title: "Kącik malucha z basenikiem z kulkami", description: "Specjalnie wydzielona i bezpieczna strefa dla najmłodszych uczestników wydarzenia, wyposażona w mały basen z miękkimi kulkami. Pozwala maluszkom na swobodną, sensoryczną zabawę w ich własnym tempie, z dala od zgiełku starszych dzieci. Jest to idealne rozwiązanie na chrzciny, wesela czy rodzinne obiady. Koszt doposażenia animacji o kącik malucha to 100 zł." },
  { title: "Bubble show", description: "Profesjonalny pokaz artystyczny z użyciem specjalistycznego płynu, podczas którego animator tworzy niesamowite konstrukcje z baniek. Widowisko obejmuje bańki dymne, płonące oraz gigantyczne tunele, angażując dzieci do aktywnego udziału. Pokaz trwa około 30 minut i stanowi spektakularną atrakcję na eventy plenerowe oraz duże urodziny. Dopłata za Bubble Show wynosi 300 zł." },
  { title: "Przebranie dla animatora", description: "Chcesz, aby animator wcielił się w konkretną postać i jeszcze bardziej uatrakcyjnił zabawę? Oferujemy możliwość poprowadzenia animacji w tematycznym stroju. Dostępne od ręki przebrania to: wróżka, czarownica, pirat, biedronka oraz wampir – koszt dopłaty to 60 zł. Jeśli marzysz o innej postaci, której nie ma na liście, możemy przygotować specjalne przebranie na zamówienie – koszt takiej usługi wynosi 120 zł." },
  { title: "Dodatkowa animatorka", description: "Zapewnienie opieki drugiej osoby pozwala na realizację bardziej złożonych atrakcji i zapewnia wyższy poziom bezpieczeństwa przy licznych grupach. Druga animatorka może prowadzić równolegle malowanie buziek, podczas gdy pierwsza zajmuje się zabawami ruchowymi. Jest to rozwiązanie niezbędne przy grupach powyżej 15 dzieci. Koszt dodatkowego wsparcia to 120 zł za każdą godzinę pracy." },
  { title: "Malowanie koszulek", description: "Artystyczne warsztaty projektowania własnych t-shirtów przy użyciu specjalnych pisaków do tkanin. Dzieci mogą wyrazić swoją kreatywność i stworzyć unikalną część garderoby, która pozostanie pamiątką na długi czas. Warsztaty są bardzo angażujące dla starszych dzieci. Cena to dopłata w wysokości 20 zł za każde dziecko biorące udział w zabawie." },
  { title: "Malowanie toreb płóciennych", description: "Ekologiczne warsztaty polegające na ozdabianiu bawełnianych toreb wielorazowego użytku trwałymi farbami i pisakami. Uczestnicy projektują wzory, które po wyschnięciu stają się estetycznym i praktycznym dodatkiem do codziennego użytku. To doskonała propozycja na spokojniejsze, twórcze momenty podczas przyjęcia. Koszt udziału jednego dziecka w tych warsztatach to 20 zł doliczane do ceny pakietu." },
  { title: "Profesjonalne stanowisko do Facepaintingu", description: "Malowanie buziek jest dostępne w pakiecie standardowym (wykonywane przez animatorkę prowadzącą). Ta opcja to zamówienie dodatkowej animatorki, która zajmuje się wyłącznie artystycznym malowaniem twarzy przy profesjonalnym stanowisku przez cały czas trwania imprezy. Idealne rozwiązanie, gdy na animacji is dużo dzieci (unikamy kolejek) lub zależy Ci na ciągłej dostępności usługi wizażu bez przerywania zabaw ruchowych." }
];

const defaultHomeSliderImages = [
  'https://i.imgur.com/mzL34hk.jpeg',
  'https://i.imgur.com/eCfig8P.jpeg',
  'https://i.imgur.com/M2bOhP0.jpeg',
  'https://i.imgur.com/DeShFS3.jpeg',
  'https://i.imgur.com/2OvYMBm.jpeg',
];

const defaultHomeTestimonials = [
  {
    id: 15,
    name: "Ola",
    role: "Urodziny",
    text: "Pani Wiktoria złapała super kontakt z moimi dziećmi, mój synek jest przeszczęśliwy i mówi, że to były najlepsze urodziny na świecie;) jesteśmy bardzo zadowoleni i serdecznie polecamy. Na pewno odezwiemy się jak córa będzie miała swoją imprezkę:))",
    source: "Klient Fixly",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 1,
    name: "Karolina",
    role: "Urodziny",
    text: "Pani Wiktoria zorganizowała na urodzinach córki super atrakcje. Eksperyment z suchym lodem, slajmy, a sposób malowania buzi dzieciakom był wyjątkowy, inny niż wszystkie jakie zazwyczaj się spotyka. Dzieci zachwycone! Polecam z całego serca :)",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 14,
    name: "Emilia",
    role: "Wesele",
    text: "Dzieciaki były zachwycone, nie chciały opuszczać p. Wiktorii. Bezproblemowy kontakt i ustalenie szczegółów na krótko przed terminem wesela. Polecam!!!!",
    source: "Klient Fixly",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 11,
    name: "A.D.",
    role: "Urodziny (4-10 lat)",
    text: "Pani Wiktoria organizowała zabawy na urodzinach dla 11 dzieci w wieku 4-10 lat i świetnie wybrała zabawy. Wszystko było zorganizowane tak naturalnie, w fajnym tępie i bezpiecznej i przyjacielskiej atmosferze ❤️ Pani została nawet dłużej żeby pomalować buzie solenizantowi. Z czystym sercem polecam współpracę z Panią Wiktoria.",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 16,
    name: "Ania",
    role: "Klientka",
    text: "Serdecznie polecam animacje dla dzieci z malowaniem buziek! Dzieci były zachwycone – kolorowe wzory na twarzach, balonowe zwierzątka i świetna zabawa towarzyszyły przez całe wydarzenie. Animatorka była spokojna i pelna dobrego humoru, świetnie dogadywali się z maluchami i sprawili, że każde dziecko czuło się wyjątkowo. Malowanie buziek wykonane z niezwykłą precyzją i użyciem bezpiecznych dla skóry farb – efekty były naprawdę piękne! To był niezapomniany dzień zarówno dla dzieci, jak i dla rodziców. Na pewno skorzystamy ponownie!",
    source: "Klient Fixly",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 13,
    name: "Elżbieta",
    role: "Wesele",
    text: "Wiktoria była super animatorką na naszym weselu – wszyscy, od dzieciaków po dorosłych, bawili się rewelacyjnie!",
    source: "Klient Wesele z klasą",
    link: "https://www.weselezklasa.pl/ogloszenia-weselne/wiktoria-dziewulska,58207/"
  },
  {
    id: 5,
    name: "Milena",
    role: "10 Urodziny",
    text: "Pani Wiktoria prowadziła animacje na 10 urodzinach mojej córki i była bardzo zaangażowana. Przed imprezą dopytywała się o oczekiwania, jaka grupa będzie i co lubi i dopasowała animacje pod grupę i wiek. Dziewczynki były bardzo zadowolone z programu przygotowanego przez p. Wiktorię a to jest najlepsza rekomendacja.",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 12,
    name: "Ilona",
    role: "Poprawiny",
    text: "Pani Wiktoria była u nas animatorka na poprawinach. Jesteśmy bardzo zadowoleni, dzieci przez całą uroczystość były zajęte i przebywały w \"strefie zabawy\", którą animatorka stworzyła wokół sali. Dzieci miały też naprawdę pięknie pomalowane buźki i były bardzo podekscytowane. Serdecznie polecamy☺️",
    source: "Klient Wesele z klasą",
    link: "https://www.weselezklasa.pl/ogloszenia-weselne/wiktoria-dziewulska,58207/"
  },
  {
    id: 2,
    name: "Julia",
    role: "Klientka",
    text: "Gorąco polecam! 😀 Super podejście do dzieci, mnóstwo ciekawych i zaskakujących eksperymentów, pomysłowe zabawy, pięknie umalowane buzie, wszystko 11/10! ❤️",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 10,
    name: "J.S.",
    role: "Współpraca",
    text: "Pani Wiktoria jest bardzo zaangażowaną animatorką. Wszystko poszło sprawnie, od początkowych ustaleń, po umowę, aż do wspaniałej realizacji. Zaproponowane różnorodne zabawy, kreatywność, ale również umiejętność dostosowania animacji do dynamiki grupy i potrzeb dzieci sprawiły, że będziemy korzystać przy innych okazjach i szczerze polecamy!",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 9,
    name: "Lidia",
    role: "Impreza rodzinna",
    text: "Dzieci bawiły się świetnie, przez całą imprezę były tak pochłonięte, że jakby ich nie było. Animatorka miła, bezproblemowa i szybko odpowiada na wszelkie zapytania. Polecam",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 8,
    name: "Kasia",
    role: "Klientka",
    text: "Polecam panią Wiktorię:) przesympatyczna ,miła dziewczyna :) ma bardzo dobry kontakt z dzieciakami !:) dzieci były zachwycone kolowrowymi zwierzątkami z balonów:) malowniem buziek czy puszczaniem baniek :) na pewno nie jeszcze raz będziemy korzystali z oferty pani Wiktorii ! :)",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 4,
    name: "Ilona",
    role: "Klientka",
    text: "Chciałabym z całego serca polecić Panią Wiktorię. Jest to właściwa osoba na właściwym miejscu. Jej animacje są cudowne a dzieciaki były zachwycone. Ma świetne podejście do dzieci i wie co robić by się nie nudziły. Skorzystałam z usług Pani Wiktorii pierwszy raz ale na pewno jeszcze się spotkamy tym bardziej, iż widzę, że oferta ciągle się powiększa. Polecam :)",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 3,
    name: "Agnieszka",
    role: "Urodziny",
    text: "Polecam z całego serca . Pani przyjechała przygotowana do wszystkich umówionych atrakcji nawet aż za dużo bym powiedziała :) . Dziewczynki były zainteresowane a jubilatka zadowolona",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 7,
    name: "Klaudia",
    role: "Klientka",
    text: "Bardzo atrakcyjne zabawy, dzieci zadowolone. Polecamy Wiktorię. Spore umiejętności, konkretny warsztat, miła aparycja",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  },
  {
    id: 6,
    name: "Magdalena",
    role: "Klientka",
    text: "W pierwszym, bardzo szybkim kontakcie, rozmowa i ustalenia profesjonalne. Pani Wiktoria zna się na rzeczy, potrafi zaproponować i dobrać odpowiednią atrakcję animatorską. Mam nadzieję, że przebieg imprezy z Jej udziałem będzie tak samo udany i profesjonalny a dzieci będą szczesliwe i zadowolone.",
    source: "Klient Oferteo",
    link: "https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900"
  }
];

const defaultOferteoSvgCode = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160" fill="none">
  <circle cx="80" cy="80" r="70" fill="#005B9F" />
  <path d="M40 70 L70 100 L120 50" stroke="white" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" />
  <text x="80" y="130" fill="white" font-size="14" font-family="sans-serif" font-weight="bold" text-anchor="middle">OFERTEO</text>
  <text x="80" y="146" fill="#FBBF24" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">BEST OF 2026</text>
</svg>`;

const parseHeroTitle = (html: string) => {
  let part1 = "Odkryj magiczne";
  let part2 = "Krainy Wyobraźni";

  const spanMatch = html.match(/<span[^>]*>([\s\S]*?)<\/span>/i);
  if (spanMatch) {
    let spanContent = spanMatch[1];
    spanContent = spanContent.replace(/<svg[\s\S]*?<\/svg>/gi, '').trim();
    part2 = spanContent;
  }

  const parts = html.split(/<br\s*\/?>|<span/i);
  if (parts && parts[0]) {
    part1 = parts[0].replace(/<[^>]*>/g, '').trim();
  }

  return { part1, part2 };
};

const buildHeroTitleHtml = (part1: string, part2: string) => {
  return `${part1} <br />
<span class="text-kw-primary relative inline-block mt-1 md:mt-2">
  ${part2}
  <svg class="absolute -bottom-1 md:-bottom-2 left-0 w-full h-3 md:h-4 text-kw-accent-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
    <path d="M0 5 Q 50 15 100 5" stroke="currentColor" stroke-width="8" fill="none" opacity="0.6" />
  </svg>
</span>`;
};

const PRESET_CATEGORIES = [
  'Eksperymenty',
  'Suchy Lód',
  'Mydełka',
  'Slime',
  'Zamykanie w Bańce',
  'Malowanie Ciała',
  'Tatuaże',
  'Zabawy Ruchowe',
  'Słomki konstrukcyjne',
  'Balony',
  'Malowanie Buziek',
  'Bańki XXL',
  'Plastyczne'
];

const AdminPanel = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [posts, setPosts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'POSTS' | 'PAGES_MANAGER' | 'SETTINGS'>('DASHBOARD');
  const [deleteModal, setDeleteModal] = useState<{isOpen: boolean, post: any, confirmTitle: string}>({isOpen: false, post: null, confirmTitle: ''});
  const [deleteUserModal, setDeleteUserModal] = useState<{isOpen: boolean, user: any, confirmEmail: string}>({isOpen: false, user: null, confirmEmail: ''});

  // Post form state
  const [currentPost, setCurrentPost] = useState<any>(null); // Post being edited
  const [previewPost, setPreviewPost] = useState<any>(null); // Post being previewed
  const [isCreating, setIsCreating] = useState(false); // Flag for creating a new post
  const [isSeoExpanded, setIsSeoExpanded] = useState(false); // Flag for SEO collapse
  
  const defaultFormData = { 
    title: '', content: '', status: 'PUBLISHED', metaTitle: '', metaDescription: '', geoCity: 'Warszawa', geoRegion: 'Mazowieckie', bannerImage: '', publishedAt: new Date().toISOString().split('T')[0] 
  };
  
  const [formData, setFormData] = useState(defaultFormData);

  // Settings state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [mainGoogleEmail, setMainGoogleEmail] = useState('');
  const [hiddenPages, setHiddenPages] = useState<string[]>([]);
  const [pageNames, setPageNames] = useState<Record<string, string>>({});
  const [selectedPageToManage, setSelectedPageToManage] = useState<{ path: string, label: string } | null>(null);
  const [editingPagePath, setEditingPagePath] = useState<string | null>(null);
  const [tempPageLabel, setTempPageLabel] = useState<string>('');
  const [offerPrices, setOfferPrices] = useState<any[]>(defaultOfferPrices);
  const [offerAttractions, setOfferAttractions] = useState<any[]>(defaultOfferAttractions);

  // Home Start config state
  const [homeSliderImages, setHomeSliderImages] = useState<string[]>(defaultHomeSliderImages);
  const [homeHeroTitle, setHomeHeroTitle] = useState<string>('Odkryj magiczne <br />\n              <span class="text-kw-primary relative inline-block mt-1 md:mt-2">\n                Krainy Wyobraźni\n                <svg class="absolute -bottom-1 md:-bottom-2 left-0 w-full h-3 md:h-4 text-kw-accent-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">\n                  <path d="M0 5 Q 50 15 100 5" stroke="currentColor" stroke-width="8" fill="none" opacity="0.6" />\n                </svg>\n              </span>');
  const [homeHeroTitlePart1, setHomeHeroTitlePart1] = useState<string>('Odkryj magiczne');
  const [homeHeroTitlePart2, setHomeHeroTitlePart2] = useState<string>('Krainy Wyobraźni');
  const [homeHeroDescription, setHomeHeroDescription] = useState<string>("Tworzymy świat, w którym dziecięca wyobraźnia nie ma granic. Profesjonalne animacje od kameralnych urodzin po wielkie eventy.");
  const [homeTestimonials, setHomeTestimonials] = useState<any[]>(defaultHomeTestimonials);
  const [oferteoLogoType, setOferteoLogoType] = useState<string>('image');
  const [oferteoLogoUrl, setOferteoLogoUrl] = useState<string>("https://www.oferteo.pl/images/buttons/badge-best-current-2026.png");
  const [oferteoLogoSvg, setOferteoLogoSvg] = useState<string>(defaultOferteoSvgCode);

  // Home slider picker states
  const [isHomeSliderPickerOpen, setIsHomeSliderPickerOpen] = useState(false);
  const [homeSliderPickerIndex, setHomeSliderPickerIndex] = useState<number | null>(null);

  // Testimonials manager states
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [testimonialModalMode, setTestimonialModalMode] = useState<'ADD' | 'EDIT'>('ADD');
  const [editingTestimonialIndex, setEditingTestimonialIndex] = useState<number | null>(null);
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    role: '',
    source: 'Klient Oferteo',
    link: 'https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900',
    text: '',
  });

  const [testimonialPage, setTestimonialPage] = useState(1);
  const [testimonialPerPage, setTestimonialPerPage] = useState(5);
  const [testimonialSearchQuery, setTestimonialSearchQuery] = useState('');
  const [deleteTestimonialModal, setDeleteTestimonialModal] = useState<{isOpen: boolean, index: number | null, authorName: string}>({
    isOpen: false,
    index: null,
    authorName: ''
  });

  // Gallery CMS state
  const [adminGalleryItems, setAdminGalleryItems] = useState<GalleryItem[]>([]);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCategory, setNewPhotoCategory] = useState('Eksperymenty');
  const [newPhotoCustomCategory, setNewPhotoCustomCategory] = useState('');
  const [cmsGalleryCategoryFilter, setCmsGalleryCategoryFilter] = useState('Wszystkie');
  const [cmsGallerySearchQuery, setCmsGallerySearchQuery] = useState('');

  const editableTabs = [
    { path: '/', label: 'Strona startowa' },
    { path: '/oferta', label: 'Oferta' },
    { path: '/warsztaty', label: 'Warsztaty' },
    { path: '/okazje', label: 'Okazje' },
    { path: '/galeria', label: 'Galeria uśmiechów' },
    { path: '/wspolpraca', label: 'Współpraca' },
    { path: '/blog', label: 'Blog / Poradnik' },
    { path: '/faq', label: 'FAQ' },
    { path: '/kontakt', label: 'Kontakt' },
  ];

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      if (activeTab === 'POSTS') fetchPosts();
      if (activeTab === 'SETTINGS') {
        fetchHiddenPages();
        fetchPageNames();
        if (user?.role === 'MAIN_ADMIN' || user?.role === 'FULL_ADMIN') fetchUsers();
      }
      if (activeTab === 'PAGES_MANAGER') {
        fetchHiddenPages();
        fetchPageNames();
        fetchOfferConfig();
        fetchHomeConfig();
        fetchGalleryConfig();
        fetchPosts();
      }
    }
  }, [activeTab, isAuthenticated, user]);

  const handleOpenAddTestimonial = () => {
    setTestimonialForm({
      name: '',
      role: '',
      source: 'Klient Oferteo',
      link: 'https://www.oferteo.pl/krainy-wyobrazni-wiktoria-dziewulska/firma/6572900',
      text: '',
    });
    setTestimonialModalMode('ADD');
    setEditingTestimonialIndex(null);
    setIsTestimonialModalOpen(true);
  };

  const handleOpenEditTestimonial = (index: number, test: any) => {
    setTestimonialForm({
      name: test.name || '',
      role: test.role || '',
      source: test.source || 'Klient Oferteo',
      link: test.link || '',
      text: test.text || '',
    });
    setTestimonialModalMode('EDIT');
    setEditingTestimonialIndex(index);
    setIsTestimonialModalOpen(true);
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.name.trim() || !testimonialForm.text.trim()) {
      toast.error('Proszę uzupełnić Imię autora oraz Treść opinii!');
      return;
    }

    if (testimonialModalMode === 'ADD') {
      const newTestimonial = {
        id: Date.now(),
        ...testimonialForm,
      };
      setHomeTestimonials([newTestimonial, ...homeTestimonials]);
      toast.success('Dodano nową opinię do listy. Zapamiętaj zmiany, klikając przycisk zapisu na dole!');
    } else if (testimonialModalMode === 'EDIT' && editingTestimonialIndex !== null) {
      const updated = [...homeTestimonials];
      updated[editingTestimonialIndex] = {
        ...updated[editingTestimonialIndex],
        ...testimonialForm,
      };
      setHomeTestimonials(updated);
      toast.success('Zaktualizowano opinię na liście. Zapamiętaj zmiany, klikając przycisk zapisu na dole!');
    }
    setIsTestimonialModalOpen(false);
  };

  const confirmDeleteTestimonial = () => {
    if (deleteTestimonialModal.index !== null) {
      const updated = homeTestimonials.filter((_, idx) => idx !== deleteTestimonialModal.index);
      setHomeTestimonials(updated);
      toast.success('Usunięto opinię z listy. Kliknij "Zapisz zmiany" na dole strony, aby zatwierdzić.');
    }
    setDeleteTestimonialModal({ isOpen: false, index: null, authorName: '' });
  };

  const fetchHomeConfig = async () => {
    try {
      const res = await fetch('/api/settings/home-config');
      if (res.ok) {
        const data = await res.json();
        if (data.sliderImages && Array.isArray(data.sliderImages)) {
          setHomeSliderImages(data.sliderImages);
        } else {
          setHomeSliderImages(defaultHomeSliderImages);
        }
        if (data.heroTitle) {
          setHomeHeroTitle(data.heroTitle);
          const parsed = parseHeroTitle(data.heroTitle);
          setHomeHeroTitlePart1(parsed.part1);
          setHomeHeroTitlePart2(parsed.part2);
        } else {
          setHomeHeroTitle('Odkryj magiczne <br />\n              <span class="text-kw-primary relative inline-block mt-1 md:mt-2">\n                Krainy Wyobraźni\n                <svg class="absolute -bottom-1 md:-bottom-2 left-0 w-full h-3 md:h-4 text-kw-accent-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">\n                  <path d="M0 5 Q 50 15 100 5" stroke="currentColor" stroke-width="8" fill="none" opacity="0.6" />\n                </svg>\n              </span>');
          setHomeHeroTitlePart1('Odkryj magiczne');
          setHomeHeroTitlePart2('Krainy Wyobraźni');
        }
        if (data.heroDescription) {
          setHomeHeroDescription(data.heroDescription);
        } else {
          setHomeHeroDescription("Tworzymy świat, w którym dziecięca wyobraźnia nie ma granic. Profesjonalne animacje od kameralnych urodzin po wielkie eventy.");
        }
        if (data.testimonials && Array.isArray(data.testimonials)) {
          const merged = [...data.testimonials];
          defaultHomeTestimonials.forEach(def => {
            const exists = merged.some(m => (m.text || '').toLowerCase().trim() === (def.text || '').toLowerCase().trim());
            if (!exists) {
              merged.push(def);
            }
          });
          setHomeTestimonials(merged);
        } else {
          setHomeTestimonials(defaultHomeTestimonials);
        }
        if (data.oferteoLogoType) {
          setOferteoLogoType(data.oferteoLogoType);
        } else {
          setOferteoLogoType('image');
        }
        if (data.oferteoLogoUrl) {
          setOferteoLogoUrl(data.oferteoLogoUrl);
        } else {
          setOferteoLogoUrl("https://www.oferteo.pl/images/buttons/badge-best-current-2026.png");
        }
        if (data.oferteoLogoSvg) {
          setOferteoLogoSvg(data.oferteoLogoSvg);
        } else {
          setOferteoLogoSvg(defaultOferteoSvgCode);
        }
      }
    } catch (e) {
      console.error('Błąd pobierania konfiguracji strony głównej', e);
    }
  };

  const fetchGalleryConfig = async () => {
    try {
      const res = await fetch('/api/settings/gallery-config');
      if (res.ok) {
        const data = await res.json();
        if (data.items && Array.isArray(data.items)) {
          setAdminGalleryItems(data.items);
        } else {
          setAdminGalleryItems(galleryData);
        }
      } else {
        setAdminGalleryItems(galleryData);
      }
    } catch (e) {
      console.error('Błąd pobierania konfiguracji galerii uśmiechów', e);
      setAdminGalleryItems(galleryData);
    }
  };

  const fetchOfferConfig = async () => {
    try {
      const res = await fetch('/api/settings/offer-config');
      if (res.ok) {
        const data = await res.json();
        if (data.prices && Array.isArray(data.prices)) {
          setOfferPrices(data.prices);
        } else {
          setOfferPrices(defaultOfferPrices);
        }
        if (data.attractions && Array.isArray(data.attractions)) {
          setOfferAttractions(data.attractions);
        } else {
          setOfferAttractions(defaultOfferAttractions);
        }
      }
    } catch (e) {
      console.error('Błąd pobierania konfiguracji oferty', e);
    }
  };

  const fetchHiddenPages = async () => {
    try {
      const res = await fetch('/api/settings/hidden-pages');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setHiddenPages(data);
      }
    } catch (e) {
      console.error('Błąd pobierania ukrytych stron', e);
    }
  };

  const fetchPageNames = async () => {
    try {
      const res = await fetch('/api/settings/page-names');
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === 'object') setPageNames(data);
      }
    } catch (e) {
      console.error('Błąd pobierania nazw stron', e);
    }
  };

  const handleTogglePageVisibility = async (path: string) => {
    let updated: string[];
    if (hiddenPages.includes(path)) {
      updated = hiddenPages.filter(p => p !== path);
    } else {
      updated = [...hiddenPages, path];
    }
    setHiddenPages(updated);
    
    try {
      const res = await fetch('/api/settings/hidden-pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths: updated })
      });
      if (res.ok) {
        toast.success('Zaktualizowano widoczność zakładek!');
      } else {
        const err = await res.json();
        toast.error(err.error || 'Błąd zapisu ustawień');
      }
    } catch (e) {
      toast.error('Błąd połączenia z serwerem');
    }
  };

  const handleRenamePage = async (path: string, newLabel: string) => {
    if (!newLabel.trim()) {
      toast.error('Nazwa nie może być pusta!');
      return;
    }
    const updated = { ...pageNames, [path]: newLabel.trim() };
    setPageNames(updated);
    setEditingPagePath(null);

    try {
      const res = await fetch('/api/settings/page-names', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ names: updated })
      });
      if (res.ok) {
        toast.success(`Zmieniono nazwę zakładki na: "${newLabel}"`);
        // If we are currently managing this page, update its local label as well
        if (selectedPageToManage && selectedPageToManage.path === path) {
          setSelectedPageToManage({ ...selectedPageToManage, label: newLabel });
        }
      } else {
        const err = await res.json();
        toast.error(err.error || 'Błąd zapisu zmiany nazwy');
      }
    } catch (e) {
      toast.error('Błąd połączenia z serwerem');
    }
  };

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setIsAuthenticated(true);
        if (data.user?.role === 'GUEST') {
          setActiveTab('DASHBOARD');
        } else {
          setActiveTab('PAGES_MANAGER');
        }
        fetchPosts();
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    }
  };

  const handleChangeRole = async (userId: number, role: string, permissions: string[] = []) => {
    const res = await fetch(`/api/users/${userId}/permissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role, permissions })
    });
    if (res.ok) {
      toast.success('Zaktualizowano uprawnienia');
      fetchUsers();
    } else {
      const err = await res.json();
      toast.error(err.error || 'Błąd aktualizacji');
    }
  };

  const handleLinkMainGoogleEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/me/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: mainGoogleEmail })
    });
    if (res.ok) {
      toast.success('Pomyślnie powiązano konto Google!');
      setMainGoogleEmail('');
      checkAuth();
      if (user?.role === 'MAIN_ADMIN' || user?.role === 'FULL_ADMIN') fetchUsers();
    } else {
      const err = await res.json();
      toast.error(err.error || 'Wystąpił błąd');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Attempting login...');
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    console.log('Login res status:', res.status);
    if (res.ok) {
      console.log('Login successful, checking auth...');
      checkAuth();
    } else {
      const err = await res.json();
      console.error('Login error response:', err);
      toast.error(err.error || 'Błędne dane logowania');
    }
  };

  const handleGoogleLogin = async (credentialResponse: any) => {
    console.log('Google login credential received, sending to API...');
    const res = await fetch('/api/login/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: credentialResponse.credential })
    });
    console.log('Google login res status:', res.status);
    if (res.ok) {
      toast.success('Zalogowano przez Google');
      console.log('Google login successful, checking auth...');
      checkAuth();
    } else {
      const err = await res.json();
      console.error('Google login error response:', err);
      toast.error(err.error || 'Błąd logowania przez Google');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setIsAuthenticated(false);
    setUser(null);
  };

  const fetchPosts = async () => {
    const res = await fetch('/api/posts');
    if (res.ok) setPosts(await res.json());
  };

  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    if (res.ok) setUsers(await res.json());
  };

  const handleDeleteClick = (e: React.MouseEvent, post: any) => {
    e.stopPropagation();
    setDeleteModal({ isOpen: true, post, confirmTitle: '' });
  };

  const confirmDeletePost = async () => {
    if (!deleteModal.post) return;
    
    // In an iframe browser confirm() is blocked. So we use this custom modal.
    const res = await fetch(`/api/posts/${deleteModal.post.id}`, { method: 'DELETE' });
    if (res.ok) {
        toast.success('Pomyślnie usunięto wpis!');
        fetchPosts();
        if (currentPost?.id === deleteModal.post.id) {
          setCurrentPost(null);
          setFormData(defaultFormData);
        }
    } else {
        toast.error('Wystąpił błąd podczas usuwania');
    }
    setDeleteModal({ isOpen: false, post: null, confirmTitle: '' });
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Plik jest zbyt duży. Maksymalny rozmiar to 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, bannerImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = currentPost ? `/api/posts/${currentPost.id}` : '/api/posts';
    const method = currentPost ? 'PUT' : 'POST';
    
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (res.ok) {
      if (formData.status === 'PUBLISHED') {
        toast.success('Pomyślnie opublikowano wpis!');
      } else {
        toast.success('Pomyślnie zapisano wersję roboczą!');
      }
      setCurrentPost(null);
      setIsCreating(false);
      setFormData(defaultFormData);
      fetchPosts();
    } else {
      const err = await res.json();
      toast.error(err.error || 'Wystąpił błąd podczas zapisywania');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/me/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oldPassword, newPassword })
    });
    if (res.ok) {
      toast.success('Hasło zostało pomyślnie zmienione');
      setOldPassword('');
      setNewPassword('');
    } else {
      const err = await res.json();
      toast.error(err.error || 'Wystąpił błąd przy zmianie hasła');
    }
  };

  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/users/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: inviteEmail })
    });
    if (res.ok) {
      toast.success('Użytkownik został pomyślnie zaproszony!');
      setInviteEmail('');
      fetchUsers();
    } else {
      const err = await res.json();
      toast.error(err.error || 'Nie udało się dodać użytkownika');
    }
  };

  const handleRemoveUser = (user: any) => {
    setDeleteUserModal({ isOpen: true, user, confirmEmail: '' });
  };

  const confirmDeleteUser = async () => {
    if(!deleteUserModal.user) return;
    const res = await fetch(`/api/users/${deleteUserModal.user.id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Użytkownik usunięty');
      fetchUsers();
    } else {
      const err = await res.json();
      toast.error(err.error || 'Wystąpił błąd');
    }
    setDeleteUserModal({ isOpen: false, user: null, confirmEmail: '' });
  };

  const loginScreen = (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-kw-bg">
      <Toaster position="top-right" />
      <div className="bg-white p-8 rounded-card shadow-soft w-96 flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-heading font-bold text-kw-primary mb-2">Logowanie do CMS</h2>
          <p className="text-sm text-kw-muted">Zarządzaj treścią Krainy Wyobraźni.</p>
        </div>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input className="border p-3 rounded" placeholder="Login" value={username} onChange={e => setUsername(e.target.value)} />
          <input className="border p-3 rounded" type="password" placeholder="Hasło" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="bg-kw-primary text-white py-3 rounded-btn hover:bg-kw-primary-hover font-semibold transition-colors shadow-lg">Zaloguj się</button>
        </form>

        {GOOGLE_CLIENT_ID ? (
          <>
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">LUB</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
            
            <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleLogin}
                  onError={() => toast.error('Błąd inicjalizacji Google Login')}
                  useOneTap
                />
              </div>
            </GoogleOAuthProvider>
          </>
        ) : (
          <p className="text-xs text-center text-gray-400">Logowanie Google wymaga dodania GOOGLE_CLIENT_ID w pliku .env</p>
        )}
      </div>
    </div>
  );

  if (!isAuthenticated) return loginScreen;

  return (
    <div className="min-h-screen bg-kw-surface text-kw-text flex flex-col">
      <Toaster position="top-right" />
      
      {/* Simple Header */}
      <div className="bg-white border-b border-kw-border px-8 py-4 flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-gray-200 shrink-0">
            <img 
              src="https://static.oferteo.pl/images/portfolio/6572900/256px_s/1723417388161-1723417387890_avatar.jpg" 
              alt="Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-heading font-bold text-kw-primary">Krainy Wyobraźni | Panel CMS</h1>
        </div>
        
        <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-700 font-semibold text-sm px-4 py-2 bg-red-50 hover:bg-red-100 rounded-btn transition-colors">
          <LogOut size={18} /> Wyloguj
        </button>
      </div>

      <div className="flex flex-grow">
        {/* Sidebar - Visible only when not on DASHBOARD */}
        {activeTab !== 'DASHBOARD' && (
          <div className="w-64 bg-white border-r border-kw-border flex flex-col shrink-0">
            <nav className="p-4 flex flex-col gap-2 flex-grow mt-2">
              <button 
                onClick={() => setActiveTab('DASHBOARD')}
                className="mb-4 px-4 py-2 border border-gray-200 rounded-btn text-sm font-semibold flex items-center justify-center gap-2 text-kw-muted hover:bg-gray-50 hover:text-kw-primary transition-colors"
              >
                <ArrowLeft size={16} /> Powrót
              </button>
              
              {user?.role !== 'GUEST' && (
                <button 
                  onClick={() => setActiveTab('PAGES_MANAGER')}
                  className={`px-4 py-3 rounded-btn text-sm font-semibold flex items-center gap-3 transition-colors ${activeTab === 'PAGES_MANAGER' ? 'bg-kw-primary text-white' : 'text-kw-muted hover:bg-gray-50'}`}
                >
                  <Layers size={18} /> Menedżer Zakładek
                </button>
              )}
              
              {(user?.role === 'MAIN_ADMIN' || user?.role === 'FULL_ADMIN') && (
                <button 
                  onClick={() => setActiveTab('SETTINGS')}
                  className={`px-4 py-3 rounded-btn text-sm font-semibold flex items-center gap-3 transition-colors ${activeTab === 'SETTINGS' ? 'bg-kw-primary text-white' : 'text-kw-muted hover:bg-gray-50'}`}
                >
                  <Settings size={18} /> Ustawienia
                </button>
              )}
            </nav>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-8">
          {activeTab !== 'DASHBOARD' && (
            <h1 className="text-2xl font-heading font-bold text-kw-primary mb-8">
              {activeTab === 'POSTS' ? 'Zarządzanie wpisami' : activeTab === 'PAGES_MANAGER' ? 'Menedżer Zakładek' : 'Ustawienia administratora'}
            </h1>
          )}
          
          {activeTab === 'DASHBOARD' && user?.role === 'GUEST' && (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] max-w-4xl mx-auto py-12 text-center">
              <h1 className="text-3xl font-heading font-bold text-kw-primary mb-6">Witaj w Panelu!</h1>
              <p className="text-kw-muted mb-8 max-w-md">Twoje konto zostało zweryfikowane, jednak nie posiadasz jeszcze przypisanych ról. Poczekaj, aż Główny Administrator nada Ci odpowiednie uprawnienia.</p>
              <div className="w-16 h-1 bg-kw-accent-coral mx-auto rounded-full"></div>
            </div>
          )}
          
          {/* Dashboard View */}
          {activeTab === 'DASHBOARD' && user?.role !== 'GUEST' && (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] max-w-4xl mx-auto py-12">
              <h1 className="text-3xl font-heading font-bold text-kw-primary mb-10 text-center">
                 Wybierz moduł
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
                  {(user?.role === 'MAIN_ADMIN' || user?.role === 'FULL_ADMIN') && (
                    <button onClick={() => setActiveTab('PAGES_MANAGER')} className="bg-white p-10 rounded-card shadow-soft flex flex-col items-center text-center hover:shadow-lg transition-all border border-transparent hover:border-kw-accent-turquoise/20">
                        <div className="bg-kw-accent-turquoise/10 p-4 rounded-full mb-6">
                          <Layers className="text-kw-accent-turquoise" size={48} />
                        </div>
                        <h2 className="text-2xl font-bold font-heading mb-2">Menedżer Zakładek</h2>
                        <p className="text-kw-muted max-w-[200px]">Włączaj i wyłączaj widoczność podstron</p>
                    </button>
                  )}
                  
                  {(user?.role === 'MAIN_ADMIN' || user?.role === 'FULL_ADMIN') && (
                    <button onClick={() => setActiveTab('SETTINGS')} className="bg-white p-10 rounded-card shadow-soft flex flex-col items-center text-center hover:shadow-lg transition-all border border-transparent hover:border-kw-accent-blue/20">
                        <div className="bg-kw-accent-blue/10 p-4 rounded-full mb-6">
                          <Settings className="text-kw-accent-blue" size={48} />
                        </div>
                        <h2 className="text-2xl font-bold font-heading mb-2">Ustawienia</h2>
                        <p className="text-kw-muted max-w-[200px]">Zarządzaj kontem i dostępem do panelu</p>
                    </button>
                  )}
              </div>
            </div>
          )}

          {activeTab === 'PAGES_MANAGER' && (
            selectedPageToManage ? (
              <div className="flex flex-col gap-6">
                {/* Breadcrumbs and back button */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedPageToManage(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-kw-text px-4 py-2.5 rounded-xl transition-colors inline-flex items-center gap-2 text-sm font-bold"
                  >
                    <ArrowLeft size={16} /> Powrót do listy zakładek
                  </button>
                </div>

                <div className="bg-white p-6 md:p-8 rounded-card shadow-soft relative overflow-hidden border border-kw-border">
                  <div className="absolute top-0 left-0 w-full h-1 bg-kw-accent-turquoise"></div>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-gray-100 pb-6">
                    <div>
                      <span className="text-xs uppercase font-mono tracking-wider font-bold text-kw-accent-turquoise mb-1 block">
                        Konfiguracja podstrony
                      </span>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold text-kw-primary">
                        Menedżer zakładki: {pageNames[selectedPageToManage.path] || selectedPageToManage.label}
                      </h2>
                      <p className="text-sm text-kw-muted font-mono mt-1">
                        Ścieżka systemowa: {selectedPageToManage.path}
                      </p>
                    </div>
                    
                    {/* Quick toggle inside the manager */}
                    <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 p-3 rounded-2xl">
                      <span className="text-xs font-bold text-kw-muted uppercase pl-1">Widoczność:</span>
                      <button
                        onClick={() => handleTogglePageVisibility(selectedPageToManage.path)}
                        className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-2 ${
                          hiddenPages.includes(selectedPageToManage.path)
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        {hiddenPages.includes(selectedPageToManage.path) ? (
                          <>
                            <EyeOff size={14} /> Ukryta w menu
                          </>
                        ) : (
                          <>
                            <Eye size={14} /> Widoczna w menu
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Main panel content */}
                  {selectedPageToManage.path === '/oferta' ? (
                    <div className="flex flex-col gap-8 animate-in fade-in duration-300">
                      
                      {/* Pricing block */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-kw-primary/10 flex items-center justify-center text-kw-primary">
                            <Clock size={20} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg text-kw-primary">Cennik pakietu standardowego</h3>
                            <p className="text-xs text-kw-muted">Zmodyfikuj bazowe ceny dla poszczególnych godzin trwania animacji.</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {offerPrices.map((item, index) => (
                            <div key={index} className="bg-white border border-kw-border rounded-2xl p-4 shadow-sm flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-kw-text font-heading">{item.hours}h</span>
                                <span className="text-[10px] text-kw-muted uppercase tracking-wider font-bold">animacji</span>
                                {item.popular && (
                                  <span className="bg-kw-primary/10 text-kw-primary text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-md">popularny</span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 max-w-[120px]">
                                <input
                                  type="number"
                                  min="0"
                                  value={item.price}
                                  onChange={(e) => {
                                    const updated = [...offerPrices];
                                    updated[index] = { ...updated[index], price: parseInt(e.target.value) || 0 };
                                    setOfferPrices(updated);
                                  }}
                                  className="w-full bg-gray-50 border border-kw-border rounded-xl px-2.5 py-1.5 text-xs text-right font-bold focus:outline-none focus:border-kw-primary/40"
                                />
                                <span className="text-xs font-bold text-kw-muted">PLN</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Attractions block */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise">
                            <Layers size={21} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg text-kw-primary">Opisy atrakcji dodatkowych</h3>
                            <p className="text-xs text-kw-muted">Dostosuj opisy i dopłaty dla poszczególnych atrakcji rozwijalnych na stronie Oferta.</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-5">
                          {offerAttractions.map((item, index) => (
                            <div key={index} className="bg-white border border-kw-border rounded-2xl p-4 md:p-5 shadow-sm flex flex-col gap-3">
                              <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-2">
                                <span className="text-sm font-bold text-kw-primary font-heading">{item.title}</span>
                                {item.link && (
                                  <span className="text-[9px] text-kw-accent-turquoise bg-kw-accent-turquoise/10 uppercase tracking-wider font-bold px-2 py-0.5 rounded-full">zawiera podstronę</span>
                                )}
                              </div>
                              <div>
                                <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Opis atrakcji (cena, szczegóły, warunki):</label>
                                <textarea
                                  rows={3}
                                  value={item.description}
                                  onChange={(e) => {
                                    const updated = [...offerAttractions];
                                    updated[index] = { ...updated[index], description: e.target.value };
                                    setOfferAttractions(updated);
                                  }}
                                  className="w-full bg-gray-50 border border-kw-border rounded-xl px-3 py-2 text-xs font-medium focus:outline-none focus:border-kw-primary/40 leading-relaxed"
                                  placeholder="Wprowadź nowy opis usługi dodatkowej..."
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sticky / Dedicated Save Bar at bottom */}
                      <div className="flex gap-3 justify-end border-t border-gray-100 pt-6">
                        <button
                          onClick={() => {
                            fetchOfferConfig();
                            setSelectedPageToManage(null);
                            toast.success('Anulowano wprowadzone zmiany w ofercie.');
                          }}
                          className="bg-gray-100 hover:bg-gray-200 text-kw-text text-xs font-bold px-6 py-3 rounded-xl transition-all"
                        >
                          Anuluj zmiany
                        </button>
                        <button
                          onClick={async () => {
                            try {
                              const res = await fetch('/api/settings/offer-config', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ prices: offerPrices, attractions: offerAttractions })
                              });
                              if (res.ok) {
                                toast.success('Konfiguracja oferty została zapisana pomyślnie!');
                              } else {
                                const err = await res.json();
                                toast.error(err.error || 'Wystąpił błąd zapisu.');
                              }
                            } catch (e) {
                              toast.error('Błąd połączenia z serwerem.');
                            }
                          }}
                          className="bg-kw-primary hover:bg-kw-primary-hover text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                        >
                          <Save size={14} /> Zapisz konfigurację oferty
                        </button>
                      </div>

                    </div>
                  ) : selectedPageToManage.path === '/' ? (
                    <div className="flex flex-col gap-8 animate-in fade-in duration-300">
                      
                      {/* Section 1: Hero Settings */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-kw-primary/10 flex items-center justify-center text-kw-primary">
                            <Layers size={21} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg text-kw-primary">Nagłówek i opis główny (Hero)</h3>
                            <p className="text-xs text-kw-muted">Spersonalizuj główny komunikat widoczny po wejściu na stronę.</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-5">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-bold text-kw-text mb-1.5 block">
                                Pierwsza część nagłówka (klasyczny tekst, np. <code>Odkryj magiczne</code>):
                              </label>
                              <input
                                type="text"
                                value={homeHeroTitlePart1}
                                onChange={(e) => setHomeHeroTitlePart1(e.target.value)}
                                className="w-full bg-white border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40 focus:ring-1 focus:ring-kw-primary/20"
                                placeholder="Wprowadź pierwszą część nagłówka..."
                              />
                            </div>
                            <div>
                              <label className="text-xs font-bold text-kw-text mb-1.5 block">
                                Druga część nagłówka (wyróżniona z podkreśleniem, np. <code>Krainy Wyobraźni</code>):
                              </label>
                              <input
                                type="text"
                                value={homeHeroTitlePart2}
                                onChange={(e) => setHomeHeroTitlePart2(e.target.value)}
                                className="w-full bg-white border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40 focus:ring-1 focus:ring-kw-primary/20 font-bold text-kw-primary"
                                placeholder="Wprowadź wyróżnioną część nagłówka..."
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-xs font-bold text-kw-text mb-1.5 block">Opis główny:</label>
                            <textarea
                              rows={3}
                              value={homeHeroDescription}
                              onChange={(e) => setHomeHeroDescription(e.target.value)}
                              className="w-full bg-white border border-kw-border rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-kw-primary/40 focus:ring-1 focus:ring-kw-primary/20 leading-relaxed"
                              placeholder="Wprowadź krótki opis działalności..."
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Slider Photos */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30">
                        <div className="flex items-center justify-between gap-4 mb-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-kw-accent-blue/10 flex items-center justify-center text-kw-accent-blue">
                              <ImageIcon size={21} />
                            </div>
                            <div>
                              <h3 className="font-heading font-bold text-lg text-kw-primary">Zdjęcia w karuzeli głównej (Slider)</h3>
                              <p className="text-xs text-kw-muted">Dodaj, usuń lub zmień linki grafik wyświetlanych w pętli.</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setHomeSliderImages([...homeSliderImages, ''])}
                            className="bg-kw-primary/10 hover:bg-kw-primary/20 text-kw-primary text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5"
                          >
                            <Plus size={14} /> Dodaj zdjęcie
                          </button>
                        </div>

                        <div className="flex flex-col gap-4">
                          {homeSliderImages.map((img, index) => (
                            <div key={index} className="bg-white border border-kw-border rounded-2xl p-4 shadow-sm flex items-center gap-4">
                              <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-100 flex items-center justify-center">
                                {img ? (
                                  <img src={img} alt="Podgląd" className="w-full h-full object-cover" />
                                ) : (
                                  <ImageIcon size={20} className="text-gray-300" />
                                )}
                              </div>
                              <div className="flex-1">
                                <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Link URL grafiki {index + 1}:</label>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={img}
                                    onChange={(e) => {
                                      const updated = [...homeSliderImages];
                                      updated[index] = e.target.value;
                                      setHomeSliderImages(updated);
                                    }}
                                    className="flex-1 bg-gray-50 border border-kw-border rounded-xl px-3 py-2 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                                    placeholder="https://i.imgur.com/..."
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setHomeSliderPickerIndex(index);
                                      setIsHomeSliderPickerOpen(true);
                                    }}
                                    className="bg-kw-accent-turquoise/15 hover:bg-kw-accent-turquoise/25 text-kw-accent-turquoise px-3 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold whitespace-nowrap"
                                    title="Wybierz z galerii uśmiechów"
                                  >
                                    <Layers size={14} /> Wybierz z galerii
                                  </button>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = homeSliderImages.filter((_, idx) => idx !== index);
                                  setHomeSliderImages(updated);
                                }}
                                className="text-red-500 hover:bg-red-50 p-2.5 rounded-xl transition-all h-fit"
                                title="Usuń zdjęcie"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 3: Testimonials Management */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-kw-accent-coral/10 flex items-center justify-center text-kw-accent-coral">
                              <CheckCircle size={21} />
                            </div>
                            <div>
                              <h3 className="font-heading font-bold text-lg text-kw-primary">Opinie i Recenzje rodziców</h3>
                              <p className="text-xs text-kw-muted">Zarządzaj komentarzami widocznymi w dolnej karuzeli.</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleOpenAddTestimonial}
                            className="bg-kw-primary hover:bg-kw-primary-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 self-start md:self-auto shadow-sm"
                          >
                            <Plus size={14} /> Dodaj opinię
                          </button>
                        </div>

                        {/* Search and limit controls */}
                        <div className="flex flex-col sm:flex-row gap-3 mb-6 bg-white p-4 rounded-2xl border border-gray-100">
                          <div className="flex-1">
                            <input
                              type="text"
                              value={testimonialSearchQuery}
                              onChange={(e) => {
                                setTestimonialSearchQuery(e.target.value);
                                setTestimonialPage(1);
                              }}
                              placeholder="Szukaj opinii po autorze, roli lub treści..."
                              className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-2 text-xs font-medium focus:outline-none focus:border-kw-primary/40 focus:ring-1 focus:ring-kw-primary/20"
                            />
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-kw-muted font-medium whitespace-nowrap">Wyświetlaj:</span>
                            <select
                              value={testimonialPerPage}
                              onChange={(e) => {
                                const val = e.target.value;
                                setTestimonialPerPage(Number(val));
                                setTestimonialPage(1);
                              }}
                              className="bg-gray-50 border border-kw-border rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                            >
                              <option value={5}>5 opinii</option>
                              <option value={10}>10 opinii</option>
                              <option value={20}>20 opinii</option>
                            </select>
                          </div>
                        </div>

                        {/* Filtered List container */}
                        {(() => {
                          const filtered = homeTestimonials.filter(t => {
                            const query = testimonialSearchQuery.toLowerCase().trim();
                            if (!query) return true;
                            return (
                              (t.name || '').toLowerCase().includes(query) ||
                              (t.role || '').toLowerCase().includes(query) ||
                              (t.source || '').toLowerCase().includes(query) ||
                              (t.text || '').toLowerCase().includes(query)
                            );
                          });

                          const total = filtered.length;
                          const totalPages = Math.ceil(total / testimonialPerPage) || 1;
                          const startIndex = (testimonialPage - 1) * testimonialPerPage;
                          const items = filtered.slice(startIndex, startIndex + testimonialPerPage);

                          if (total === 0) {
                            return (
                              <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 text-kw-muted text-xs">
                                Brak opinii spełniających kryteria.
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-4">
                              <div className="flex flex-col gap-3">
                                {items.map((testimonial) => {
                                  const rawIndex = homeTestimonials.findIndex(item => item.id === testimonial.id);
                                  const actualIndex = rawIndex !== -1 ? rawIndex : 0;

                                  return (
                                    <div key={testimonial.id || actualIndex} className="bg-white border border-kw-border hover:border-gray-300 rounded-2xl p-4 md:p-5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-start gap-4">
                                      <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                          <span className="font-heading font-extrabold text-sm text-kw-primary">{testimonial.name}</span>
                                          {testimonial.role && (
                                            <span className="bg-kw-primary/5 text-kw-primary text-[10px] font-bold px-2 py-0.5 rounded-full">
                                              {testimonial.role}
                                            </span>
                                          )}
                                          {testimonial.source && (
                                            <span className="bg-gray-100 text-gray-600 border border-gray-200 text-[10px] font-medium px-2 py-0.5 rounded-full">
                                              {testimonial.source}
                                            </span>
                                          )}
                                          {testimonial.link && (
                                            <a 
                                              href={testimonial.link} 
                                              target="_blank" 
                                              rel="noreferrer"
                                              className="text-kw-muted hover:text-kw-primary inline-flex items-center gap-0.5 text-[10px] underline font-medium"
                                            >
                                              Link <ExternalLink size={10} />
                                            </a>
                                          )}
                                        </div>
                                        <p className="text-xs text-kw-text leading-relaxed italic line-clamp-2" title={testimonial.text}>
                                          "{testimonial.text}"
                                        </p>
                                      </div>

                                      <div className="flex md:flex-col items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100 justify-end">
                                        <button
                                          type="button"
                                          onClick={() => handleOpenEditTestimonial(actualIndex, testimonial)}
                                          className="text-kw-primary hover:bg-kw-primary/5 border border-kw-primary/20 text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5"
                                        >
                                          <Pencil size={12} /> Edytuj
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setDeleteTestimonialModal({
                                              isOpen: true,
                                              index: actualIndex,
                                              authorName: testimonial.name || ''
                                            });
                                          }}
                                          className="text-red-500 hover:bg-red-50 border border-red-100 text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5"
                                        >
                                          <Trash2 size={12} /> Usuń
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Selector pagination controls */}
                              {totalPages > 1 && (
                                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
                                  <span className="text-xs text-kw-muted font-medium">
                                    Strona <strong>{testimonialPage}</strong> z {totalPages} (łącznie {total} opinii)
                                  </span>
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={testimonialPage === 1}
                                      onClick={() => setTestimonialPage(p => Math.max(1, p - 1))}
                                      className="px-3 py-1.5 bg-white border rounded-xl font-bold text-xs hover:bg-gray-50 disabled:opacity-40 transition-all text-kw-text"
                                    >
                                      Poprzednia
                                    </button>
                                    <button
                                      type="button"
                                      disabled={testimonialPage === totalPages}
                                      onClick={() => setTestimonialPage(p => Math.min(totalPages, p + 1))}
                                      className="px-3 py-1.5 bg-white border rounded-xl font-bold text-xs hover:bg-gray-50 disabled:opacity-40 transition-all text-kw-text"
                                    >
                                      Następna
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>

                      {/* Section 4: Oferteo integration settings */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise">
                            <CheckCircle size={20} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg text-kw-primary">Integracja i wektorowe logo Oferteo</h3>
                            <p className="text-xs text-kw-muted">Reguluj logo, wyświetlaj i edytuj wektorowy kod SVG.</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="flex flex-col gap-5">
                            <div>
                              <label className="text-xs font-bold text-kw-text mb-2.5 block">Typ elementu wizualnego:</label>
                              <div className="flex gap-3">
                                <button
                                  type="button"
                                  onClick={() => setOferteoLogoType('image')}
                                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs border text-center transition-all ${oferteoLogoType === 'image' ? 'bg-kw-primary text-white border-kw-primary' : 'bg-white text-kw-text border-kw-border hover:bg-gray-50'}`}
                                >
                                  Grafika z linku URL
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setOferteoLogoType('svg')}
                                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs border text-center transition-all ${oferteoLogoType === 'svg' ? 'bg-kw-primary text-white border-kw-primary' : 'bg-white text-kw-text border-kw-border hover:bg-gray-50'}`}
                                >
                                  Wektory SVG (Kod)
                                </button>
                              </div>
                            </div>

                            {oferteoLogoType === 'image' ? (
                              <div>
                                <label className="text-xs font-bold text-kw-text mb-1.5 block">Zewnętrzny link obrazu URL:</label>
                                <input
                                  type="text"
                                  value={oferteoLogoUrl}
                                  onChange={(e) => setOferteoLogoUrl(e.target.value)}
                                  className="w-full bg-white border border-kw-border rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-kw-primary/40 focus:ring-1 focus:ring-kw-primary/20"
                                  placeholder="https://..."
                                />
                              </div>
                            ) : (
                              <div>
                                <label className="text-xs font-bold text-kw-text mb-1.5 block">Bezpośredni kod SVG do wyrenderowania:</label>
                                <textarea
                                  rows={8}
                                  value={oferteoLogoSvg}
                                  onChange={(e) => setOferteoLogoSvg(e.target.value)}
                                  className="w-full bg-white border border-kw-border rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-kw-primary/40 focus:ring-1 focus:ring-kw-primary/20"
                                  placeholder="<svg ...>...</svg>"
                                />
                              </div>
                            )}
                          </div>

                          <div className="bg-white border border-kw-border rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-4">Graficzny podgląd na żywo:</span>
                            <div className="w-40 h-40 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center p-4">
                              {oferteoLogoType === 'svg' && oferteoLogoSvg ? (
                                <div 
                                  className="w-full h-full flex items-center justify-center text-kw-primary [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full"
                                  dangerouslySetInnerHTML={{ __html: oferteoLogoSvg }} 
                                />
                              ) : (
                                <img 
                                  src={oferteoLogoUrl || "https://www.oferteo.pl/images/buttons/badge-best-current-2026.png"} 
                                  alt="Podgląd Oferteo" 
                                  className="max-w-full max-h-full object-contain"
                                />
                              )}
                            </div>
                            <div className="mt-4 text-[10px] text-zinc-400 bg-zinc-50 border border-zinc-100 font-mono py-1 px-3 rounded-lg max-w-full truncate">
                              Metoda: <strong>{oferteoLogoType === 'svg' ? 'Dynamiczny kod SVG' : 'Obraz statyczny URL'}</strong>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sticky / Dedicated Save Bar at bottom */}
                      <div className="flex gap-3 justify-end border-t border-gray-100 pt-6">
                        <button
                          onClick={() => {
                            fetchHomeConfig();
                            setSelectedPageToManage(null);
                            toast.success('Anulowano wprowadzone zmiany strony startowej.');
                          }}
                          className="bg-gray-100 hover:bg-gray-200 text-kw-text text-xs font-bold px-6 py-3 rounded-xl transition-all"
                        >
                          Anuluj zmiany
                        </button>
                        <button
                          onClick={async () => {
                            try {
                              const computedHeroTitle = buildHeroTitleHtml(homeHeroTitlePart1, homeHeroTitlePart2);
                              setHomeHeroTitle(computedHeroTitle);
                              const res = await fetch('/api/settings/home-config', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  sliderImages: homeSliderImages,
                                  heroTitle: computedHeroTitle,
                                  heroDescription: homeHeroDescription,
                                  testimonials: homeTestimonials,
                                  oferteoLogoType: oferteoLogoType,
                                  oferteoLogoUrl: oferteoLogoUrl,
                                  oferteoLogoSvg: oferteoLogoSvg
                                })
                              });
                              if (res.ok) {
                                toast.success('Konfiguracja strony startowej została zapisana pomyślnie!');
                              } else {
                                const err = await res.json();
                                toast.error(err.error || 'Wystąpił błąd zapisu.');
                              }
                            } catch (e) {
                              toast.error('Błąd połączenia z serwerem.');
                            }
                          }}
                          className="bg-kw-primary hover:bg-kw-primary-hover text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                        >
                          <Save size={14} /> Zapisz zmiany strony startowej
                        </button>
                      </div>

                    </div>
                  ) : selectedPageToManage.path === '/galeria' ? (
                    <div className="flex flex-col gap-8 animate-in fade-in duration-300">
                      
                      {/* Section 1: Stats & Header */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-kw-primary/10 flex items-center justify-center text-kw-primary">
                            <ImageIcon size={21} />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg text-kw-primary">Galeria uśmiechów - Zarządzanie zdjęciami</h3>
                            <p className="text-xs text-kw-muted">Dodawaj nowe zdjęcia, usuwaj, zmieniaj kategorie i linki istniejących zdjęć.</p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="bg-white border border-kw-border rounded-2xl px-4 py-2 text-center shadow-sm">
                            <span className="text-[10px] text-zinc-400 font-bold uppercase block">Razem zdjęć</span>
                            <span className="font-heading font-extrabold text-base text-kw-primary">{adminGalleryItems.length}</span>
                          </div>
                          <div className="bg-white border border-kw-border rounded-2xl px-4 py-2 text-center shadow-sm">
                            <span className="text-[10px] text-zinc-400 font-bold uppercase block">Kategorii</span>
                            <span className="font-heading font-extrabold text-base text-kw-accent-coral">
                              {new Set(adminGalleryItems.map(item => item.category)).size}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Section 2: FORM to ADD new picture */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-white shadow-sm">
                        <h4 className="font-heading font-bold text-base text-kw-primary mb-4 flex items-center gap-2">
                          <Plus size={18} className="text-kw-accent-coral" /> Dodaj nowe zdjęcie do galerii
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
                          
                          {/* URL Input */}
                          <div className="md:col-span-5">
                            <label className="text-xs font-bold text-kw-text mb-1.5 block">Link URL obrazu:</label>
                            <input
                              type="text"
                              value={newPhotoUrl}
                              onChange={(e) => setNewPhotoUrl(e.target.value)}
                              placeholder="https://i.imgur.com/..."
                              className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                            />
                          </div>

                          {/* Category Select Dropdown */}
                          <div className="md:col-span-3">
                            <label className="text-xs font-bold text-kw-text mb-1.5 block">Przypisz kategorię:</label>
                            <select
                              value={newPhotoCategory}
                              onChange={(e) => setNewPhotoCategory(e.target.value)}
                              className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:border-kw-primary/40 color-kw-text"
                            >
                              {Array.from(new Set([...PRESET_CATEGORIES, ...adminGalleryItems.map(item => item.category)]))
                                .filter(Boolean)
                                .map(cat => (
                                  <option key={cat} value={cat}>{cat}</option>
                                ))
                              }
                              <option value="CUSTOM_NEW">+ Nowa kategoria...</option>
                            </select>
                          </div>

                          {/* Custom input if "CUSTOM_NEW" is selected */}
                          {newPhotoCategory === 'CUSTOM_NEW' ? (
                            <div className="md:col-span-2">
                              <label className="text-xs font-bold text-kw-text mb-1.5 block">Wpisz nową kategorię:</label>
                              <input
                                type="text"
                                value={newPhotoCustomCategory}
                                onChange={(e) => setNewPhotoCustomCategory(e.target.value)}
                                placeholder="Nazwa kategorii..."
                                className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                              />
                            </div>
                          ) : (
                            <div className="md:col-span-2 hidden md:block">
                              {/* Empty spacer element */}
                              <div className="h-10 opacity-0" />
                            </div>
                          )}

                          {/* Add button */}
                          <div className="md:col-span-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!newPhotoUrl) {
                                  toast.error('Proszę wprowadzić poprawny link URL do zdjęcia.');
                                  return;
                                }
                                const finalCategory = newPhotoCategory === 'CUSTOM_NEW' ? newPhotoCustomCategory.trim() : newPhotoCategory;
                                if (!finalCategory) {
                                  toast.error('Proszę podać lub wybrać kategorię.');
                                  return;
                                }
                                const newItem = { src: newPhotoUrl.trim(), category: finalCategory };
                                setAdminGalleryItems([newItem, ...adminGalleryItems]);
                                setNewPhotoUrl('');
                                if (newPhotoCategory === 'CUSTOM_NEW') {
                                  setNewPhotoCategory(finalCategory);
                                  setNewPhotoCustomCategory('');
                                }
                                toast.success('Zdjęcie zostało dodane do listy roboczej na samej górze!');
                              }}
                              className="w-full bg-kw-primary hover:bg-kw-primary-hover text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                            >
                              <Plus size={14} /> Dodaj
                            </button>
                          </div>

                        </div>
                      </div>

                      {/* Section 3: LIST filter controls */}
                      <div className="border border-gray-100 rounded-3xl p-6 bg-gray-50/20 shadow-sm flex flex-col gap-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <h4 className="font-heading font-bold text-sm text-kw-primary">Przeglądaj i edytuj wgrane zdjęcia</h4>
                            <p className="text-xs text-kw-muted">Filtruj listę według kategorii lub filtruj po szukanym linku URL.</p>
                          </div>
                          
                          {/* Search bar */}
                          <div className="w-full md:w-72">
                            <input
                              type="text"
                              value={cmsGallerySearchQuery}
                              onChange={(e) => setCmsGallerySearchQuery(e.target.value)}
                              placeholder="Szukaj po linku URL..."
                              className="w-full bg-white border border-kw-border rounded-xl px-4 py-2 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                            />
                          </div>
                        </div>

                        {/* Category filter pills */}
                        <div className="overflow-x-auto pb-2 no-scrollbar font-sans">
                          <div className="flex gap-2 min-w-max">
                            {['Wszystkie', ...Array.from(new Set(adminGalleryItems.map(item => item.category)))].map(cat => (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => setCmsGalleryCategoryFilter(cat)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${cmsGalleryCategoryFilter === cat ? 'bg-kw-primary text-white border-kw-primary' : 'bg-white text-kw-muted border-kw-border hover:border-kw-primary'}`}
                              >
                                {cat} ({cat === 'Wszystkie' ? adminGalleryItems.length : adminGalleryItems.filter(i => i.category === cat).length})
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Section 4: Grid of editable photos */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                        {adminGalleryItems
                          .filter(item => {
                            const matchCat = cmsGalleryCategoryFilter === 'Wszystkie' || item.category === cmsGalleryCategoryFilter;
                            const matchSearch = !cmsGallerySearchQuery || item.src.toLowerCase().includes(cmsGallerySearchQuery.toLowerCase());
                            return matchCat && matchSearch;
                          })
                          .slice(0, 100)
                          .map((item, idx) => {
                            // Find actual original index in physical state list to edit correctly
                            const actualIndex = adminGalleryItems.indexOf(item);
                            return (
                              <div key={idx} className="bg-white border border-kw-border rounded-2xl p-3 shadow-sm flex flex-col justify-between hover:border-kw-primary/30 transition-all group relative">
                                
                                <div className="flex flex-col gap-3">
                                  {/* Small Image Preview */}
                                  <div className="w-full h-32 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden relative flex items-center justify-center">
                                    <img 
                                      src={item.src} 
                                      alt="Gallery item preview" 
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                      onError={(e) => {
                                        (e.target as HTMLImageElement).src = "https://placehold.co/300x200?text=Brak+obrazu";
                                      }}
                                    />
                                    <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                                      #{actualIndex + 1}
                                    </div>
                                  </div>

                                  {/* Edit URL Input */}
                                  <div>
                                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-1 block">Link URL:</label>
                                    <input
                                      type="text"
                                      value={item.src}
                                      onChange={(e) => {
                                        const updated = [...adminGalleryItems];
                                        updated[actualIndex] = { ...updated[actualIndex], src: e.target.value };
                                        setAdminGalleryItems(updated);
                                      }}
                                      className="w-full bg-gray-50 border border-kw-border rounded-lg px-2 py-1 text-[11px] font-medium focus:outline-none focus:border-kw-primary/40 focus:bg-white"
                                    />
                                  </div>

                                  {/* Edit Category selection */}
                                  <div>
                                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-1 block">Kategoria:</label>
                                    <select
                                      value={item.category}
                                      onChange={(e) => {
                                        const updated = [...adminGalleryItems];
                                        updated[actualIndex] = { ...updated[actualIndex], category: e.target.value };
                                        setAdminGalleryItems(updated);
                                      }}
                                      className="w-full bg-gray-50 border border-kw-border rounded-lg px-2 py-1 text-[11px] font-bold focus:outline-none focus:border-kw-primary/40 color-kw-text text-kw-text"
                                    >
                                      {Array.from(new Set([...PRESET_CATEGORIES, ...adminGalleryItems.map(i => i.category)]))
                                        .filter(Boolean)
                                        .map(cat => (
                                          <option key={cat} value={cat}>{cat}</option>
                                        ))
                                      }
                                    </select>
                                  </div>
                                </div>

                                <div className="border-t border-gray-100 mt-3 pt-2 flex justify-between items-center">
                                  <span className="text-[9px] text-kw-muted bg-gray-100 font-bold px-2 py-0.5 rounded-full uppercase truncate max-w-[120px]">
                                    {item.category}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updated = adminGalleryItems.filter((_, i) => i !== actualIndex);
                                      setAdminGalleryItems(updated);
                                      toast.success('Zdjęcie usunięte z listy roboczej!');
                                    }}
                                    className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all"
                                    title="Usuń zdjęcie"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>

                              </div>
                            );
                          })}
                      </div>

                      {/* Info warning */}
                      {adminGalleryItems.filter(item => {
                        const matchCat = cmsGalleryCategoryFilter === 'Wszystkie' || item.category === cmsGalleryCategoryFilter;
                        const matchSearch = !cmsGallerySearchQuery || item.src.toLowerCase().includes(cmsGallerySearchQuery.toLowerCase());
                        return matchCat && matchSearch;
                      }).length > 100 && (
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800 text-xs text-center font-medium">
                          Wyświetlono 100 pierwszych wyników wyszukiwania (z łącznej liczby {adminGalleryItems.length}). Aby znaleźć pozostałe zdjęcia, wybierz konkretną kategorię lub skorzystaj z wyszukiwarki URL.
                        </div>
                      )}

                      {/* Save Panel Button bar */}
                      <div className="flex gap-3 justify-end border-t border-gray-100 pt-6">
                        <button
                          onClick={() => {
                            fetchGalleryConfig();
                            toast.success('Wyzerowano niezapisane zmiany.');
                          }}
                          className="bg-gray-100 hover:bg-gray-200 text-kw-text text-xs font-bold px-6 py-3 rounded-xl transition-all"
                        >
                          Anuluj zmiany
                        </button>
                        <button
                          onClick={async () => {
                            try {
                              const res = await fetch('/api/settings/gallery-config', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ items: adminGalleryItems })
                              });
                              if (res.ok) {
                                toast.success('Wszystkie zdjęcia i kategorie galerii uśmiechów zostały pomyślnie zapisane!');
                              } else {
                                const err = await res.json();
                                toast.error(err.error || 'Wystąpił błąd zapisu.');
                              }
                            } catch (e) {
                              toast.error('Błąd połączenia z serwerem.');
                            }
                          }}
                          className="bg-kw-primary hover:bg-kw-primary-hover text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                        >
                          <Save size={14} /> Zapisz zmiany galerii uśmiechów
                        </button>
                      </div>

                    </div>
                  ) : selectedPageToManage.path === '/blog' ? (
                    <div className="flex flex-col gap-6 animate-in fade-in duration-300">
                      {/* Section Header */}
                      <div className="border border-gray-100 rounded-3xl p-6 md:p-8 bg-gray-50/30 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise shrink-0">
                          <FileText size={24} />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-lg text-kw-primary">Zarządzanie wpisami na blogu</h3>
                          <p className="text-xs text-kw-muted">Twórz, edytuj i usuwaj wpisy na blogu widoczne dla użytkowników.</p>
                        </div>
                      </div>

                      {/* Embed the post manager grid layout */}
                      <div className="flex flex-col lg:flex-row gap-8">
                        {/* List block */}
                        <div className="w-full lg:w-1/3 bg-white p-6 rounded-card border border-kw-border shadow-sm h-fit">
                          <button 
                            onClick={() => { setIsCreating(true); setCurrentPost(null); setPreviewPost(null); setFormData(defaultFormData); }}
                            className="w-full mb-6 flex items-center justify-center gap-2 bg-kw-accent-turquoise text-white py-3 rounded-btn font-semibold hover:opacity-90 transition-opacity"
                          >
                            <Plus size={18} /> Nowy wpis
                          </button>
                          <h2 className="text-lg font-heading font-bold mb-4">Wszystkie wpisy</h2>
                          <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
                            {posts.length === 0 ? (
                              <p className="text-xs text-kw-muted italic">Brak wpisów. Kliknij przycisk powyżej, by utworzyć pierwszy!</p>
                            ) : (
                              posts.map(p => (
                                <div 
                                  key={p.id} 
                                  className={`relative p-4 border rounded-card cursor-pointer transition-all flex flex-col gap-3 ${currentPost?.id === p.id ? 'border-kw-primary bg-kw-primary/5' : 'hover:border-kw-primary/50'}`}
                                >
                                  {/* Left: Content */}
                                  <div className="flex-1" onClick={() => { setPreviewPost(p); setCurrentPost(null); setIsCreating(false); }}>
                                    <div className="font-bold text-kw-primary mb-1 text-sm line-clamp-2">{p.title}</div>
                                    <span className={`inline-flex px-2 py-0.5 rounded-full items-center gap-1 text-[10px] ${p.status === 'PUBLISHED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                      {p.status === 'PUBLISHED' ? <CheckCircle size={10} /> : <Clock size={10} />}
                                      {p.status === 'PUBLISHED' ? 'Opublikowane' : 'Wersja robocza'}
                                    </span>
                                  </div>

                                  {/* Right: Date (Badge), Edit, Delete */}
                                  <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-gray-100">
                                    <div className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-[10px] flex items-center gap-1 border border-gray-200">
                                      <Calendar size={12}/>
                                      {new Date(p.createdAt).toLocaleDateString('pl-PL', {day: 'numeric', month: 'short'})}
                                    </div>
                                    
                                    <div className="flex items-center gap-1">
                                      <button 
                                        onClick={(e) => { e.stopPropagation(); setCurrentPost(p); setFormData(p); setPreviewPost(null); setIsCreating(false); }}
                                        className="text-kw-primary p-1.5 hover:bg-gray-100 rounded"
                                        title="Edytuj wpis"
                                      >
                                        <Pencil size={14} />
                                      </button>
                                      <button 
                                        onClick={(e) => handleDeleteClick(e, p)}
                                        className="text-red-500 p-1.5 hover:bg-red-50 rounded"
                                        title="Usuń wpis"
                                      >
                                        <Trash2 size={14} />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* Editor/Preview Block */}
                        <div className="w-full lg:w-2/3 bg-white p-6 md:p-8 rounded-card border border-kw-border shadow-sm">
                          {currentPost || isCreating ? (
                            <>
                              <h2 className="text-xl font-heading font-bold mb-6 text-kw-primary border-b pb-4">
                                {currentPost ? `Edytuj wpis: ${currentPost.title}` : 'Utwórz nowy wpis'}
                              </h2>
                              <form onSubmit={handleSave} className="flex flex-col gap-5">
                                <div>
                                  <label className="block text-xs font-bold mb-2">Tytuł wpisu *</label>
                                  <input required className="w-full border p-3 rounded-xl text-xs" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="np. TOP 5 zabaw dla najmłodszych" />
                                </div>
                                
                                <div>
                                  <label className="block text-xs font-bold mb-2">Baner (zdjęcie w tle)</label>
                                  {formData.bannerImage ? (
                                    <div className="relative mb-3 rounded overflow-hidden h-40 border border-gray-200">
                                      <img src={formData.bannerImage} alt="Baner" className="w-full h-full object-cover" />
                                      <button 
                                        type="button" 
                                        onClick={() => setFormData({...formData, bannerImage: ''})}
                                        className="absolute top-2 right-2 bg-white text-red-500 p-2 rounded shadow hover:bg-red-50"
                                        title="Usuń baner"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    </div>
                                  ) : null}
                                  <label className="flex items-center gap-2 cursor-pointer bg-gray-50 border border-dashed border-gray-300 p-4 rounded-xl hover:bg-gray-100 transition-colors w-fit">
                                    <ImageIcon size={18} className="text-gray-500" />
                                    <span className="text-xs font-medium text-gray-700">Wgraj zdjęcie banera</span>
                                    <input type="file" accept="image/*" className="hidden" onChange={handleBannerUpload} />
                                  </label>
                                </div>

                                <div>
                                  <label className="block text-xs font-bold mb-2">Treść wpisu *</label>
                                  <WysiwygEditor value={formData.content} onChange={(content) => setFormData({...formData, content})} />
                                </div>

                                <div className="border rounded-card overflow-hidden">
                                  <button 
                                    type="button" 
                                    onClick={() => setIsSeoExpanded(!isSeoExpanded)}
                                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-kw-primary font-heading font-bold text-xs"
                                  >
                                    Rozwiń optymalizację SEO
                                    {isSeoExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                  </button>
                                  
                                  {isSeoExpanded && (
                                    <div className="p-6 bg-white border-t space-y-6">
                                      <div>
                                        <h3 className="font-heading font-black text-xs text-kw-primary mb-4 flex items-center gap-2">
                                          Narzędzia optymalizacji (SEO)
                                        </h3>
                                        <div className="mb-4">
                                          <label className="flex justify-between text-xs font-bold mb-2">
                                            Meta Title 
                                            <span className={`${(formData.metaTitle?.length || 0) > 60 ? 'text-red-500' : 'text-kw-muted'}`}>{(formData.metaTitle?.length || 0)}/60</span>
                                          </label>
                                          <input maxLength={65} className="w-full border p-3 rounded-lg text-xs" value={formData.metaTitle || ''} onChange={e => setFormData({...formData, metaTitle: e.target.value})} />
                                        </div>
                                        <div>
                                          <label className="flex justify-between text-xs font-bold mb-2">
                                            Meta Description
                                            <span className={`${(formData.metaDescription?.length || 0) > 160 ? 'text-red-500' : 'text-kw-muted'}`}>{(formData.metaDescription?.length || 0)}/160</span>
                                          </label>
                                          <textarea maxLength={165} rows={2} className="w-full border p-3 rounded-lg text-xs" value={formData.metaDescription || ''} onChange={e => setFormData({...formData, metaDescription: e.target.value})}></textarea>
                                        </div>
                                      </div>

                                      <div className="pt-4 border-t">
                                        <h3 className="font-heading font-bold text-xs text-kw-primary mb-4">Optymalizacja Regionalna (JSON-LD LocalBusiness)</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                          <div>
                                            <label className="block text-xs font-bold mb-2">Miasto wydarzenia</label>
                                            <input className="w-full border p-3 rounded-lg text-xs" placeholder="np. Warszawa" value={formData.geoCity || ''} onChange={e => setFormData({...formData, geoCity: e.target.value})} />
                                          </div>
                                          <div>
                                            <label className="block text-xs font-bold mb-2">Województwo</label>
                                            <input className="w-full border p-3 rounded-lg text-xs" placeholder="np. Mazowieckie" value={formData.geoRegion || ''} onChange={e => setFormData({...formData, geoRegion: e.target.value})} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>

                                <div className="border-t pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-end mt-4">
                                   <div>
                                     <label className="block text-xs font-bold mb-2">Data publikacji</label>
                                     <input type="date" className="w-full border p-3 rounded-lg bg-white text-xs font-medium" value={formData.publishedAt ? formData.publishedAt.split('T')[0] : ''} onChange={e => setFormData({...formData, publishedAt: e.target.value})} />
                                   </div>
                                   <div>
                                     <label className="block text-xs font-bold mb-2">Status publikacji</label>
                                     <select className="w-full border p-3 rounded-lg bg-white text-xs font-bold" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                                       <option value="DRAFT">Wersja robocza</option>
                                       <option value="PUBLISHED">Opublikowane (Widoczne)</option>
                                     </select>
                                   </div>
                                   
                                   <div className="text-right">
                                    <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-kw-primary text-white px-8 py-3 rounded-xl font-bold text-xs hover:bg-kw-primary-hover shadow-md transition-colors">
                                      <Save size={16} />
                                      Zapisz wpis
                                    </button>
                                   </div>
                                </div>
                              </form>
                            </>
                          ) : previewPost ? (
                            <div className="prose max-w-none">
                              {previewPost.bannerImage && (
                                <div className="w-full h-48 md:h-64 object-cover rounded overflow-hidden mb-6 relative">
                                  <img src={previewPost.bannerImage} className="w-full h-full object-cover" alt="Baner" />
                                  <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
                                </div>
                              )}
                              <h1 className="text-2xl font-bold font-heading mb-4 relative z-10">{previewPost.title}</h1>
                              <div className="text-kw-muted text-xs italic mb-6">Status: {previewPost.status === 'PUBLISHED' ? 'Opublikowane' : 'Wersja robocza'}</div>
                              <div className="whitespace-pre-wrap text-sm leading-relaxed text-kw-text" dangerouslySetInnerHTML={{ __html: previewPost.content }}></div>
                            </div>
                          ) : (
                            <div className="text-center text-kw-muted py-20 flex flex-col items-center">
                              <FileText size={48} className="mb-4 text-gray-200" />
                              Wybierz wpis z listy po lewej, aby zobaczyć podgląd lub edytować.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 px-6 flex flex-col items-center justify-center text-center max-w-xl mx-auto border-2 border-dashed border-gray-200 rounded-[32px] bg-gray-50/50">
                      <div className="w-16 h-16 rounded-3xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise mb-6">
                        <Layers size={28} />
                      </div>
                      <h3 className="text-xl font-heading font-bold text-kw-primary mb-3">
                        Strona w przygotowaniu
                      </h3>
                      <p className="text-sm text-kw-muted leading-relaxed mb-6">
                        Menedżer dedykowany dla zakładki <strong className="text-kw-text font-bold">"{pageNames[selectedPageToManage.path] || selectedPageToManage.label}"</strong> pozwoli w przyszłości na precyzyjne ustawianie elementów wizualnych, nagłówków hero oraz sekcji dedykowanych.
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center">
                        <a
                          href={selectedPageToManage.path} 
                          target="_blank"
                          rel="noreferrer"
                          className="bg-white border border-kw-border text-kw-text text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center gap-1.5"
                        >
                          Przejdź do podglądu <ExternalLink size={12} />
                        </a>
                        <button
                          onClick={() => {
                            setEditingPagePath(selectedPageToManage.path);
                            setTempPageLabel(pageNames[selectedPageToManage.path] || selectedPageToManage.label);
                          }}
                          className="bg-kw-primary hover:bg-kw-primary-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors inline-flex items-center gap-1.5"
                        >
                          Zmień nazwę tej zakładki <Pencil size={12} />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Inline rename input inside page manager */}
                  {editingPagePath === selectedPageToManage.path && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
                      <div className="bg-white rounded-card shadow-xl p-6 md:p-8 w-full max-w-md border border-kw-border animate-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-bold font-heading mb-2 text-kw-primary">Modyfikacja nazwy zakładki</h3>
                        <p className="text-xs text-kw-muted mb-4">Wprowadź nową nazwę, która będzie wyświetlana w menu nawigacyjnym oraz stopce serwisu dla ścieżki <strong className="font-mono">{selectedPageToManage.path}</strong>.</p>
                        
                        <input
                          type="text"
                          value={tempPageLabel}
                          onChange={(e) => setTempPageLabel(e.target.value)}
                          placeholder="Zaoferuj nową nazwę..."
                          className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-kw-primary/40 font-semibold mb-6"
                          autoFocus
                        />

                        <div className="flex gap-3 justify-end">
                          <button
                            onClick={() => setEditingPagePath(null)}
                            className="bg-gray-100 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors"
                          >
                            Anuluj
                          </button>
                          <button
                            onClick={() => handleRenamePage(selectedPageToManage.path, tempPageLabel)}
                            className="bg-kw-primary text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-kw-primary-hover transition-colors"
                          >
                            Zapisz zmianę
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <div className="bg-white p-6 md:p-8 rounded-card shadow-soft relative overflow-hidden border border-kw-border">
                  <div className="absolute top-0 left-0 w-full h-1 bg-kw-accent-turquoise"></div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-kw-accent-turquoise/10 rounded-xl text-kw-accent-turquoise shrink-0">
                      <Layers size={22} />
                    </div>
                    <div>
                      <h2 className="text-xl font-heading font-bold text-kw-primary">
                        Konfigurator i menedżer zakładek witryny
                      </h2>
                      <p className="text-xs text-kw-muted mt-0.5">
                        Przeorganizuj zakładki menu, dostosuj nazwy dla oferty lub ukryj nieużywane działy. Wszystkie zmiany są propagowane w stopce i nawigacji głównej w czasie rzeczywistym.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Vertical list of separate cards */}
                <div className="flex flex-col gap-4">
                  {editableTabs.map((tab) => {
                    const isHidden = hiddenPages.includes(tab.path);
                    const currentLabel = pageNames[tab.path] || tab.label;
                    const isRenaming = editingPagePath === tab.path;

                    return (
                      <div 
                        key={tab.path}
                        className={`bg-white rounded-[24px] border shadow-sm p-4 md:p-6 transition-all hover:shadow-md duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden ${
                          isHidden ? 'border-red-100 bg-red-50/10' : 'border-kw-border'
                        }`}
                      >
                        {/* Left side: Icon & Title info */}
                        <div className="flex items-center gap-4 flex-1 min-w-0 w-full">
                          <div className={`p-3 rounded-2xl shrink-0 ${
                            isHidden ? 'bg-red-50 text-red-500' : 'bg-kw-primary/5 text-kw-primary'
                          }`}>
                            <Layers size={20} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            {isRenaming ? (
                              <div className="flex items-center gap-2 max-w-md py-1">
                                <input 
                                  type="text"
                                  value={tempPageLabel}
                                  onChange={(e) => setTempPageLabel(e.target.value)}
                                  className="bg-white border border-kw-border px-3 py-1.5 rounded-xl text-sm font-bold focus:outline-none focus:border-kw-primary/40 min-w-0 flex-1"
                                  autoFocus
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleRenamePage(tab.path, tempPageLabel);
                                    if (e.key === 'Escape') setEditingPagePath(null);
                                  }}
                                />
                                <button 
                                  onClick={() => handleRenamePage(tab.path, tempPageLabel)}
                                  className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-xl transition-colors shrink-0"
                                  title="Zapisz"
                                >
                                  <Check size={14} />
                                </button>
                                <button 
                                  onClick={() => setEditingPagePath(null)}
                                  className="bg-gray-100 hover:bg-gray-200 text-kw-text p-2 rounded-xl transition-colors shrink-0"
                                  title="Anuluj"
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 flex-wrap min-w-0">
                                <h3 className="font-heading font-bold text-lg text-kw-primary truncate">
                                  {currentLabel}
                                </h3>
                                <button 
                                  onClick={() => {
                                    setEditingPagePath(tab.path);
                                    setTempPageLabel(currentLabel);
                                  }}
                                  className="p-1 text-kw-muted hover:text-kw-primary hover:bg-gray-100 rounded-lg transition-colors shrink-0"
                                  title="Zmień nazwę"
                                >
                                  <Pencil size={13} />
                                </button>
                              </div>
                            )}
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-kw-muted font-mono bg-gray-50 px-2 py-0.5 rounded-lg border border-gray-100 font-semibold">
                                {tab.path}
                              </span>
                              {/* Visibility Badge */}
                              {isHidden ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                                  <EyeOff size={10} /> Ukryta
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                                  <Eye size={10} /> Widoczna
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Right side: Action Controls */}
                        <div className="flex items-center gap-3 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 shrink-0">
                          {/* Hide / Show Toggle Slider button */}
                          <button
                            onClick={() => handleTogglePageVisibility(tab.path)}
                            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all border shadow-sm whitespace-nowrap inline-flex items-center gap-1.5 ${
                              isHidden 
                                ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100/50' 
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100/50'
                            }`}
                          >
                            {isHidden ? (
                              <>
                                <EyeOff size={14} /> Ukryj zakładkę
                              </>
                            ) : (
                              <>
                                <Eye size={14} /> Pokaż w menu
                              </>
                            )}
                          </button>

                          {/* Enter page details button */}
                          <button
                            onClick={() => {
                              setSelectedPageToManage({ path: tab.path, label: currentLabel });
                            }}
                            className="bg-kw-primary hover:bg-kw-primary-hover text-white px-4 py-2.5 text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1 group whitespace-nowrap"
                          >
                            Wejdź <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}

          {activeTab === 'SETTINGS' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Zmiana Hasła */}
            <div className="bg-white p-6 md:p-8 rounded-card shadow-soft relative overflow-hidden h-fit">
               <div className="absolute top-0 left-0 w-2 h-full bg-kw-accent-coral"></div>
               <h2 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
                 <KeyRound className="text-kw-accent-coral" /> Zmiana Hasła (Główny Admin)
               </h2>
               <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
                 <div>
                    <label className="block text-sm font-semibold mb-1">Obecne hasło</label>
                    <input type="password" required className="w-full border p-2 rounded" value={oldPassword} onChange={e => setOldPassword(e.target.value)} />
                 </div>
                 <div>
                    <label className="block text-sm font-semibold mb-1">Nowe hasło</label>
                    <input type="password" minLength={6} required className="w-full border p-2 rounded" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                 </div>
                 <button type="submit" className="mt-2 bg-kw-primary text-white py-2 px-6 rounded-btn font-semibold hover:bg-kw-primary-hover self-start">
                    Zmień hasło
                 </button>
               </form>
               
               {user?.role === 'MAIN_ADMIN' && (
                 <div className="mt-8 border-t pt-8">
                   <h2 className="text-xl font-heading font-bold mb-2 flex items-center gap-2">
                     Powiąż konto Google
                   </h2>
                   <p className="text-sm text-kw-muted mb-4">Podaj tu swój prywatny Gmail, by logować się przyciskiem Google jako Główny Administrator zamiast używać loginu i hasła.</p>
                   <form onSubmit={handleLinkMainGoogleEmail} className="flex flex-col gap-4">
                     <input required type="email" placeholder="Twój adres Gmail..." className="w-full border p-2 rounded" value={mainGoogleEmail} onChange={e => setMainGoogleEmail(e.target.value)} />
                     <button type="submit" className="bg-kw-accent-blue text-white py-2 px-6 rounded-btn font-semibold hover:bg-blue-600 self-start transition-colors">
                        Zapisz adres e-mail
                     </button>
                   </form>
                 </div>
               )}
            </div>

            {/* Administracja Google */}
            {user?.role === 'MAIN_ADMIN' && (
              <div className="bg-white p-6 md:p-8 rounded-card shadow-soft relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-kw-accent-blue"></div>
                <h2 className="text-xl font-heading font-bold mb-2 flex items-center gap-2">
                  <UserPlus className="text-kw-accent-blue" />
                  Współpracownicy
                </h2>
                <p className="text-sm text-kw-muted mb-6">Autoryzuj nieograniczoną liczbę adresów e-mail z wybranymi przez Ciebie pozwoleniami.</p>
                
                <form onSubmit={handleInviteUser} className="flex gap-2 mb-6">
                   <input required type="email" placeholder="Wpisz e-mail współpracownika..." className="flex-1 border p-2 rounded" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} />
                   <button type="submit" className="bg-kw-accent-blue text-white px-4 py-2 rounded-btn font-semibold hover:bg-blue-600 transition-colors">
                      Zaproś
                   </button>
                </form>

                <div className="flex flex-col gap-3">
                  <h3 className="text-sm font-semibold mb-2">Zarządzanie kontami: ({users.length})</h3>
                  {users.map(u => (
                    <div key={u.id} className="flex flex-col gap-3 p-4 border rounded bg-gray-50">
                       <div className="flex items-center justify-between">
                         <div className="flex flex-col">
                            <span className="font-semibold text-sm">{u.email || u.username}</span>
                            <span className="text-xs text-kw-muted">
                              Status: {u.status} | Rola: {
                                u.role === 'MAIN_ADMIN' ? 'Główny Admin' : 
                                u.role === 'FULL_ADMIN' ? 'Pełne uprawnienia' : 
                                u.role === 'PARTIAL_ADMIN' ? 'Niepełne uprawnienia' : 'Brak (Gość)'
                              }
                            </span>
                         </div>
                         {u.role !== 'MAIN_ADMIN' && (
                            <button onClick={() => handleRemoveUser(u)} className="text-red-500 p-2 hover:bg-red-50 rounded" title="Usuń dostęp">
                              <Trash2 size={18} />
                            </button>
                         )}
                       </div>
                       
                       {/* Role toggles */}
                       {u.role !== 'MAIN_ADMIN' && (
                         <div className="border-t pt-3 mt-1 text-sm flex items-center gap-2 flex-wrap">
                           <span className="font-semibold min-w-max">Nadaj dostęp:</span>
                           <select 
                             className="border p-1 rounded text-sm bg-white cursor-pointer"
                             value={u.role}
                             onChange={(e) => handleChangeRole(u.id, e.target.value, e.target.value === 'PARTIAL_ADMIN' ? ['POSTS'] : [])}
                           >
                             <option value="GUEST">- Brak (Gość) -</option>
                             <option value="FULL_ADMIN">Pełne uprawnienia</option>
                             <option value="PARTIAL_ADMIN">Tylko wybrane (Wpisy)</option>
                           </select>
                         </div>
                       )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        </div>
      </div>
      
      {/* Delete User Confirmation Modal */}
      {deleteUserModal.isOpen && deleteUserModal.user && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card shadow-2xl p-8 max-w-md w-full flex flex-col gap-4">
            <h2 className="text-xl font-heading font-bold text-red-600 flex items-center gap-2">
              <Trash2 />
              Usuwanie użytkownika
            </h2>
            <p className="text-kw-text text-sm">
              Czy na pewno chcesz usunąć dostęp dla użytkownika? Tej operacji nie można cofnąć.
            </p>
            <div className="bg-red-50 border border-red-100 p-4 rounded text-sm text-red-800">
               Przepisz e-mail użytkownika, aby potwierdzić: <strong>{deleteUserModal.user.email}</strong>
            </div>
            <input 
              type="text"
              placeholder="Przepisz e-mail..."
              className="border p-3 rounded w-full"
              value={deleteUserModal.confirmEmail}
              onChange={(e) => setDeleteUserModal(prev => ({ ...prev, confirmEmail: e.target.value }))}
            />
            <div className="flex justify-end gap-3 mt-4">
              <button 
                onClick={() => setDeleteUserModal({ isOpen: false, user: null, confirmEmail: '' })}
                className="px-4 py-2 rounded-btn font-semibold text-kw-muted hover:bg-gray-100 transition-colors"
              >
                Anuluj
              </button>
              <button 
                onClick={confirmDeleteUser}
                disabled={deleteUserModal.confirmEmail !== deleteUserModal.user.email}
                className="px-4 py-2 rounded-btn font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                Usuń współpracownika
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Post Confirmation Modal */}
      {deleteModal.isOpen && deleteModal.post && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card shadow-2xl p-8 max-w-md w-full flex flex-col gap-4">
            <h2 className="text-xl font-heading font-bold text-red-600 flex items-center gap-2">
              <Trash2 />
              Uwaga, usuwasz wpis!
            </h2>
            <p className="text-kw-text text-sm">
              Czy na pewno chcesz bezpowrotnie usunąć ten wpis? Tej operacji nie można cofnąć.
            </p>
            <div className="bg-red-50 border border-red-100 p-4 rounded text-sm text-red-800">
              Aby potwierdzić usunięcie, przepisz tytuł wpisu (lub kliknij go, aby skopiować):<br/>
              <strong 
                className="block mt-2 font-bold cursor-pointer hover:text-red-900 border-b border-red-200 border-dotted w-fit"
                onClick={() => {
                  navigator.clipboard.writeText(deleteModal.post.title);
                  setDeleteModal(prev => ({ ...prev, confirmTitle: deleteModal.post.title }));
                  toast.success('Skopiowano i wklejono tytuł!');
                }}
              >
                {deleteModal.post.title}
              </strong>
            </div>
            <input 
              type="text"
              placeholder="Przepisz tytuł..."
              className="border p-3 rounded w-full"
              value={deleteModal.confirmTitle}
              onChange={(e) => setDeleteModal(prev => ({ ...prev, confirmTitle: e.target.value }))}
            />
            <div className="flex justify-end gap-3 mt-4">
              <button 
                onClick={() => setDeleteModal({ isOpen: false, post: null, confirmTitle: '' })}
                className="px-4 py-2 text-kw-muted hover:text-kw-text font-semibold transition-colors"
              >
                Anuluj
              </button>
              <button 
                onClick={confirmDeletePost}
                disabled={deleteModal.confirmTitle !== deleteModal.post.title}
                className="px-6 py-2 bg-red-600 text-white rounded-btn font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Usuń wpis
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Testimonial Confirmation Modal */}
      {deleteTestimonialModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-card shadow-2xl p-8 max-w-md w-full flex flex-col gap-4">
            <h2 className="text-xl font-heading font-bold text-red-600 flex items-center gap-2">
              <Trash2 />
              Usuwasz opinię
            </h2>
            <p className="text-kw-text text-sm leading-relaxed">
              Czy na pewno chcesz usunąć opinię, którą napisał(a) <strong className="font-semibold text-kw-primary">"{deleteTestimonialModal.authorName}"</strong>? 
              Ta opinia zniknie z listy, dopóki nie anulujesz zmian lub nie zapiszesz ich na dole konfiguracji strony startowej.
            </p>
            <div className="flex justify-end gap-3 mt-4">
              <button 
                onClick={() => setDeleteTestimonialModal({ isOpen: false, index: null, authorName: '' })}
                className="px-4 py-2 hover:bg-gray-50 border border-gray-200 rounded-btn font-semibold text-kw-muted hover:text-kw-text transition-colors"
              >
                Anuluj
              </button>
              <button 
                onClick={confirmDeleteTestimonial}
                className="px-6 py-2 bg-red-600 text-white rounded-btn font-semibold hover:bg-red-700 transition-all shadow-sm"
              >
                Ustalone, usuń
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Smile Picker Modal */}
      {isHomeSliderPickerOpen && homeSliderPickerIndex !== null && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[32px] shadow-2xl p-6 md:p-8 max-w-4xl w-full flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise">
                  <Layers size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-black text-kw-primary text-left">Wybierz zdjęcie z Galerii Uśmiechów</h2>
                  <p className="text-xs text-kw-muted text-left">Kliknij na wybrane zdjęcie z galerii, by ustawić je w slajderze.</p>
                </div>
              </div>
              <button 
                onClick={() => { setIsHomeSliderPickerOpen(false); setHomeSliderPickerIndex(null); }}
                className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Grid list of gallery items */}
            <div className="flex-1 overflow-y-auto pr-1 pb-4 custom-scrollbar min-h-0">
              {(() => {
                const itemsToPick = adminGalleryItems && adminGalleryItems.length > 0 ? adminGalleryItems : (typeof galleryData !== 'undefined' ? galleryData : []);
                if (itemsToPick.length === 0) {
                  return (
                    <div className="text-center py-12 text-kw-muted">
                      <ImageIcon size={48} className="mx-auto text-gray-200 mb-3" />
                      <p className="text-sm font-medium">Brak zdjęć w galerii uśmiechów.</p>
                      <p className="text-xs mt-1">Przejdź do podstrony "Galeria uśmiechów" i wgraj pierwsze zdjęcia!</p>
                    </div>
                  );
                }

                return (
                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {itemsToPick.map((item, idx) => (
                        <div 
                          key={item.id || idx}
                          onClick={() => {
                            const updated = [...homeSliderImages];
                            updated[homeSliderPickerIndex] = item.src;
                            setHomeSliderImages(updated);
                            setIsHomeSliderPickerOpen(false);
                            setHomeSliderPickerIndex(null);
                            toast.success(`Zdjęcie zostało wybrane pomyślnie!`);
                          }}
                          className="group relative aspect-square bg-gray-100 rounded-2xl overflow-hidden border-2 border-transparent hover:border-kw-primary shadow-sm hover:shadow-md cursor-pointer transition-all transform hover:-translate-y-1"
                        >
                          <img 
                            src={item.src} 
                            alt={item.title || "Zdjęcie z galerii"} 
                            className="w-full h-full object-cover" 
                          />
                          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                            <CheckCircle size={24} className="transform scale-90 group-hover:scale-100 transition-transform duration-200" />
                          </div>
                          {item.category && (
                            <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                              {item.category}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="flex justify-end border-t border-gray-100 pt-4 mt-4 shrink-0">
              <button 
                onClick={() => { setIsHomeSliderPickerOpen(false); setHomeSliderPickerIndex(null); }}
                className="bg-gray-100 hover:bg-gray-200 text-kw-text font-bold text-xs px-6 py-3 rounded-xl transition-all"
              >
                Anuluj
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Testimonials Add/Edit Modal */}
      {isTestimonialModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[32px] shadow-2xl p-6 md:p-8 max-w-2xl w-full flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-kw-accent-coral/10 flex items-center justify-center text-kw-accent-coral">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-black text-kw-primary text-left">
                    {testimonialModalMode === 'ADD' ? 'Dodaj nową opinię rodzica' : 'Edytuj opinię rodzica'}
                  </h2>
                  <p className="text-xs text-kw-muted text-left">Uzupełnij poniższy formularz opinii o Krainach Wyobraźni.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsTestimonialModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable form */}
            <form onSubmit={handleSaveTestimonial} className="flex-1 overflow-y-auto pr-1 pb-4 custom-scrollbar space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Autor (Imię) *</label>
                  <input
                    type="text"
                    required
                    value={testimonialForm.name}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                    className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                    placeholder="np. Marta lub Karolina"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Okazja / Rola</label>
                  <input
                    type="text"
                    value={testimonialForm.role}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                    className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                    placeholder="np. Urodziny, Piknik"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Źródło opinii</label>
                  <input
                    type="text"
                    value={testimonialForm.source}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, source: e.target.value })}
                    className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                    placeholder="np. Klient Oferteo, Google"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Link przekierowania (URL)</label>
                  <input
                    type="url"
                    value={testimonialForm.link}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, link: e.target.value })}
                    className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40"
                    placeholder="np. https://www.oferteo.pl/..."
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-kw-muted font-bold uppercase tracking-wider mb-1 block">Treść opinii rodzica *</label>
                <textarea
                  rows={4}
                  required
                  value={testimonialForm.text}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, text: e.target.value })}
                  className="w-full bg-gray-50 border border-kw-border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-kw-primary/40 leading-relaxed"
                  placeholder="Wpisz pełną treść opinii..."
                />
              </div>

              <div className="flex justify-end border-t border-gray-100 pt-4 mt-6 gap-3 shrink-0">
                <button 
                  type="button"
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-kw-text font-bold text-xs px-6 py-3 rounded-xl transition-all"
                >
                  Anuluj
                </button>
                <button 
                  type="submit"
                  className="bg-kw-primary hover:bg-kw-primary-hover text-white font-bold text-xs px-6 py-3 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <Save size={14} /> {testimonialModalMode === 'ADD' ? 'Dodaj opinię' : 'Zapisz zmiany'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
