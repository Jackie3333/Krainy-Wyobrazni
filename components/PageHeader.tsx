import React from 'react';
import { Link } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  bgColorClass?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, bgColorClass = "bg-kw-surface" }) => {
  return (
    <div className={`py-12 md:py-20 px-4 text-center ${bgColorClass} mb-8 rounded-b-[40px] shadow-sm relative overflow-hidden`}>
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-kw-accent-yellow/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-kw-accent-blue/10 rounded-full translate-x-1/3 translate-y-1/3 blur-2xl"></div>
      
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Breadcrumbs */}
        <div className="text-xs md:text-sm font-bold text-kw-muted uppercase tracking-wider mb-2">
          <Link to="/" className="hover:text-kw-primary transition-colors">Start</Link>
          <span className="mx-2">/</span>
          <span className="text-kw-primary">{title}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-heading font-bold text-kw-primary mb-4">{title}</h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-kw-muted max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;