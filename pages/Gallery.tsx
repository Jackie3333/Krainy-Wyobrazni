import React, { useState, useEffect, useMemo, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

// Typ danych zdjęcia
export type GalleryItem = {
  src: string;
  category: string;
};

// Pełna lista zdjęć z przypisanymi kategoriami
export const galleryData: GalleryItem[] = [
  // Eksperymenty
  { src: 'https://i.imgur.com/2OvYMBm.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/4m4E3m5.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/me1Ljq2.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/8CnN2FJ.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/b3IQsnR.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/dst2wIG.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/vjkm4u0.jpeg', category: 'Eksperymenty' },
  { src: 'https://i.imgur.com/C9t20Cf.jpeg', category: 'Eksperymenty' },

  // Suchy Lód (Eksperymenty z suchym lodem)
  { src: 'https://i.imgur.com/j87VfSt.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/TMu1he9.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/fdaHBx0.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/qWOwQdC.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/mzL34hk.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/nbhKAwx.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/sy36zKA.jpeg', category: 'Suchy Lód' },
  { src: 'https://i.imgur.com/IdPrDU1.jpeg', category: 'Suchy Lód' },

  // Mydełka
  { src: 'https://i.imgur.com/KPOYgXN.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/epLVkt2.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/v2XBJAI.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/rH8O1nz.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/JPDf9eQ.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/eXQxf3A.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/dKLmn79.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/YWGu09O.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/NvGbUoh.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/q8aDcsq.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/gPT8R0u.jpeg', category: 'Mydełka' },
  { src: 'https://i.imgur.com/w5ZVeLm.jpeg', category: 'Mydełka' },

  // Slime
  { src: 'https://i.imgur.com/qYKRb2O.jpeg', category: 'Slime' },
  { src: 'https://i.imgur.com/na78PRE.jpeg', category: 'Slime' },
  { src: 'https://i.imgur.com/Yx61ONz.jpeg', category: 'Slime' },
  { src: 'https://i.imgur.com/7ktzn2U.jpeg', category: 'Slime' },
  { src: 'https://i.imgur.com/At4653C.jpeg', category: 'Slime' },
  { src: 'https://i.imgur.com/hX5eie3.jpeg', category: 'Slime' },
  { src: 'https://i.imgur.com/Lpx3HN0.jpeg', category: 'Slime' },

  // Zamykanie w bańce
  { src: 'https://i.imgur.com/cXgyFGE.jpeg', category: 'Zamykanie w Bańce' },
  { src: 'https://i.imgur.com/X8SVLKj.jpeg', category: 'Zamykanie w Bańce' },
  { src: 'https://i.imgur.com/uktBgI3.jpeg', category: 'Zamykanie w Bańce' },
  { src: 'https://i.imgur.com/Psgjuwu.jpeg', category: 'Zamykanie w Bańce' },
  { src: 'https://i.imgur.com/AZDMiTX.jpeg', category: 'Zamykanie w Bańce' },
  { src: 'https://i.imgur.com/ik6bSCn.jpeg', category: 'Zamykanie w Bańce' },

  // Malowanie ciała
  { src: 'https://i.imgur.com/JYear9r.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/TKEkyeH.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/TWYp2l2.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/vUVIVCT.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/iki7nIF.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/B1qylrG.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/dPqp2vT.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/SONvTdH.jpeg', category: 'Malowanie Ciała' },
  { src: 'https://i.imgur.com/eCfig8P.jpeg', category: 'Malowanie Ciała' },

  // Tatuaże brokatowe
  { src: 'https://i.imgur.com/zKQk2PM.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/FiGQJns.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/Xwfg2wR.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/3uer5By.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/fQvOinv.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/8brozjA.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/i0c3pOs.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/KAa0VhU.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/TS4j20l.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/6uRXzMe.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/u8yKgvb.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/QgDsXlK.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/ChjEtxg.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/r0G6b0D.jpeg', category: 'Tatuaże' },
  { src: 'https://i.imgur.com/sUGYYWB.jpeg', category: 'Tatuaże' },

  // Zabawy ruchowe
  { src: 'https://i.imgur.com/AZKAwAE.jpeg', category: 'Zabawy Ruchowe' },
  { src: 'https://i.imgur.com/6QTThmb.jpeg', category: 'Zabawy Ruchowe' },
  { src: 'https://i.imgur.com/GZObVi3.jpeg', category: 'Zabawy Ruchowe' },
  { src: 'https://i.imgur.com/JyU27uW.jpeg', category: 'Zabawy Ruchowe' },
  { src: 'https://i.imgur.com/wlIIAWX.jpeg', category: 'Zabawy Ruchowe' },
  { src: 'https://i.imgur.com/ugplNNO.jpeg', category: 'Zabawy Ruchowe' },

  // Słomki konstrukcyjne
  { src: 'https://i.imgur.com/bQE10wN.jpeg', category: 'Słomki konstrukcyjne' },
  { src: 'https://i.imgur.com/uVLFRAy.jpeg', category: 'Słomki konstrukcyjne' },
  { src: 'https://i.imgur.com/e3j9asC.jpeg', category: 'Słomki konstrukcyjne' },
  { src: 'https://i.imgur.com/LuUhFlw.jpeg', category: 'Słomki konstrukcyjne' },
  { src: 'https://i.imgur.com/snmkpgd.jpeg', category: 'Słomki konstrukcyjne' },
  { src: 'https://i.imgur.com/MJUwi4L.jpeg', category: 'Słomki konstrukcyjne' },

  // Skręcanie baloników
  { src: 'https://i.imgur.com/tmdgWKG.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/gmYhKeC.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/z9xsQW2.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/UmtL6W3.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/2hz1IM4.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/9uUiO1z.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/QMC9uCl.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/tBRQQXM.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/p4qhcec.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/duUDqUy.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/InRWPm9.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/cFkcupG.jpeg', category: 'Balony' },
  { src: 'https://i.imgur.com/38dlnX4.jpeg', category: 'Balony' },

  // Malowanie buziek
  { src: 'https://i.imgur.com/Nl0Sohe.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/bDrttfn.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/jIuckjt.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/rfnM8vv.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/GXQj8xY.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/0g1Vvnq.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/PLRYGAm.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/cHPL2H5.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/4ZckVCu.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/rwee8iK.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/e7mqNtw.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/yXLUZUe.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/QUZLmkD.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/BVE5OG5.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/NQMXaBq.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/gKYjfEd.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/8ZI7sYf.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/P4RUGRv.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/oeB3Mzs.jpeg', category: 'Malowanie Buziek' },
  { src: 'https://i.imgur.com/OCxbcHq.jpeg', category: 'Malowanie Buziek' },

  // Bańki XXL
  { src: 'https://i.imgur.com/M2bOhP0.jpeg', category: 'Bańki XXL' },
  { src: 'https://i.imgur.com/GEKJkTI.jpeg', category: 'Bańki XXL' },
  { src: 'https://i.imgur.com/aoePLvo.jpeg', category: 'Bańki XXL' },
  { src: 'https://i.imgur.com/Or6ixhh.jpeg', category: 'Bańki XXL' },
  { src: 'https://i.imgur.com/vYEw21z.jpeg', category: 'Bańki XXL' },
  { src: 'https://i.imgur.com/KwQZ15C.jpeg', category: 'Bańki XXL' },
  { src: 'https://i.imgur.com/7b7mB5a.jpeg', category: 'Bańki XXL' },

  // Plastyczne
  { src: 'https://i.imgur.com/ghrdjBQ.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/MVALobj.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/ewaflsC.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/hNciujs.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/ZfF54UY.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/4cPtdzQ.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/gauhZq3.jpeg', category: 'Plastyczne' },
  { src: 'https://i.imgur.com/rbIotsK.jpeg', category: 'Plastyczne' },
];

// Funkcja tasująca (Fisher-Yates)
const shuffleArray = (array: GalleryItem[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const Gallery: React.FC = () => {
  const [numColumns, setNumColumns] = useState(1);
  const [activeCategory, setActiveCategory] = useState('Wszystkie');
  const [currentGalleryData, setCurrentGalleryData] = useState<GalleryItem[]>(galleryData);
  const [shuffledAllImages, setShuffledAllImages] = useState<GalleryItem[]>([]);
  
  // Zmiana: przechowujemy indeks zamiast URL
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  // Refs dla obsługi dotyku
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Pobranie konfiguracji dynamicznej
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/settings/gallery-config');
        if (res.ok) {
          const data = await res.json();
          if (data.items && Array.isArray(data.items)) {
            setCurrentGalleryData(data.items);
          }
        }
      } catch (e) {
        console.error('Błąd pobierania galerii uśmiechów', e);
      }
    };
    fetchGallery();
  }, []);

  // Wyciąganie unikalnych kategorii do filtra
  const categories = useMemo(() => {
    return ['Wszystkie', ...Array.from(new Set(currentGalleryData.map(item => item.category)))];
  }, [currentGalleryData]);

  // Inicjalizacja: Tasowanie zdjęć i deduplikacja dla widoku "Wszystkie"
  useEffect(() => {
    // Deduplikacja: w widoku "Wszystkie" chcemy pokazać zdjęcie tylko raz.
    const uniqueImages = currentGalleryData.filter((item, index, self) =>
      index === self.findIndex((t) => t.src === item.src)
    );
    
    // Sortowanie według specyficznych wymagań:
    // 1. Suchy Lód
    // 2. Eksperymenty
    // 3. Zamykanie w Bańce
    // 4. Malowanie Buziek
    // 5. Bańki XXL
    const priorityCategories = ['Suchy Lód', 'Eksperymenty', 'Zamykanie w Bańce', 'Malowanie Buziek', 'Bańki XXL'];
    const priorityImages: GalleryItem[] = [];
    let remainingImages = [...uniqueImages];

    priorityCategories.forEach(cat => {
        const foundIndex = remainingImages.findIndex(img => img.category === cat);
        if (foundIndex !== -1) {
            priorityImages.push(remainingImages[foundIndex]);
            remainingImages.splice(foundIndex, 1);
        }
    });
    
    // Resztę przetasuj
    const shuffledRemaining = shuffleArray(remainingImages);

    // Połącz priorytety z resztą
    setShuffledAllImages([...priorityImages, ...shuffledRemaining]);
  }, [currentGalleryData]);

  // Obsługa responsywności kolumn
  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) setNumColumns(3);
      else if (window.innerWidth >= 768) setNumColumns(2);
      else setNumColumns(1);
    };
    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  // Filtrowanie zdjęć
  const displayedImages = useMemo(() => {
    if (activeCategory === 'Wszystkie') {
      return shuffledAllImages;
    }
    return currentGalleryData.filter(item => item.category === activeCategory);
  }, [activeCategory, shuffledAllImages, currentGalleryData]);

  // Podział na kolumny
  const columns = useMemo(() => {
    const cols = Array.from({ length: numColumns }, () => [] as GalleryItem[]);
    displayedImages.forEach((img, i) => {
      cols[i % numColumns].push(img);
    });
    return cols;
  }, [numColumns, displayedImages]);


  // --- LOGIKA LIGHTBOXA ---

  const goToNext = (e?: React.MouseEvent | KeyboardEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => 
      prev !== null ? (prev + 1) % displayedImages.length : null
    );
  };

  const goToPrev = (e?: React.MouseEvent | KeyboardEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => 
      prev !== null ? (prev - 1 + displayedImages.length) % displayedImages.length : null
    );
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  // Obsługa klawiatury
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, displayedImages]);

  // Obsługa dotyku (Swipe)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(distance) > minSwipeDistance) {
      if (distance > 0) {
        goToNext(); // Swipe w lewo -> następne
      } else {
        goToPrev(); // Swipe w prawo -> poprzednie
      }
    }
  };

  return (
    <>
      <SEO 
        title="Galeria uśmiechów" 
        description="Zobacz zdjęcia z realizacji Krain Wyobraźni. Uśmiechnięte dzieci to nasza najlepsza wizytówka. Animacje, warsztaty, urodziny." 
        keywords="galeria animacji dla dzieci, zdjęcia z urodzin dla dzieci, realizacje Krainy Wyobraźni, pokazy baniek zdjęcia, malowanie twarzy zdjęcia"
      />
      <PageHeader 
        title="Galeria uśmiechów" 
        subtitle="Zobacz jak bawimy się podczas naszych animacji. Radość dzieci jest dla nas najważniejsza!" 
      />

      <section className="container mx-auto px-4 pb-20">
        {/* Pasek Filtrów */}
        <div className="mb-10 overflow-x-auto pb-4 no-scrollbar">
          <div className="flex gap-3 justify-start md:justify-center min-w-max px-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                   setActiveCategory(category);
                   setLightboxIndex(null); // Zamknij lightbox przy zmianie kategorii
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-kw-primary text-white border-kw-primary shadow-md transform scale-105'
                    : 'bg-white text-kw-muted border-kw-border hover:border-kw-primary hover:text-kw-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Zdjęć */}
        <div className="flex gap-6 items-start min-h-[500px]">
          {columns.map((colImages, colIndex) => (
            <div key={colIndex} className="flex-1 flex flex-col gap-6">
              {colImages.map((item, imgIndex) => {
                 // Znajdź rzeczywisty indeks w tablicy displayedImages
                 const actualIndex = displayedImages.indexOf(item);
                 return (
                    <div 
                      key={`${item.src}-${actualIndex}`} 
                      className="relative group overflow-hidden rounded-card shadow-soft bg-kw-surface border border-kw-border p-2 hover:-translate-y-1 transition-transform duration-300 cursor-zoom-in animate-fade-in-up"
                      onClick={() => setLightboxIndex(actualIndex)}
                      style={{ animationDelay: `${imgIndex * 50}ms` }}
                    >
                      <img 
                        src={item.src} 
                        alt={`Animacje: ${item.category}`} 
                        className="w-full h-auto rounded-xl block transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-2 bg-kw-primary/60 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4 text-center backdrop-blur-[2px]">
                        <ZoomIn size={32} className="mb-2 transform scale-75 group-hover:scale-100 transition-transform" />
                        <span className="font-heading font-bold text-lg mb-1">{item.category}</span>
                      </div>
                    </div>
                 );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && displayedImages[lightboxIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-200" 
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Zamknij */}
          <button 
            className="absolute top-4 right-4 text-white hover:text-kw-accent-yellow transition-colors z-[60]" 
            onClick={closeLightbox}
          >
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
              <X size={32} />
            </div>
          </button>

          {/* Nawigacja - Lewo (tylko desktop/tablet) */}
          <button
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-[60] w-14 h-14 bg-black/30 rounded-full items-center justify-center hover:bg-black/50 transition-all border border-white/10"
            onClick={goToPrev}
            aria-label="Poprzednie zdjęcie"
          >
            <ChevronLeft size={36} />
          </button>

          {/* Obraz */}
          <div className="relative max-w-6xl w-full flex items-center justify-center h-full p-4" onClick={(e) => e.stopPropagation()}>
            <img 
              src={displayedImages[lightboxIndex].src} 
              alt={`Powiększone zdjęcie: ${displayedImages[lightboxIndex].category}`} 
              className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl border-2 border-white/20 object-contain select-none"
            />
            
            {/* Licznik zdjęć */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-bold border border-white/10 pointer-events-none">
                {lightboxIndex + 1} / {displayedImages.length}
            </div>
          </div>

          {/* Nawigacja - Prawo (tylko desktop/tablet) */}
          <button
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-[60] w-14 h-14 bg-black/30 rounded-full items-center justify-center hover:bg-black/50 transition-all border border-white/10"
            onClick={goToNext}
            aria-label="Następne zdjęcie"
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </>
  );
};

export default Gallery;