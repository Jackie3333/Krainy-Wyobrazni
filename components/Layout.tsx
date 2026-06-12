import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, FileText, Instagram, Facebook, Youtube, Mail, Send } from 'lucide-react';
import { NavLink } from '../types.ts';

const navLinks: NavLink[] = [
  { path: '/', label: 'Start' },
  { path: '/oferta', label: 'Oferta' },
  { path: '/warsztaty', label: 'Warsztaty' },
  { path: '/okazje', label: 'Okazje' },
  { path: '/galeria', label: 'Galeria uśmiechów' },
  { path: '/wspolpraca', label: 'Współpraca' },
  { path: '/blog', label: 'Blog' },
  { path: '/faq', label: 'FAQ' },
];

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hiddenPages, setHiddenPages] = useState<string[]>([]);
  const [pageNames, setPageNames] = useState<Record<string, string>>({});
  const location = useLocation();

  useEffect(() => {
    fetch('/api/settings/hidden-pages')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setHiddenPages(data);
        }
      })
      .catch(err => console.error('Błąd pobierania ukrytych podstron:', err));

    fetch('/api/settings/page-names')
      .then(res => res.json())
      .then(data => {
        if (data && typeof data === 'object') {
          setPageNames(data);
        }
      })
      .catch(err => console.error('Błąd pobierania nazw podstron:', err));
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const getPageLabel = (path: string, defaultLabel: string) => {
    return pageNames[path] || defaultLabel;
  };

  const visibleNavLinks = navLinks
    .filter(link => !hiddenPages.includes(link.path))
    .map(link => ({
      ...link,
      label: getPageLabel(link.path, link.label)
    }));

  const isContactHidden = hiddenPages.includes('/kontakt');
  
  // Detect if current path or starts-with relationship is hidden
  const isCurrentPageHidden = hiddenPages.some(hp => {
    if (hp === '/') return false;
    return location.pathname === hp || location.pathname.startsWith(hp + '/');
  });

  return (
    <div className="flex flex-col min-h-screen font-sans text-kw-text">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-kw-surface border-b border-kw-border shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 md:gap-3 shrink-0 min-w-0" onClick={closeMenu}>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0">
               <img 
                src="https://static.oferteo.pl/images/portfolio/6572900/256px_s/1723417388161-1723417387890_avatar.jpg" 
                alt="Logo Krainy Wyobraźni" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-heading font-bold text-kw-primary text-base sm:text-lg md:text-xl truncate">Krainy Wyobraźni</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            {visibleNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-heading font-medium text-sm xl:text-base transition-colors hover:text-kw-primary-hover whitespace-nowrap ${
                  location.pathname === link.path ? 'text-kw-primary underline underline-offset-4' : 'text-kw-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <a 
              href="tel:666515777"
              className="flex items-center gap-2 text-kw-primary hover:text-kw-primary-hover transition-colors p-2"
              title="Zadzwoń do nas"
            >
              <Phone size={22} className="shrink-0" />
              <span className="hidden xl:inline font-bold">666 515 777</span>
            </a>
            {!isContactHidden && (
              <Link 
                to="/kontakt" 
                className="hidden sm:block bg-kw-primary text-white px-4 md:px-6 py-2.5 rounded-2xl font-bold shadow-md hover:bg-kw-primary-hover transition-all text-sm whitespace-nowrap"
              >
                Kontakt
              </Link>
            )}

            <button 
              className="lg:hidden p-2 text-kw-primary bg-kw-surface border border-kw-border rounded-xl shadow-sm hover:bg-white transition-colors"
              onClick={toggleMenu}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-kw-surface border-b border-kw-border shadow-2xl p-6 flex flex-col gap-2 animate-in slide-in-from-top-5">
            {visibleNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`text-lg font-heading font-medium py-3 px-4 rounded-xl transition-colors ${
                  location.pathname === link.path ? 'bg-kw-primary text-white shadow-md' : 'text-kw-text hover:bg-kw-border/30'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {!isContactHidden && (
              <Link 
                to="/kontakt"
                onClick={closeMenu}
                className="mt-2 text-lg font-heading font-bold py-4 px-4 bg-kw-accent-turquoise text-kw-text rounded-xl text-center shadow-sm"
              >
                Napisz do nas
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {isCurrentPageHidden ? (
          <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
            <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-xl border border-kw-border max-w-2xl flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-6 animate-pulse">
                <X size={32} />
              </div>
              <h1 className="text-3xl font-heading font-bold text-kw-primary mb-4">
                Ta sekcja jest tymczasowo niedostępna
              </h1>
              <p className="text-kw-muted text-base leading-relaxed mb-8">
                Przepraszamy, ta strona została tymczasowo ukryta przez administratora. Zapraszamy do kontaktu lub powrotu na stronę główną!
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link 
                  to="/" 
                  className="bg-kw-primary text-white px-8 py-3.5 rounded-2xl font-bold shadow-md hover:bg-kw-primary-hover transition-all inline-flex items-center gap-2"
                >
                  Strona główna
                </Link>
                {!isContactHidden && (
                  <Link 
                    to="/kontakt" 
                    className="border-2 border-kw-primary text-kw-primary px-8 py-3 rounded-2xl font-bold hover:bg-kw-primary/5 transition-all inline-flex items-center gap-2"
                  >
                    Skontaktuj się ze mną
                  </Link>
                )}
              </div>
            </div>
          </div>
        ) : (
          children
        )}
      </main>

      {/* Footer */}
      <footer className="bg-kw-surface mt-auto pt-12 pb-24 md:pb-12 border-t border-kw-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-8">
            <div className="col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-kw-border shrink-0">
                   <img 
                    src="https://static.oferteo.pl/images/portfolio/6572900/256px_s/1723417388161-1723417387890_avatar.jpg" 
                    alt="Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading font-bold text-xl text-kw-primary">Krainy Wyobraźni</h3>
              </div>
              <p className="text-kw-muted text-sm mb-6 leading-relaxed">
                Tworzymy niezapomniane chwile dla najmłodszych. Profesjonalne animacje na urodziny, wesela i eventy firmowe.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://share.google/DfGJDf9Zc0BzmOBWZ" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-kw-border rounded-xl flex items-center justify-center text-kw-primary hover:bg-kw-primary hover:text-white transition-all shadow-sm"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://share.google/wI0HGfCX5CtJulViz" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-kw-border rounded-xl flex items-center justify-center text-kw-primary hover:bg-kw-primary hover:text-white transition-all shadow-sm"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://youtube.com/@krainywyobrazni?si=l_9NbMBj_U1yF2Ir" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-kw-border rounded-xl flex items-center justify-center text-kw-primary hover:bg-kw-primary hover:text-white transition-all shadow-sm"
                  aria-label="YouTube"
                >
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-heading font-bold text-kw-text mb-4">Oferta</h4>
              <ul className="space-y-3 text-sm text-kw-muted font-medium">
                {!hiddenPages.includes('/okazje') && <li><Link to="/okazje" className="hover:text-kw-primary transition-colors">{getPageLabel('/okazje', 'Okazje')}</Link></li>}
                {!hiddenPages.includes('/oferta') && <li><Link to="/oferta" className="hover:text-kw-primary transition-colors">{getPageLabel('/oferta', 'Pakiety animacyjne')}</Link></li>}
                {!hiddenPages.includes('/warsztaty') && <li><Link to="/warsztaty" className="hover:text-kw-primary transition-colors">{getPageLabel('/warsztaty', 'Warsztaty kreatywne')}</Link></li>}
                {!hiddenPages.includes('/facepainting') && <li><Link to="/facepainting" className="hover:text-kw-primary transition-colors">{getPageLabel('/facepainting', 'Profesjonalny facepainting')}</Link></li>}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-kw-text mb-4">Firma</h4>
              <ul className="space-y-3 text-sm text-kw-muted font-medium">
                {!hiddenPages.includes('/wspolpraca') && <li><Link to="/wspolpraca" className="hover:text-kw-primary transition-colors">{getPageLabel('/wspolpraca', 'Współpraca')}</Link></li>}
                {!hiddenPages.includes('/blog') && <li><Link to="/blog" className="hover:text-kw-primary transition-colors">{getPageLabel('/blog', 'Blog / Poradnik')}</Link></li>}
                {!hiddenPages.includes('/faq') && <li><Link to="/faq" className="hover:text-kw-primary transition-colors">{getPageLabel('/faq', 'FAQ')}</Link></li>}
                <li><Link to="/polityka-prywatnosci" className="hover:text-kw-primary transition-colors">Prywatność</Link></li>
                <li><Link to="/standardy-ochrony-maloletnich" className="hover:text-kw-primary transition-colors">Standardy Ochrony Małoletnich</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-kw-text mb-4">Kontakt</h4>
              <ul className="space-y-4 text-sm text-kw-muted">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-kw-primary/5 flex items-center justify-center text-kw-primary shrink-0">
                    <Phone size={14} />
                  </div>
                  <span className="font-bold">666 515 777</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-kw-primary/5 flex items-center justify-center text-kw-primary shrink-0">
                    <Mail size={14} />
                  </div>
                  <span className="truncate font-bold">krainywyobrazni@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-kw-border pt-6 text-center text-[10px] md:text-xs text-kw-muted uppercase tracking-widest font-bold">
            &copy; {new Date().getFullYear()} Krainy Wyobraźni. Wszystkie prawa zastrzeżone.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-kw-surface border-t border-kw-border shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-3 lg:hidden z-50 flex gap-3">
        <a 
          href="tel:666515777" 
          className="flex-1 bg-kw-primary text-white font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform"
        >
          <Phone size={20} className="shrink-0" />
          Zadzwoń
        </a>
        {!isContactHidden && (
          <Link 
            to="/kontakt"
            className="flex-[1.4] bg-white border-2 border-kw-primary text-kw-primary font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform text-[11px] min-[375px]:text-xs sm:text-sm overflow-hidden"
          >
            <Send size={18} className="shrink-0" />
            Wyślij wiadomość
          </Link>
        )}
      </div>
    </div>
  );
};

export default Layout;