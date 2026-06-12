import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  schema?: Record<string, any>;
}

const defaultKeywords = "animacje dla dzieci Warszawa, animator dla dzieci Mińsk Mazowiecki, urodziny dla dzieci Warszawa, animator na wesele mazowieckie, pokazy baniek XXL, eksperymenty dla dzieci, organizacja imprez dla dzieci, atrakcje dla dzieci Otwock, mobilny animator Warszawa, animator Piaseczno, animacje dla dzieci Wołomin, zabawy ruchowe dla dzieci, animator Legionowo, animacje na komunię, atrakcje dla dzieci Sulejówek, Krainy Wyobraźni animacje, animator Pruszków, animator Józefów, warsztaty dla dzieci mazowieckie, animator z dojazdem";
const defaultImage = "https://static.oferteo.pl/images/portfolio/6572900/256px_s/1723417388161-1723417387890_avatar.jpg";
const siteUrl = "https://krainywyobrazni.pl";

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords = defaultKeywords,
  ogImage = defaultImage,
  ogType = 'website',
  schema
}) => {
  const location = useLocation();
  const currentUrl = `${siteUrl}${location.pathname}`;

  useEffect(() => {
    const fullTitle = `${title} | Krainy Wyobraźni`;
    document.title = fullTitle;

    const setMetaTag = (attrName: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    // Open Graph & Twitter
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('name', 'twitter:image', ogImage);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('name', 'twitter:card', 'summary_large_image');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // JSON-LD Schema
    if (schema) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    } else {
      const script = document.querySelector('script[type="application/ld+json"]');
      if (script) {
        script.remove();
      }
    }
  }, [title, description, keywords, ogImage, ogType, currentUrl, schema]);

  return null;
};

export default SEO;