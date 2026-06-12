import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { CheckCircle, Home } from 'lucide-react';

const ThankYou: React.FC = () => {
  return (
    <>
      <SEO 
        title="Dziękujemy" 
        description="Dziękujemy za wysłanie wiadomości do Krain Wyobraźni." 
        keywords="dziękujemy, kontakt"
      />
      <PageHeader 
        title="Dziękujemy!" 
        subtitle="Twoja wiadomość została wysłana pomyślnie." 
      />

      <section className="container mx-auto px-4 pb-20 text-center">
        <div className="bg-white rounded-card p-10 md:p-16 border border-kw-border shadow-soft max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-24 h-24 bg-kw-accent-turquoise/20 rounded-2xl flex items-center justify-center text-kw-accent-turquoise mb-6 shadow-sm">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-kw-primary mb-4">Wiadomość dotarła do Krainy Wyobraźni</h2>
          <p className="text-kw-muted text-lg mb-8 leading-relaxed">
            Nasz zespół zapozna się z Twoim zapytaniem i skontaktuje się najszybciej jak to możliwe (zazwyczaj w ciągu 24h).
          </p>
          <Link to="/" className="btn btn-primary">
            <Home size={20} className="mr-2" />
            Wróć na stronę główną
          </Link>
        </div>
      </section>
    </>
  );
};

export default ThankYou;