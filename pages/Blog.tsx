import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]);
  
  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(setPosts);
  }, []);

  return (
    <>
      <SEO 
        title="Blog i Poradnik" 
        description="Porady dla rodziców i organizatorów imprez. Jak zaplanować urodziny, animacje na wesele i dbać o bezpieczeństwo dzieci." 
        keywords="blog o animacjach, porady dla rodziców, nowosci"
      />
      
      <PageHeader 
        title="Poradnik Krainy Wyobraźni" 
        subtitle="Ekspercka wiedza o organizacji niezapomnianych i bezpiecznych wydarzeń dla dzieci." 
      />

      <section className="container mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-[32px] overflow-hidden border border-kw-border shadow-soft hover:shadow-xl transition-all duration-300 flex flex-col group">
              {post.bannerImage && (
                <div className="w-full h-48 md:h-56 relative overflow-hidden">
                  <Link to={`/blog/${post.slug}`}>
                    <img src={post.bannerImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={post.title} />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                  </Link>
                </div>
              )}
              <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10 -mt-8 bg-white/90 backdrop-blur-sm rounded-t-3xl shadow-[0_-10px_20px_rgba(255,255,255,0.8)]">
                <div className="flex items-center gap-4 text-xs text-kw-muted font-bold mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(post.publishedAt || post.createdAt).toLocaleDateString('pl-PL')}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    Wiktoria Dziewulska
                  </div>
                </div>
                
                <h2 className="text-xl font-heading font-bold text-kw-primary mb-3 line-clamp-2 group-hover:text-kw-primary-hover transition-colors">
                  <Link to={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>
                
                <p className="text-kw-text text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                  {post.metaDescription || post.content.replace(/<[^>]*>?/gm, '').replace(/&nbsp;/g, ' ').substring(0, 120) + '...'}
                </p>
                
                <Link 
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-kw-accent-blue font-bold text-sm hover:text-kw-primary transition-colors mt-auto"
                >
                  Czytaj dalej <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Blog;
