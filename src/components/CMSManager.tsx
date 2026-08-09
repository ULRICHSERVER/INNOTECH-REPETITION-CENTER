import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Megaphone, 
  HelpCircle, 
  Globe, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  Star, 
  Save, 
  X, 
  Search, 
  Tag, 
  Sparkles,
  Layout,
  Image as ImageIcon
} from 'lucide-react';
import { 
  NewsItem, 
  NewsCategory, 
  AnnouncementItem, 
  AnnouncementType, 
  AnnouncementPriority, 
  FAQItem, 
  FAQCategory, 
  PublicPageInfo, 
  CMSStatus, 
  CMSLanguage 
} from '../types';
import { AdvertisementWizard } from './AdvertisementWizard';

export const CMSManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'news' | 'announcements' | 'faqs' | 'pages' | 'advertisements'>('news');

  // --- NEWS STATE ---
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [newsFilterStatus, setNewsFilterStatus] = useState<string>('All');
  const [newsFilterLang, setNewsFilterLang] = useState<string>('all');
  const [newsSearch, setNewsSearch] = useState('');
  const [editingNews, setEditingNews] = useState<Partial<NewsItem> | null>(null);

  // --- ANNOUNCEMENT STATE ---
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [ancFilterPriority, setAncFilterPriority] = useState<string>('All');
  const [editingAnc, setEditingAnc] = useState<Partial<AnnouncementItem> | null>(null);

  // --- FAQ STATE ---
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [faqFilterCategory, setFaqFilterCategory] = useState<string>('All');
  const [editingFaq, setEditingFaq] = useState<Partial<FAQItem> | null>(null);

  // --- PUBLIC PAGES STATE ---
  const [publicPages, setPublicPages] = useState<PublicPageInfo[]>([]);
  const [editingPage, setEditingPage] = useState<Partial<PublicPageInfo> | null>(null);

  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [loading, setLoading] = useState(false);

  // Load Data
  const fetchNews = () => {
    fetch('/api/cms/news')
      .then((res) => res.json())
      .then((data) => { if (Array.isArray(data)) setNewsList(data); })
      .catch(console.error);
  };

  const fetchAnnouncements = () => {
    fetch('/api/cms/announcements')
      .then((res) => res.json())
      .then((data) => { if (Array.isArray(data)) setAnnouncements(data); })
      .catch(console.error);
  };

  const fetchFaqs = () => {
    fetch('/api/cms/faqs')
      .then((res) => res.json())
      .then((data) => { if (Array.isArray(data)) setFaqs(data); })
      .catch(console.error);
  };

  const fetchPublicPages = () => {
    fetch('/api/cms/public-pages')
      .then((res) => res.json())
      .then((data) => { if (Array.isArray(data)) setPublicPages(data); })
      .catch(console.error);
  };

  useEffect(() => {
    fetchNews();
    fetchAnnouncements();
    fetchFaqs();
    fetchPublicPages();
  }, []);

  const showMsg = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3500);
  };

  // --- NEWS HANDLERS ---
  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNews || !editingNews.title) return;

    try {
      setLoading(true);
      const isEdit = !!editingNews.id;
      const url = isEdit ? `/api/cms/news/${editingNews.id}` : '/api/cms/news';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingNews)
      });

      if (res.ok) {
        showMsg(`News article ${isEdit ? 'updated' : 'published'} successfully!`);
        setEditingNews(null);
        fetchNews();
      } else {
        showMsg('Failed to save news article', 'error');
      }
    } catch (err) {
      showMsg('Network error saving news article', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news article?')) return;
    try {
      const res = await fetch(`/api/cms/news/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showMsg('Article deleted.');
        fetchNews();
      }
    } catch (err) {
      showMsg('Failed to delete article', 'error');
    }
  };

  // --- ANNOUNCEMENT HANDLERS ---
  const handleSaveAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAnc || !editingAnc.title) return;

    try {
      setLoading(true);
      const isEdit = !!editingAnc.id;
      const url = isEdit ? `/api/cms/announcements/${editingAnc.id}` : '/api/cms/announcements';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingAnc)
      });

      if (res.ok) {
        showMsg(`Center Announcement ${isEdit ? 'updated' : 'created'} successfully!`);
        setEditingAnc(null);
        fetchAnnouncements();
      } else {
        showMsg('Failed to save announcement', 'error');
      }
    } catch (err) {
      showMsg('Error saving announcement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (!confirm('Delete this announcement?')) return;
    try {
      const res = await fetch(`/api/cms/announcements/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showMsg('Announcement removed.');
        fetchAnnouncements();
      }
    } catch (err) {
      showMsg('Failed to delete announcement', 'error');
    }
  };

  // --- FAQ HANDLERS ---
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq || !editingFaq.question) return;

    try {
      setLoading(true);
      const isEdit = !!editingFaq.id;
      const url = isEdit ? `/api/cms/faqs/${editingFaq.id}` : '/api/cms/faqs';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingFaq)
      });

      if (res.ok) {
        showMsg(`FAQ ${isEdit ? 'updated' : 'created'}!`);
        setEditingFaq(null);
        fetchFaqs();
      }
    } catch (err) {
      showMsg('Failed to save FAQ', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!confirm('Delete this FAQ entry?')) return;
    try {
      const res = await fetch(`/api/cms/faqs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showMsg('FAQ deleted.');
        fetchFaqs();
      }
    } catch (err) {
      showMsg('Failed to delete FAQ', 'error');
    }
  };

  // --- PUBLIC PAGES HANDLER ---
  const handleSavePublicPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage || !editingPage.sectionKey) return;

    try {
      setLoading(true);
      const res = await fetch('/api/cms/public-pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingPage)
      });

      if (res.ok) {
        showMsg(`Public section "${editingPage.sectionKey}" updated!`);
        setEditingPage(null);
        fetchPublicPages();
      }
    } catch (err) {
      showMsg('Failed to update public page information', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Filtered lists
  const filteredNews = newsList.filter((n) => {
    if (newsFilterStatus !== 'All' && n.status !== newsFilterStatus) return false;
    if (newsFilterLang !== 'all' && n.language !== 'all' && n.language !== newsFilterLang) return false;
    if (newsSearch) {
      const q = newsSearch.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.category.toLowerCase().includes(q);
    }
    return true;
  });

  const filteredAnnouncements = announcements.filter((a) => {
    if (ancFilterPriority !== 'All' && a.priority !== ancFilterPriority) return false;
    return true;
  });

  const filteredFaqs = faqs.filter((f) => {
    if (faqFilterCategory !== 'All' && f.category !== faqFilterCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6 text-xs text-white">
      {/* Header Banner */}
      <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F5B700]" />
            <h1 className="text-base font-heading font-extrabold text-white">
              Content Management System (CMS) Hub
            </h1>
          </div>
          <p className="text-slate-300 text-xs mt-1">
            SuperAdmin & Center Admin content suite: News, Center Announcements, Configurable FAQ, and Code-free Public Pages Information.
          </p>
        </div>

        {message && (
          <div className={`px-4 py-2 rounded-2xl border font-bold flex items-center gap-2 animate-in fade-in ${
            message.type === 'success' ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-rose-950 border-rose-500 text-rose-300'
          }`}>
            <CheckCircle2 className="w-4 h-4" /> {message.text}
          </div>
        )}
      </div>

      {/* Main Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('news')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'news'
              ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md'
              : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <FileText className="w-4 h-4 text-emerald-400" /> News & Articles ({newsList.length})
        </button>

        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'announcements'
              ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md'
              : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Megaphone className="w-4 h-4 text-amber-400" /> Center Announcements ({announcements.length})
        </button>

        <button
          onClick={() => setActiveTab('faqs')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'faqs'
              ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md'
              : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-sky-400" /> FAQ Configurator ({faqs.length})
        </button>

        <button
          onClick={() => setActiveTab('pages')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'pages'
              ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md'
              : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Layout className="w-4 h-4 text-purple-400" /> Public Page Info ({publicPages.length})
        </button>

        <button
          onClick={() => setActiveTab('advertisements')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'advertisements'
              ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md'
              : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Megaphone className="w-4 h-4 text-blue-400 animate-pulse" /> Ad Campaign Wizard
        </button>
      </div>

      {/* ======================================================== */}
      {/* TAB 1: NEWS, ARTICLES, TIPS, PROMOTIONS                  */}
      {/* ======================================================== */}
      {activeTab === 'news' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {/* Search */}
              <div className="relative flex-1 md:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={newsSearch}
                  onChange={(e) => setNewsSearch(e.target.value)}
                  placeholder="Search articles & tips..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500"
                />
              </div>

              {/* Status Filter */}
              <select
                value={newsFilterStatus}
                onChange={(e) => setNewsFilterStatus(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 font-bold"
              >
                <option value="All">All Statuses</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Archived">Archived</option>
              </select>

              {/* Language Filter */}
              <select
                value={newsFilterLang}
                onChange={(e) => setNewsFilterLang(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 font-bold"
              >
                <option value="all">All Languages</option>
                <option value="en">English (EN)</option>
                <option value="fr">French (FR)</option>
              </select>
            </div>

            <button
              onClick={() =>
                setEditingNews({
                  title: '',
                  subtitle: '',
                  image: '',
                  content: '',
                  category: 'News',
                  author: 'Super Admin',
                  date: new Date().toISOString().split('T')[0],
                  status: 'Published',
                  featured: false,
                  language: 'all'
                })
              }
              className="bg-[#18A558] hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-500 shadow-md cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" /> Create New Article / Tip
            </button>
          </div>

          {/* Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((n) => (
              <div
                key={n.id}
                className="bg-[#1E293B] border border-white/10 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between relative group"
              >
                {/* Article Header Image */}
                <div className="h-40 relative bg-slate-900 overflow-hidden">
                  <img
                    src={n.image || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop'}
                    alt={n.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                    <span className="bg-slate-900/90 backdrop-blur-xs text-amber-300 border border-amber-400/30 font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      {n.category}
                    </span>
                    {n.featured && (
                      <span className="bg-[#F5B700] text-slate-950 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" /> Featured
                      </span>
                    )}
                  </div>

                  <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-md uppercase">
                    Lang: {n.language}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1">
                      <span>By {n.author}</span>
                      <span>{n.date}</span>
                    </div>
                    <h3 className="font-heading font-extrabold text-sm text-white line-clamp-2">{n.title}</h3>
                    {n.subtitle && <p className="text-slate-400 text-[11px] line-clamp-2 mt-1">{n.subtitle}</p>}
                    <p className="text-slate-300 text-xs line-clamp-3 mt-2 leading-relaxed">{n.content}</p>
                  </div>

                  {/* Status & Actions */}
                  <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[11px]">
                    <span
                      className={`font-mono font-bold px-2 py-0.5 rounded-md text-[10px] ${
                        n.status === 'Published'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                          : n.status === 'Draft'
                          ? 'bg-slate-800 text-slate-400 border border-white/10'
                          : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {n.status}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingNews(n)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-1.5 rounded-lg border border-white/10 cursor-pointer"
                        title="Edit Article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteNews(n.id)}
                        className="bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 p-1.5 rounded-lg border border-white/10 cursor-pointer"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: CENTER ANNOUNCEMENTS & EMERGENCY NOTICES           */}
      {/* ======================================================== */}
      {activeTab === 'announcements' && (
        <div className="space-y-4">
          <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-slate-300 font-bold">Filter Priority:</span>
              <select
                value={ancFilterPriority}
                onChange={(e) => setAncFilterPriority(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 font-bold"
              >
                <option value="All">All Priorities</option>
                <option value="Normal">Normal</option>
                <option value="Important">Important</option>
                <option value="Urgent">Urgent</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>

            <button
              onClick={() =>
                setEditingAnc({
                  title: '',
                  content: '',
                  type: 'Important center message',
                  priority: 'Normal',
                  status: 'Published',
                  language: 'all',
                  author: 'Center Administration'
                })
              }
              className="bg-[#18A558] hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-500 shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Center Announcement
            </button>
          </div>

          <div className="space-y-3">
            {filteredAnnouncements.map((a) => {
              const isUrgent = a.priority === 'Urgent' || a.priority === 'Emergency';
              return (
                <div
                  key={a.id}
                  className={`p-5 rounded-3xl border transition-all space-y-3 shadow-xl relative ${
                    a.priority === 'Emergency'
                      ? 'bg-rose-950/80 border-rose-500 shadow-rose-900/20 animate-pulse'
                      : a.priority === 'Urgent'
                      ? 'bg-amber-950/80 border-amber-500 shadow-amber-900/20'
                      : 'bg-[#1E293B] border-white/10'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2">
                      {isUrgent ? (
                        <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
                      ) : (
                        <Megaphone className="w-5 h-5 text-amber-400 shrink-0" />
                      )}
                      <div>
                        <h3 className="font-heading font-extrabold text-sm text-white flex items-center gap-2">
                          {a.title}
                          <span
                            className={`text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                              a.priority === 'Emergency'
                                ? 'bg-rose-600 text-white border-rose-300'
                                : a.priority === 'Urgent'
                                ? 'bg-amber-500 text-slate-950 border-amber-200'
                                : a.priority === 'Important'
                                ? 'bg-sky-600 text-white border-sky-300'
                                : 'bg-slate-800 text-slate-300 border-white/10'
                            }`}
                          >
                            Priority: {a.priority}
                          </span>
                        </h3>
                        <p className="text-[10px] text-slate-400 font-mono">
                          Type: {a.type} • Author: {a.author} • Target Lang: {a.language}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 self-end sm:self-auto">
                      <button
                        onClick={() => setEditingAnc(a)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-1.5 rounded-lg border border-white/10 cursor-pointer"
                        title="Edit Announcement"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteAnnouncement(a.id)}
                        className="bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 p-1.5 rounded-lg border border-white/10 cursor-pointer"
                        title="Delete Announcement"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-slate-200 text-xs leading-relaxed bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                    {a.content}
                  </p>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono pt-1">
                    <span>
                      Active Window: {a.startDate || 'Immediate'} to {a.endDate || 'Indefinite'}
                    </span>
                    <span>Status: {a.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 3: FAQ CONFIGURATOR                                  */}
      {/* ======================================================== */}
      {activeTab === 'faqs' && (
        <div className="space-y-4">
          <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-slate-300 font-bold">Category:</span>
              <select
                value={faqFilterCategory}
                onChange={(e) => setFaqFilterCategory(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 font-bold"
              >
                <option value="All">All Categories</option>
                <option value="General">General</option>
                <option value="Enrollment">Enrollment</option>
                <option value="Payments & Pricing">Payments & Pricing</option>
                <option value="Tutors & Classes">Tutors & Classes</option>
                <option value="Schedule">Schedule</option>
                <option value="Technical">Technical</option>
              </select>
            </div>

            <button
              onClick={() =>
                setEditingFaq({
                  question: '',
                  answer: '',
                  category: 'General',
                  language: 'all',
                  status: 'Published',
                  displayOrder: faqs.length + 1
                })
              }
              className="bg-[#18A558] hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-500 shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add FAQ Entry
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFaqs.map((f) => (
              <div
                key={f.id}
                className="bg-[#1E293B] border border-white/10 p-5 rounded-3xl space-y-3 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="bg-sky-950 text-sky-300 border border-sky-500/30 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                      {f.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Order: #{f.displayOrder} • Lang: {f.language}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-sm text-white flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    {f.question}
                  </h3>

                  <p className="text-slate-300 text-xs mt-2 leading-relaxed bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                    {f.answer}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[10px]">
                  <span className="text-emerald-400 font-bold font-mono">{f.status}</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setEditingFaq(f)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-1.5 rounded-lg border border-white/10 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteFaq(f.id)}
                      className="bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 p-1.5 rounded-lg border border-white/10 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 4: PUBLIC PAGES & INFORMATION EDITOR                 */}
      {/* ======================================================== */}
      {activeTab === 'pages' && (
        <div className="space-y-4">
          <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 flex justify-between items-center">
            <div>
              <h2 className="text-sm font-heading font-extrabold text-white">Public Information Manager</h2>
              <p className="text-xs text-slate-400">Update Hero Banner, Center About info, Operating Hours, and Contacts without touching source code.</p>
            </div>
            <button
              onClick={() =>
                setEditingPage({
                  sectionKey: 'hero_banner',
                  title: 'New Section Title',
                  subtitle: '',
                  content: '',
                  language: 'all'
                })
              }
              className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-purple-400 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Custom Section
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publicPages.map((page) => (
              <div key={page.id} className="bg-[#1E293B] border border-white/10 p-6 rounded-3xl space-y-4 shadow-xl flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="bg-purple-950 text-purple-300 font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-purple-500/30">
                      Key: {page.sectionKey}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Updated: {page.updatedAt.split(' ')[0]}</span>
                  </div>

                  <h3 className="font-heading font-extrabold text-sm text-white">{page.title}</h3>
                  {page.subtitle && <p className="text-amber-300 font-semibold text-xs">{page.subtitle}</p>}
                  <p className="text-slate-300 text-xs leading-relaxed bg-slate-900/80 p-3 rounded-2xl border border-white/5 line-clamp-4">
                    {page.content}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-mono">By {page.updatedBy}</span>
                  <button
                    onClick={() => setEditingPage(page)}
                    className="bg-[#123B6D] hover:bg-sky-800 text-white font-bold px-3 py-1.5 rounded-xl border border-sky-400/30 flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#F5B700]" /> Edit Content
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 1: EDIT NEWS ITEM                                   */}
      {/* ======================================================== */}
      {editingNews && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-heading font-extrabold text-base text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                {editingNews.id ? 'Edit Article / Tip' : 'Publish New Article / Educational Tip'}
              </h3>
              <button onClick={() => setEditingNews(null)} className="text-slate-400 hover:text-white font-bold text-lg cursor-pointer">×</button>
            </div>

            <form onSubmit={handleSaveNews} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={editingNews.title || ''}
                    onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Subtitle / Summary</label>
                  <input
                    type="text"
                    value={editingNews.subtitle || ''}
                    onChange={(e) => setEditingNews({ ...editingNews, subtitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={editingNews.category || 'News'}
                    onChange={(e) => setEditingNews({ ...editingNews, category: e.target.value as NewsCategory })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-amber-300 font-bold"
                  >
                    <option value="News">News</option>
                    <option value="Article">Article</option>
                    <option value="Update">Update</option>
                    <option value="Tip">Tip</option>
                    <option value="Educational">Educational</option>
                    <option value="Promotion">Promotion</option>
                    <option value="Center Announcement">Center Announcement</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Status</label>
                  <select
                    value={editingNews.status || 'Published'}
                    onChange={(e) => setEditingNews({ ...editingNews, status: e.target.value as CMSStatus })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-emerald-400 font-bold"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Language Scope</label>
                  <select
                    value={editingNews.language || 'all'}
                    onChange={(e) => setEditingNews({ ...editingNews, language: e.target.value as CMSLanguage })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-sky-400 font-bold"
                  >
                    <option value="all">All (Multilingual)</option>
                    <option value="en">English Only</option>
                    <option value="fr">French Only</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={editingNews.image || ''}
                  onChange={(e) => setEditingNews({ ...editingNews, image: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Article Content *</label>
                <textarea
                  rows={6}
                  required
                  value={editingNews.content || ''}
                  onChange={(e) => setEditingNews({ ...editingNews, content: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-900 border border-white/10 text-white leading-relaxed focus:outline-none focus:border-[#18A558]"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-300">
                  <input
                    type="checkbox"
                    checked={editingNews.featured || false}
                    onChange={(e) => setEditingNews({ ...editingNews, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#F5B700] rounded"
                  />
                  Mark as Featured Content (Highlighted on Public Landing)
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingNews(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: EDIT ANNOUNCEMENT                                */}
      {/* ======================================================== */}
      {editingAnc && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-xl w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-heading font-extrabold text-base text-white flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-amber-400" />
                {editingAnc.id ? 'Edit Announcement' : 'New Center Announcement'}
              </h3>
              <button onClick={() => setEditingAnc(null)} className="text-slate-400 hover:text-white font-bold text-lg cursor-pointer">×</button>
            </div>

            <form onSubmit={handleSaveAnnouncement} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editingAnc.title || ''}
                  onChange={(e) => setEditingAnc({ ...editingAnc, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Type</label>
                  <select
                    value={editingAnc.type || 'Important center message'}
                    onChange={(e) => setEditingAnc({ ...editingAnc, type: e.target.value as AnnouncementType })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-amber-300 font-bold"
                  >
                    <option value="Holiday schedule">Holiday schedule</option>
                    <option value="New service">New service</option>
                    <option value="Temporary closure">Temporary closure</option>
                    <option value="Payment reminder">Payment reminder</option>
                    <option value="Important center message">Important center message</option>
                    <option value="New plan">New plan</option>
                    <option value="New partnership">New partnership</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Priority Tier</label>
                  <select
                    value={editingAnc.priority || 'Normal'}
                    onChange={(e) => setEditingAnc({ ...editingAnc, priority: e.target.value as AnnouncementPriority })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-rose-400 font-extrabold"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Important">Important</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Emergency">Emergency</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Announcement Message *</label>
                <textarea
                  rows={4}
                  required
                  value={editingAnc.content || ''}
                  onChange={(e) => setEditingAnc({ ...editingAnc, content: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-900 border border-white/10 text-white leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={editingAnc.startDate || ''}
                    onChange={(e) => setEditingAnc({ ...editingAnc, startDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">End Date</label>
                  <input
                    type="date"
                    value={editingAnc.endDate || ''}
                    onChange={(e) => setEditingAnc({ ...editingAnc, endDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingAnc(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: EDIT FAQ ITEM                                    */}
      {/* ======================================================== */}
      {editingFaq && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-heading font-extrabold text-base text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-sky-400" />
                {editingFaq.id ? 'Edit FAQ Entry' : 'New FAQ Entry'}
              </h3>
              <button onClick={() => setEditingFaq(null)} className="text-slate-400 hover:text-white font-bold text-lg cursor-pointer">×</button>
            </div>

            <form onSubmit={handleSaveFaq} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={editingFaq.question || ''}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={editingFaq.answer || ''}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-900 border border-white/10 text-white leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={editingFaq.category || 'General'}
                    onChange={(e) => setEditingFaq({ ...editingFaq, category: e.target.value as FAQCategory })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-sky-300 font-bold"
                  >
                    <option value="General">General</option>
                    <option value="Enrollment">Enrollment</option>
                    <option value="Payments & Pricing">Payments & Pricing</option>
                    <option value="Tutors & Classes">Tutors & Classes</option>
                    <option value="Schedule">Schedule</option>
                    <option value="Technical">Technical</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={editingFaq.displayOrder || 1}
                    onChange={(e) => setEditingFaq({ ...editingFaq, displayOrder: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingFaq(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: EDIT PUBLIC PAGE INFO                            */}
      {/* ======================================================== */}
      {editingPage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-xl w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-heading font-extrabold text-base text-white flex items-center gap-2">
                <Layout className="w-5 h-5 text-purple-400" />
                Edit Public Section: {editingPage.sectionKey}
              </h3>
              <button onClick={() => setEditingPage(null)} className="text-slate-400 hover:text-white font-bold text-lg cursor-pointer">×</button>
            </div>

            <form onSubmit={handleSavePublicPage} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Section Key Name *</label>
                <input
                  type="text"
                  required
                  value={editingPage.sectionKey || ''}
                  onChange={(e) => setEditingPage({ ...editingPage, sectionKey: e.target.value })}
                  placeholder="e.g. hero_banner, about_center, contact_info"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-purple-300 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editingPage.title || ''}
                  onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Subtitle / Highlight Slogan</label>
                <input
                  type="text"
                  value={editingPage.subtitle || ''}
                  onChange={(e) => setEditingPage({ ...editingPage, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-amber-300"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Content Body *</label>
                <textarea
                  rows={5}
                  required
                  value={editingPage.content || ''}
                  onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-900 border border-white/10 text-white leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Banner Image URL</label>
                <input
                  type="url"
                  value={editingPage.bannerImage || ''}
                  onChange={(e) => setEditingPage({ ...editingPage, bannerImage: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-[11px]"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingPage(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save Section
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 5: ADVERTISEMENT WIZARD & CAMPAIGNS                 */}
      {/* ======================================================== */}
      {activeTab === 'advertisements' && (
        <div className="space-y-4">
          <AdvertisementWizard />
        </div>
      )}
    </div>
  );
};
