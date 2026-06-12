import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import { Loader } from 'lucide-react';

// Lazy loaded pages for performance code-splitting
const Home = lazy(() => import('./pages/Home.tsx'));
const Offer = lazy(() => import('./pages/Offer.tsx'));
const Workshops = lazy(() => import('./pages/Workshops.tsx'));
const Occasions = lazy(() => import('./pages/Occasions.tsx'));
const Gallery = lazy(() => import('./pages/Gallery.tsx'));
const Cooperation = lazy(() => import('./pages/Cooperation.tsx'));
const FAQ = lazy(() => import('./pages/FAQ.tsx'));
const Contact = lazy(() => import('./pages/Contact.tsx'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.tsx'));
const SOM = lazy(() => import('./pages/SOM.tsx'));
const ThankYou = lazy(() => import('./pages/ThankYou.tsx'));
const FacePainting = lazy(() => import('./pages/FacePainting.tsx'));
const Blog = lazy(() => import('./pages/Blog.tsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.tsx'));
const AdminPanel = lazy(() => import('./pages/AdminPanel.tsx'));

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-kw-bg">
    <div className="flex flex-col items-center gap-4">
      <Loader className="w-10 h-10 text-kw-primary animate-spin" />
      <p className="text-kw-primary font-heading font-semibold">Ładowanie Krain Wyobraźni...</p>
    </div>
  </div>
);

const MainLayout = () => (
  <Layout>
    <Outlet />
  </Layout>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/admin" element={<AdminPanel />} />
            
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/oferta" element={<Offer />} />
              <Route path="/warsztaty" element={<Workshops />} />
              <Route path="/okazje" element={<Occasions />} />
              <Route path="/galeria" element={<Gallery />} />
              <Route path="/wspolpraca" element={<Cooperation />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/kontakt" element={<Contact />} />
              <Route path="/polityka-prywatnosci" element={<PrivacyPolicy />} />
              <Route path="/standardy-ochrony-maloletnich" element={<SOM />} />
              <Route path="/dziekuje" element={<ThankYou />} />
              <Route path="/facepainting" element={<FacePainting />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
            </Route>
          </Routes>
        </Suspense>
    </BrowserRouter>
  );
};

export default App;