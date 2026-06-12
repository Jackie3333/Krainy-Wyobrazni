import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import SEO from '../components/SEO';
import { Calendar, User, ArrowLeft, ChevronRight } from 'lucide-react';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);
  
  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(setPost)
      .catch(() => navigate('/blog', { replace: true }));
  }, [slug, navigate]);

  if (!post) return null;

  return (
    <>
      <SEO 
        title={post.metaTitle || post.title} 
        description={post.metaDescription || ''} 
        ogType="article"
        schema={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.metaTitle || post.title,
          "author": {
            "@type": "Person",
            "name": "Wiktoria Dziewulska"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Krainy Wyobraźni"
          },
          "datePublished": post.publishedAt || post.createdAt,
          "description": post.metaDescription || '',
          "locationCreated": post.geoCity ? {
            "@type": "Place",
            "name": post.geoCity,
            "address": {
               "@type": "PostalAddress",
               "addressLocality": post.geoCity,
               "addressRegion": post.geoRegion
            }
          } : undefined
        }}
      />
      
      <article className="bg-[#FAF9F6] min-h-screen pb-24 relative">
        {post.bannerImage && (
           <div className="absolute top-0 left-0 w-full h-[50vh] md:h-[60vh] z-0">
              <img src={post.bannerImage} className="w-full h-full object-cover" alt={post.title} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#FAF9F6]"></div>
           </div>
        )}
        <div className={`container mx-auto px-4 relative z-10 max-w-4xl ${post.bannerImage ? 'pt-[40vh] md:pt-[45vh]' : 'pt-32'}`}>
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-bold text-kw-muted mb-6 uppercase tracking-wider">
            <Link to="/" className="hover:text-kw-primary transition-colors">Start</Link>
            <ChevronRight size={12} />
            <Link to="/blog" className="hover:text-kw-primary transition-colors">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-kw-primary">{post.title}</span>
          </div>

          {/* Content Card */}
          <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl border border-kw-border">
            <Link to="/blog" className="inline-flex items-center gap-2 text-kw-muted hover:text-kw-primary transition-colors text-sm font-bold mb-8">
              <ArrowLeft size={16} /> Wróć do listy artykułów
            </Link>

            <h1 className="text-3xl md:text-5xl font-heading font-bold text-kw-primary mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-kw-muted font-bold mb-12 pb-8 border-b border-kw-border">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-kw-primary/10 flex items-center justify-center text-kw-primary">
                  <User size={18} />
                </div>
                Wiktoria Dziewulska
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-kw-accent-turquoise/10 flex items-center justify-center text-kw-accent-turquoise">
                  <Calendar size={18} />
                </div>
                {new Date(post.publishedAt || post.createdAt).toLocaleDateString('pl-PL')}
              </div>
            </div>

            <div className="prose prose-lg prose-purple max-w-none text-kw-text">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>
            
            <div className="mt-16 pt-8 border-t border-kw-border text-center">
               <h3 className="text-2xl font-heading font-bold text-kw-primary mb-4">Szukasz profesjonalnych animatorów?</h3>
               <p className="text-kw-muted mb-6">Skontaktuj się z nami i stwórzmy razem niezapomniane wydarzenie!</p>
               <Link to="/kontakt" className="bg-kw-primary text-white hover:bg-kw-primary-hover shadow-lg px-8 py-4 rounded-btn text-lg inline-flex font-semibold transition-colors">
                 Napisz do nas
               </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default BlogPost;
