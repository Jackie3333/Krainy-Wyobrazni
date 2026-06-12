import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { Phone, Mail, MapPin, Loader, AlertCircle, ExternalLink, Map as MapIcon } from 'lucide-react';

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mvzpljgk";

const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: '',
    date: '',
    location: '',
    kidsCount: '',
    kidsAge: '',
    message: '',
    website: '', 
    privacyConsent: false
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const topic = searchParams.get('topic');
    if (topic) {
      const validOccasions = ['urodziny', 'wesela', 'chrzciny', 'komunie', 'eventy', 'inne'];
      if (validOccasions.includes(topic)) {
        setFormData(prev => ({ ...prev, occasion: topic }));
      }
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, privacyConsent: e.target.checked }));
    if (e.target.checked && validationErrors['privacyConsent']) {
        setValidationErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors['privacyConsent'];
            return newErrors;
        });
    }
  };

  const validate = (): boolean => {
    const errors: { [key: string]: string } = {};
    if (!formData.message.trim()) errors['message'] = 'To pole jest wymagane.';
    if (!formData.privacyConsent) errors['privacyConsent'] = 'Musisz wyrazić zgodę, aby wysłać wiadomość.';
    if (!formData.email.trim() && !formData.phone.trim()) {
      errors['contactMethod'] = 'Podaj email lub telefon.';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website || !validate()) return;
    setStatus('submitting');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) navigate('/dziekuje');
      else setStatus('error');
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <>
      <SEO 
        title="Kontakt" 
        description="Skontaktuj się z nami, aby zarezerwować termin animacji dla dzieci w Warszawie. Zadzwoń lub napisz - odpowiadamy szybko!" 
        keywords="kontakt animator dla dzieci, rezerwacja animatora, animator Warszawa kontakt, wycena animacji dla dzieci, Krainy Wyobraźni kontakt"
        schema={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Krainy Wyobraźni - Animacje dla dzieci",
          "telephone": "+48666515777",
          "email": "krainywyobrazni@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Warszawa",
            "addressRegion": "mazowieckie",
            "addressCountry": "PL"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+48666515777",
            "contactType": "customer service"
          }
        }}
      />
      <PageHeader title="Kontakt" subtitle="Zadzwoń lub wypełnij formularz, aby otrzymać wycenę." />

      <section className="container mx-auto px-4 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="bg-kw-surface rounded-card p-8 border border-kw-border shadow-soft">
              <h2 className="text-2xl font-heading font-bold text-kw-primary mb-8">Dane kontaktowe</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-kw-accent-turquoise/20 rounded-2xl flex items-center justify-center text-kw-primary shrink-0"><Phone size={24} /></div>
                  <div>
                    <p className="text-[10px] text-kw-muted font-bold uppercase tracking-wider">Telefon</p>
                    <a href="tel:666515777" className="text-xl font-bold text-kw-text hover:text-kw-primary transition-colors">666 515 777</a>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-kw-accent-coral/20 rounded-2xl flex items-center justify-center text-kw-primary shrink-0"><Mail size={24} /></div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-kw-muted font-bold uppercase tracking-wider">Email</p>
                    <a href="mailto:krainywyobrazni@gmail.com" className="text-lg font-bold text-kw-text hover:text-kw-primary truncate block transition-colors">krainywyobrazni@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-kw-accent-yellow/20 rounded-2xl flex items-center justify-center text-kw-primary shrink-0"><MapPin size={24} /></div>
                  <div>
                    <p className="text-[10px] text-kw-muted font-bold uppercase tracking-wider">Gdzie działamy</p>
                    <p className="text-lg font-bold text-kw-text">Warszawa + 100km</p>
                  </div>
                </div>
              </div>
            </div>

            <a href="https://maps.app.goo.gl/PrvLqgzUrqw4MBxm6" target="_blank" rel="noopener noreferrer" className="group block bg-white rounded-card border border-kw-border shadow-soft hover:shadow-hover transition-all overflow-hidden">
              <div className="h-40 bg-kw-surface flex items-center justify-center relative"><MapIcon size={40} className="text-kw-primary group-hover:scale-110 transition-transform" /></div>
              <div className="p-6 text-center border-t border-kw-border">
                <p className="font-heading font-bold text-kw-primary mb-2">Zobacz naszą lokalizację</p>
                <div className="inline-flex items-center gap-2 text-sm text-kw-accent-blue font-bold">Otwórz Mapy Google <ExternalLink size={14} /></div>
              </div>
            </a>
          </div>

          <div className="bg-white rounded-[32px] p-6 md:p-10 shadow-xl border border-kw-border">
            <h2 className="text-2xl font-heading font-bold text-kw-primary mb-6">Zapytaj o termin</h2>
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <input type="text" name="website" value={formData.website} onChange={handleChange} style={{ display: 'none' }} tabIndex={-1} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Imię i nazwisko</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-kw-surface focus:border-kw-primary focus:ring-1 focus:ring-kw-primary outline-none transition-all" placeholder="np. Anna Kowalska" />
                </div>
                <div>
                  <label htmlFor="occasion" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Okazja</label>
                  <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-kw-surface focus:border-kw-primary focus:ring-1 focus:ring-kw-primary outline-none transition-all appearance-none">
                    <option value="">Wybierz okazję...</option>
                    <option value="urodziny">Urodziny</option>
                    <option value="wesela">Wesele</option>
                    <option value="chrzciny">Chrzciny</option>
                    <option value="komunie">Komunia</option>
                    <option value="eventy">Event Firmowy</option>
                    <option value="inne">Inne</option>
                  </select>
                </div>
              </div>

              <div className="p-5 bg-kw-surface rounded-2xl border border-kw-border space-y-4">
                <p className="text-[10px] text-kw-muted font-bold uppercase tracking-widest mb-2">Dane kontaktowe (min. jedno)</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-kw-text mb-2">Telefon</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-white outline-none focus:border-kw-primary" placeholder="600 000 000" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-kw-text mb-2">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-white outline-none focus:border-kw-primary" placeholder="twoj@email.pl" />
                  </div>
                </div>
                {validationErrors['contactMethod'] && <p className="text-red-500 text-[10px] font-bold mt-1">{validationErrors['contactMethod']}</p>}
              </div>

              {/* SEKJA DATA / DZIECI - KLUCZOWA POPRAWKA UKŁADU */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="date" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Data imprezy</label>
                  <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-kw-surface outline-none focus:border-kw-primary" />
                </div>
                <div>
                  <label htmlFor="kidsCount" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Liczba dzieci</label>
                  <input type="text" id="kidsCount" name="kidsCount" value={formData.kidsCount} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-kw-surface outline-none focus:border-kw-primary" placeholder="np. ok. 15" />
                </div>
                <div>
                  <label htmlFor="kidsAge" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Wiek dzieci</label>
                  <input type="text" id="kidsAge" name="kidsAge" value={formData.kidsAge} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-kw-surface outline-none focus:border-kw-primary" placeholder="np. 5-7 lat" />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Miejscowość</label>
                <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-kw-border bg-kw-surface outline-none focus:border-kw-primary" placeholder="np. Warszawa Wilanów" />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-kw-text mb-2 uppercase tracking-wide">Wiadomość *</label>
                <textarea id="message" name="message" rows={3} value={formData.message} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${validationErrors['message'] ? 'border-red-400' : 'border-kw-border'} bg-kw-surface outline-none focus:border-kw-primary resize-none`} placeholder="Opisz swoje potrzeby..."></textarea>
                {validationErrors['message'] && <p className="text-red-500 text-[10px] font-bold mt-1">{validationErrors['message']}</p>}
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="privacyConsent" 
                    checked={formData.privacyConsent} 
                    onChange={handleCheckboxChange} 
                    className={`mt-1 w-4 h-4 rounded text-kw-primary focus:ring-kw-primary transition-colors ${validationErrors['privacyConsent'] ? 'ring-2 ring-red-500 border-red-500' : 'border-gray-300'}`} 
                  />
                  <label htmlFor="privacyConsent" className={`text-[11px] leading-tight ${validationErrors['privacyConsent'] ? 'text-red-600' : 'text-kw-muted'}`}>
                    Wyrażam zgodę na przetwarzanie danych w celu wyceny. Zapoznałem/am się z <Link to="/polityka-prywatnosci" className="underline font-bold">polityką prywatności</Link>. <span className="text-red-500 font-bold text-xs">*</span>
                  </label>
                </div>
                {validationErrors['privacyConsent'] && (
                  <p className="text-red-500 text-[10px] font-bold ml-7">
                    {validationErrors['privacyConsent']}
                  </p>
                )}
              </div>

              <button type="submit" disabled={status === 'submitting'} className="w-full bg-kw-primary text-white font-heading font-bold py-4 rounded-xl shadow-lg hover:bg-kw-primary-hover transition-all active:scale-95 disabled:opacity-50 flex justify-center items-center gap-2">
                {status === 'submitting' ? <><Loader className="animate-spin" size={20} /> Wysyłanie...</> : 'Poproś o wycenę'}
              </button>
              {status === 'error' && <p className="text-red-500 text-center text-xs font-bold">Błąd wysyłania. Spróbuj ponownie lub zadzwoń.</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;