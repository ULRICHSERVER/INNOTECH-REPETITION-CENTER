import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { PhysicalRepetition } from './pages/PhysicalRepetition';
import { OnlineRepetition } from './pages/OnlineRepetition';
import { Plans } from './pages/Plans';
import { Partnership } from './pages/Partnership';
import { Earnings } from './pages/Earnings';
import { News } from './pages/News';
import { Announcements } from './pages/Announcements';
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import { RequestRepetition } from './pages/RequestRepetition';
import { Login } from './pages/Login';

// Portals
import { ParentPortal } from './portals/ParentPortal';
import { TutorPortal } from './portals/TutorPortal';
import { AdminPortal } from './portals/AdminPortal';
import { SuperAdminPortal } from './portals/SuperAdminPortal';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Register PWA service worker foundation
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').then(
        (reg) => console.log('PWA ServiceWorker registered with scope: ', reg.scope),
        (err) => console.log('ServiceWorker registration failed: ', err)
      );
    }
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
      case '/home':
      case '/index.php':
        return <Home navigate={navigate} lang={lang} />;
      case '/about':
      case '/about.php':
        return <About navigate={navigate} lang={lang} />;
      case '/services':
      case '/services.php':
        return <Services navigate={navigate} lang={lang} />;
      case '/physical-repetition':
      case '/physical-repetition.php':
        return <PhysicalRepetition navigate={navigate} lang={lang} />;
      case '/online-repetition':
      case '/online-repetition.php':
        return <OnlineRepetition navigate={navigate} lang={lang} />;
      case '/plans':
      case '/plans.php':
        return <Plans navigate={navigate} lang={lang} />;
      case '/partnership':
      case '/partnership.php':
        return <Partnership navigate={navigate} lang={lang} />;
      case '/earnings':
      case '/earnings.php':
        return <Earnings navigate={navigate} lang={lang} />;
      case '/news':
      case '/news.php':
        return <News navigate={navigate} lang={lang} />;
      case '/announcements':
      case '/announcements.php':
        return <Announcements navigate={navigate} lang={lang} />;
      case '/faq':
      case '/faq.php':
        return <FAQ navigate={navigate} lang={lang} />;
      case '/contact':
      case '/contact.php':
        return <Contact navigate={navigate} lang={lang} />;
      case '/request-repetition':
      case '/request-repetition.php':
        return <RequestRepetition navigate={navigate} lang={lang} />;
      case '/login':
      case '/login.php':
        return <Login navigate={navigate} lang={lang} />;
      
      // Portals
      case '/parent':
        return <ParentPortal navigate={navigate} lang={lang} />;
      case '/tutor':
        return <TutorPortal navigate={navigate} lang={lang} />;
      case '/admin':
        return <AdminPortal navigate={navigate} lang={lang} />;
      case '/superadmin':
        return <SuperAdminPortal navigate={navigate} lang={lang} />;

      default:
        return <Home navigate={navigate} lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#111827] text-[#F8FAFC] font-body selection:bg-[#F5B700] selection:text-[#111827]">
      <Header currentPath={currentPath} navigate={navigate} lang={lang} setLang={setLang} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer navigate={navigate} lang={lang} />
    </div>
  );
}
