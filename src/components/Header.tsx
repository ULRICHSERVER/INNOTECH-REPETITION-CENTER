import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { NetworkStatusBadge } from './NetworkStatusBadge';
import { OfflineManagerComponent } from './OfflineManager';
import { 
  BookOpen, 
  Globe, 
  Menu, 
  X, 
  Download, 
  Wifi, 
  WifiOff, 
  UserCheck, 
  ChevronDown,
  Sparkles,
  Phone,
  Layers,
  Award
} from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate, lang, setLang }) => {
  const t = getTranslation(lang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showOfflineModal, setShowOfflineModal] = useState<boolean>(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallPWA = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted PWA installation');
        }
        setDeferredPrompt(null);
      });
    } else {
      alert(lang === 'en' 
        ? 'PWA installation is ready! Look for "Add to Home Screen" or the install icon in your browser address bar.' 
        : 'L\'installation PWA est prête ! Recherchez "Ajouter à l\'écran d\'accueil" dans les options de votre navigateur.');
    }
  };

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { 
      path: '/services', 
      label: t.nav.services,
      hasDropdown: true,
      dropdownItems: [
        { path: '/physical-repetition', label: t.nav.physicalRepetition },
        { path: '/online-repetition', label: t.nav.onlineRepetition }
      ]
    },
    { path: '/plans', label: t.nav.plans },
    { path: '/partnership', label: t.nav.partnership },
    { path: '/earnings', label: t.nav.earnings },
    { path: '/news', label: t.nav.news },
    { path: '/announcements', label: t.nav.announcements },
    { path: '/faq', label: t.nav.faq },
    { path: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#111827] border-b border-white/10 shadow-xl">
      {/* Top Banner Notice & Language/Offline Bar */}
      <div className="bg-[#0F172A] text-slate-300 text-xs py-2 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-3">
            <span className="font-semibold tracking-wide flex items-center gap-1.5 text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B700]" />
              {t.slogan}
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400 flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#18A558]" /> +237 670 000 111 / +237 690 000 222
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Offline Engine Status & Sync Badge */}
            <NetworkStatusBadge onClick={() => setShowOfflineModal(true)} />

            {/* Language Switcher */}
            <div className="flex items-center bg-[#1E293B] rounded-lg p-0.5 border border-white/10">
              <button
                id="btn-lang-en"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 text-xs rounded-md transition-colors ${
                  lang === 'en' ? 'bg-[#F5B700] text-[#111827] font-bold' : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                id="btn-lang-fr"
                onClick={() => setLang('fr')}
                className={`px-2 py-0.5 text-xs rounded-md transition-colors ${
                  lang === 'fr' ? 'bg-[#F5B700] text-[#111827] font-bold' : 'text-slate-300 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Name */}
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="brand-logo-container"
          >
            <div className="w-11 h-11 bg-[#123B6D] rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform border border-[#F5B700]/40">
              <BookOpen className="w-6 h-6 text-[#F5B700]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-xl text-white tracking-tight leading-none">
                  INNOTECH
                </span>
                <span className="bg-[#18A558] text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                  REPCEN
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase mt-0.5">
                REPETITION CENTER
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.path} className="relative group">
                    <button
                      onClick={() => {
                        navigate(link.path);
                        setServicesOpen(!servicesOpen);
                      }}
                      className={`px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors ${
                        currentPath.startsWith('/services') || currentPath.includes('repetition')
                          ? 'bg-[#123B6D]/40 text-[#F5B700] font-semibold border border-[#123B6D]'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                      <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform" />
                    </button>

                    <div className="absolute left-0 mt-1 w-56 bg-[#1E293B] rounded-xl shadow-2xl border border-white/10 py-2 hidden group-hover:block z-50">
                      {link.dropdownItems?.map((item) => (
                        <button
                          key={item.path}
                          onClick={() => navigate(item.path)}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
                            currentPath === item.path
                              ? 'bg-[#123B6D] text-[#F5B700] font-semibold'
                              : 'text-slate-200 hover:bg-white/5'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#123B6D] text-white font-semibold border border-[#F5B700]/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Header Action Buttons (CTA & Access) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Request Repetition CTA */}
            <button
              id="header-btn-request"
              onClick={() => navigate('/request-repetition')}
              className="bg-[#18A558] hover:bg-[#18A558]/80 text-white font-bold px-4 py-2 rounded-full text-xs shadow-lg shadow-[#18A558]/20 transition-all flex items-center gap-1.5 border border-white/10"
            >
              <Award className="w-4 h-4 text-[#F5B700]" />
              {t.nav.requestRepetition}
            </button>

            {/* Portal Login Access Dropdown */}
            <div className="relative">
              <button
                id="header-btn-portal"
                onClick={() => setPortalDropdownOpen(!portalDropdownOpen)}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-white font-bold px-4 py-2 rounded-full text-xs transition-all flex items-center gap-1.5 border border-[#F5B700]/30 shadow-md"
              >
                <UserCheck className="w-4 h-4 text-[#F5B700]" />
                {t.nav.accessPortal}
                <ChevronDown className="w-4 h-4 opacity-80" />
              </button>

              {portalDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#1E293B] rounded-xl shadow-2xl border border-white/10 py-2 z-50">
                  <div className="px-4 py-2 border-b border-white/10">
                    <p className="text-xs font-bold text-slate-400 uppercase">{t.common.noAccountNote}</p>
                  </div>
                  <button
                    onClick={() => {
                      setPortalDropdownOpen(false);
                      navigate('/parent');
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 font-medium flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#18A558]"></span>
                    {t.common.parent} Portal
                  </button>
                  <button
                    onClick={() => {
                      setPortalDropdownOpen(false);
                      navigate('/tutor');
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 font-medium flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#F5B700]"></span>
                    {t.common.tutor} Portal
                  </button>
                  <button
                    onClick={() => {
                      setPortalDropdownOpen(false);
                      navigate('/admin');
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 font-medium flex items-center gap-2 border-t border-white/10"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#123B6D]"></span>
                    Center {t.common.admin}
                  </button>
                  <button
                    onClick={() => {
                      setPortalDropdownOpen(false);
                      navigate('/superadmin');
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 font-medium flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    {t.common.superadmin}
                  </button>
                </div>
              )}
            </div>

            {/* Install App PWA button */}
            <button
              id="header-btn-install"
              onClick={handleInstallPWA}
              title={t.nav.installApp}
              className="bg-white/5 hover:bg-white/10 text-slate-200 p-2.5 rounded-full text-xs transition-colors border border-white/10 flex items-center justify-center"
            >
              <Download className="w-4 h-4 text-[#F5B700]" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={handleInstallPWA}
              className="bg-white/5 p-2 rounded-lg text-slate-200 border border-white/10 text-xs flex items-center gap-1 font-medium"
            >
              <Download className="w-3.5 h-3.5 text-[#F5B700]" />
              App
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:bg-white/10 focus:outline-hidden"
              id="btn-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#1E293B] px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <div key={link.path}>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(link.path);
                }}
                className={`w-full text-left px-4 py-2.5 text-base font-medium rounded-lg transition-colors ${
                  currentPath === link.path
                    ? 'bg-[#123B6D] text-white font-semibold'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>

              {link.hasDropdown && (
                <div className="pl-6 space-y-1 mt-1 border-l-2 border-[#123B6D]">
                  {link.dropdownItems?.map((subItem) => (
                    <button
                      key={subItem.path}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate(subItem.path);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${
                        currentPath === subItem.path
                          ? 'text-[#F5B700] font-bold bg-[#123B6D]/40'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      • {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-4 border-t border-white/10 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/request-repetition');
              }}
              className="w-full bg-[#18A558] text-white py-3 rounded-xl font-semibold text-center text-sm shadow-md"
            >
              {t.nav.requestRepetition}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/login');
              }}
              className="w-full bg-[#123B6D] text-white py-3 rounded-xl font-semibold text-center text-sm shadow-md border border-[#F5B700]/30"
            >
              {t.nav.accessPortal}
            </button>
          </div>
        </div>
      )}
      {/* OFFLINE MANAGER MODAL OVERLAY */}
      {showOfflineModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-6xl my-auto">
            <OfflineManagerComponent onClose={() => setShowOfflineModal(false)} />
          </div>
        </div>
      )}
    </header>
  );
};
