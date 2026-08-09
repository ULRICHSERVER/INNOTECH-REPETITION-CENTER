import React, { useState, useEffect } from 'react';
import {
  Megaphone,
  Image as ImageIcon,
  FileText,
  Link as LinkIcon,
  Video,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Calendar,
  Globe,
  Tag,
  Clock,
  Layers,
  Target,
  BarChart3,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  Pause,
  Play,
  Copy,
  Layout,
  MousePointer,
  MapPin,
  X,
  AlertCircle,
  Filter,
  Search,
  Check
} from 'lucide-react';
import {
  Advertisement,
  AdCategory,
  AdType,
  AdPlacement,
  AdTargetAudience,
  AdStatus
} from '../types';
import { PlacementConfigComponent } from './PlacementConfig';

interface AdvertisementWizardProps {
  onAdCreated?: (ad: Advertisement) => void;
  onClose?: () => void;
  initialMode?: 'wizard' | 'manager' | 'placement_config';
}

export const AdvertisementWizard: React.FC<AdvertisementWizardProps> = ({
  onAdCreated,
  onClose,
  initialMode = 'manager'
}) => {
  const [mode, setMode] = useState<'manager' | 'wizard' | 'placement_config'>(initialMode);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // --- ADS MANAGER STATE ---
  const [adsList, setAdsList] = useState<Advertisement[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [previewAd, setPreviewAd] = useState<Advertisement | null>(null);

  // --- WIZARD FORM STATE ---
  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<AdCategory>('Academic Repetition');
  const [placement, setPlacement] = useState<AdPlacement>('HeaderBanner');
  const [targetAudience, setTargetAudience] = useState<AdTargetAudience>('All');
  const [adType, setAdType] = useState<AdType>('Flyer');
  const [status, setStatus] = useState<AdStatus>('Active');

  // Dynamic Type Fields
  const [flyerUrl, setFlyerUrl] = useState<string>('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '4:5'>('16:9');
  const [headline, setHeadline] = useState<string>('');
  const [subheadline, setSubheadline] = useState<string>('');
  const [bodyText, setBodyText] = useState<string>('');
  const [bulletPoints, setBulletPoints] = useState<string[]>(['Key benefit 1', 'Key benefit 2']);
  
  const [actionUrl, setActionUrl] = useState<string>('/online-repetition');
  const [actionText, setActionText] = useState<string>('Learn More');
  const [isExternalLink, setIsExternalLink] = useState<boolean>(false);
  const [buttonIcon, setButtonIcon] = useState<string>('Arrow');
  
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [videoThumbnail, setVideoThumbnail] = useState<string>('');
  
  const [pollQuestion, setPollQuestion] = useState<string>('Which subject needs most repetition support?');
  const [pollOptions, setPollOptions] = useState<string[]>(['Mathematics', 'Physics', 'Chemistry', 'Biology']);
  const [selectedPollOption, setSelectedPollOption] = useState<number | null>(null);

  // Design & Targeting
  const [themeColor, setThemeColor] = useState<string>('#2563eb');
  const [bgGradient, setBgGradient] = useState<string>('from-blue-600 to-indigo-800');
  const [badgeTag, setBadgeTag] = useState<string>('Special Offer');
  
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().substring(0, 10));
  const [endDate, setEndDate] = useState<string>('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Featured'>('High');
  const [language, setLanguage] = useState<'all' | 'en' | 'fr'>('all');
  const [targetCities, setTargetCities] = useState<string[]>(['Douala', 'Yaoundé']);

  // Load Ads List
  const fetchAds = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/advertisements');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setAdsList(data);
      }
    } catch (err) {
      console.error('Failed to load advertisements:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, []);

  const showMsg = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  // Preset Colors & Gradients
  const presetGradients = [
    { name: 'Royal Blue', class: 'from-blue-600 to-indigo-800', color: '#2563eb' },
    { name: 'Emerald Growth', class: 'from-emerald-600 to-teal-800', color: '#059669' },
    { name: 'Purple Passion', class: 'from-purple-600 to-pink-700', color: '#7c3aed' },
    { name: 'Sunset Amber', class: 'from-amber-500 to-red-600', color: '#d97706' },
    { name: 'Dark Luxury', class: 'from-slate-800 to-slate-950', color: '#0f172a' },
  ];

  const availableCities = ['Douala', 'Yaoundé', 'Buea', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua', 'Ngaoundéré', 'Online'];

  const toggleCity = (city: string) => {
    if (targetCities.includes(city)) {
      setTargetCities(targetCities.filter((c) => c !== city));
    } else {
      setTargetCities([...targetCities, city]);
    }
  };

  const addBulletPoint = () => {
    setBulletPoints([...bulletPoints, 'New point']);
  };

  const removeBulletPoint = (index: number) => {
    setBulletPoints(bulletPoints.filter((_, i) => i !== index));
  };

  const updateBulletPoint = (index: number, val: string) => {
    const updated = [...bulletPoints];
    updated[index] = val;
    setBulletPoints(updated);
  };

  const addPollOption = () => {
    if (pollOptions.length < 6) {
      setPollOptions([...pollOptions, `Option ${pollOptions.length + 1}`]);
    }
  };

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index));
    }
  };

  const updatePollOption = (index: number, val: string) => {
    const updated = [...pollOptions];
    updated[index] = val;
    setPollOptions(updated);
  };

  // Preset Sample Image Flyers
  const sampleFlyers = [
    { title: 'Classroom Study', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80' },
    { title: 'STEM & Tech', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Online Learning', url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Library & Books', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80' }
  ];

  const resetForm = () => {
    setTitle('');
    setCategory('Academic Repetition');
    setPlacement('HeaderBanner');
    setTargetAudience('All');
    setAdType('Flyer');
    setStatus('Active');
    setHeadline('');
    setSubheadline('');
    setBodyText('');
    setBulletPoints(['Past questions and solutions included', 'Customized small group sessions']);
    setActionUrl('/online-repetition');
    setActionText('Enroll Now');
    setIsExternalLink(false);
    setButtonIcon('Arrow');
    setFlyerUrl('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80');
    setAspectRatio('16:9');
    setVideoUrl('');
    setVideoThumbnail('');
    setPollQuestion('Which subject needs most repetition support?');
    setPollOptions(['Mathematics', 'Physics', 'Chemistry', 'Biology']);
    setThemeColor('#2563eb');
    setBgGradient('from-blue-600 to-indigo-800');
    setBadgeTag('Special Offer');
    setStartDate(new Date().toISOString().substring(0, 10));
    setEndDate('');
    setPriority('High');
    setLanguage('all');
    setTargetCities(['Douala', 'Yaoundé']);
    setCurrentStep(1);
  };

  const handleCreateAd = async () => {
    if (!title.trim()) {
      showMsg('Please provide an advertisement campaign title.', 'error');
      return;
    }

    setLoading(true);
    const newAdData = {
      title,
      category,
      type: adType,
      placement,
      targetAudience,
      status,
      flyerUrl: adType === 'Flyer' ? flyerUrl : undefined,
      aspectRatio: adType === 'Flyer' ? aspectRatio : undefined,
      headline: headline || title,
      subheadline,
      bodyText,
      bulletPoints: bulletPoints.filter((b) => b.trim().length > 0),
      actionUrl,
      actionText,
      isExternalLink,
      buttonIcon,
      videoUrl: adType === 'Video' ? videoUrl : undefined,
      videoThumbnail: adType === 'Video' ? videoThumbnail : undefined,
      pollQuestion: adType === 'Interactive' ? pollQuestion : undefined,
      pollOptions: adType === 'Interactive' ? pollOptions : undefined,
      themeColor,
      bgGradient,
      badgeTag,
      startDate,
      endDate: endDate || undefined,
      priority,
      language,
      targetCities
    };

    try {
      const res = await fetch('/api/advertisements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAdData)
      });

      if (res.ok) {
        const result = await res.json();
        showMsg('Advertisement created and published successfully!', 'success');
        if (onAdCreated && result.advertisement) {
          onAdCreated(result.advertisement);
        }
        await fetchAds();
        setMode('manager');
        resetForm();
      } else {
        const errData = await res.json();
        showMsg(errData.message || 'Failed to create advertisement', 'error');
      }
    } catch (err) {
      showMsg('Network error while creating advertisement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (ad: Advertisement) => {
    const nextStatus = ad.status === 'Active' ? 'Paused' : 'Active';
    try {
      const res = await fetch(`/api/advertisements/${ad.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        showMsg(`Advertisement status updated to ${nextStatus}`, 'success');
        fetchAds();
      }
    } catch (err) {
      showMsg('Failed to update status', 'error');
    }
  };

  const handleDeleteAd = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this advertisement campaign?')) return;
    try {
      const res = await fetch(`/api/advertisements/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showMsg('Advertisement deleted', 'success');
        fetchAds();
      }
    } catch (err) {
      showMsg('Failed to delete ad', 'error');
    }
  };

  const handleAdClick = async (ad: Advertisement) => {
    try {
      await fetch(`/api/advertisements/${ad.id}/click`, { method: 'POST' });
    } catch (e) {
      // ignore
    }
    if (ad.actionUrl) {
      if (ad.isExternalLink) {
        window.open(ad.actionUrl, '_blank');
      } else {
        window.location.href = ad.actionUrl;
      }
    }
  };

  // Filtered Ads List for Manager
  const filteredAds = adsList.filter((ad) => {
    const matchesSearch =
      ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ad.headline && ad.headline.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || ad.category === selectedCategory;
    const matchesType = selectedType === 'All' || ad.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || ad.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesType && matchesStatus;
  });

  // Calculate Metrics
  const totalImpressions = adsList.reduce((acc, curr) => acc + (curr.impressionsCount || 0), 0);
  const totalClicks = adsList.reduce((acc, curr) => acc + (curr.clicksCount || 0), 0);
  const avgCTR = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(1) : '0.0';

  return (
    <div className="w-full bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden min-h-[680px]">
      {/* Top Navigation Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Advertisement Campaign Studio
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                v2.4
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Create, configure dynamic ad types, target parents & tutors, and track analytics.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setMode('manager')}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-heading font-bold text-xs transition-all cursor-pointer ${
              mode === 'manager'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Campaigns</span>
          </button>

          <button
            onClick={() => {
              resetForm();
              setMode('wizard');
            }}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-heading font-bold text-xs transition-all cursor-pointer ${
              mode === 'wizard'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Ad Wizard</span>
          </button>

          <button
            onClick={() => setMode('placement_config')}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-heading font-bold text-xs transition-all cursor-pointer ${
              mode === 'placement_config'
                ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/40 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layout className="w-3.5 h-3.5 text-[#F5B700]" />
            <span>Placement & Visibility Rules</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>

      {/* Global Toast Alert Message */}
      {message && (
        <div
          className={`px-6 py-3 border-b text-sm font-medium flex items-center justify-between ${
            message.type === 'success'
              ? 'bg-emerald-950/80 border-emerald-800/80 text-emerald-300'
              : 'bg-rose-950/80 border-rose-800/80 text-rose-300'
          }`}
        >
          <div className="flex items-center space-x-2">
            {message.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-xs hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* ==================== MODE 1: CAMPAIGN MANAGER DASHBOARD ==================== */}
      {mode === 'manager' && (
        <div className="p-6 space-y-6">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Total Campaigns</span>
                <Layers className="w-4 h-4 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-white">{adsList.length}</div>
              <p className="text-xs text-slate-400 mt-1">
                {adsList.filter((a) => a.status === 'Active').length} Active | {adsList.filter((a) => a.status === 'Paused').length} Paused
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Total Impressions</span>
                <Eye className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold text-white">{totalImpressions.toLocaleString()}</div>
              <p className="text-xs text-slate-400 mt-1">Served across portal banners</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Total Clicks</span>
                <MousePointer className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold text-white">{totalClicks.toLocaleString()}</div>
              <p className="text-xs text-slate-400 mt-1">User interactions & conversions</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Avg. Click Through Rate</span>
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold text-amber-300">{avgCTR}%</div>
              <p className="text-xs text-slate-400 mt-1">Benchmark target: &gt; 5%</p>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search campaigns by name or headline..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Categories</option>
                <option value="Academic Repetition">Academic Repetition</option>
                <option value="Exam Preparation">Exam Preparation</option>
                <option value="Special Skills">Special Skills</option>
                <option value="Center Promotion">Center Promotion</option>
                <option value="Sponsor & Partner">Sponsor & Partner</option>
                <option value="Educational Material">Educational Material</option>
                <option value="Tutor Hiring">Tutor Hiring</option>
                <option value="Event & Workshop">Event & Workshop</option>
              </select>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Ad Formats</option>
                <option value="Flyer">Flyer / Image</option>
                <option value="Text">Text & Copy</option>
                <option value="Link">Link & CTA</option>
                <option value="Video">Video Reel</option>
                <option value="Interactive">Interactive Poll</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Draft">Draft</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
          </div>

          {/* Campaigns Catalog List */}
          {loading ? (
            <div className="py-16 text-center text-slate-400">
              <div className="inline-block animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mb-3" />
              <p className="text-sm">Loading advertisement campaigns...</p>
            </div>
          ) : filteredAds.length === 0 ? (
            <div className="py-16 text-center bg-slate-800/20 border border-dashed border-slate-800 rounded-2xl">
              <Megaphone className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-slate-300">No campaigns found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
                No advertisement campaigns match your current search or category filters. Try resetting filters or launch a new campaign.
              </p>
              <button
                onClick={() => {
                  resetForm();
                  setMode('wizard');
                }}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
              >
                <Plus className="w-4 h-4" />
                <span>Launch New Campaign</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAds.map((ad) => (
                <div
                  key={ad.id}
                  className="bg-slate-800/60 border border-slate-700/80 rounded-2xl overflow-hidden hover:border-slate-600 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Header Banner Header */}
                    <div className="p-4 bg-slate-900/80 border-b border-slate-700/60 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            ad.status === 'Active'
                              ? 'bg-emerald-400 animate-pulse'
                              : ad.status === 'Paused'
                              ? 'bg-amber-400'
                              : 'bg-slate-500'
                          }`}
                        />
                        <span className="text-xs font-bold text-slate-300">{ad.category}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold">
                          {ad.type}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            ad.priority === 'Featured'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          }`}
                        >
                          {ad.priority}
                        </span>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-5 space-y-3">
                      <h3 className="font-bold text-base text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                        {ad.title}
                      </h3>

                      {ad.type === 'Flyer' && ad.flyerUrl && (
                        <div className="relative rounded-xl overflow-hidden border border-slate-700/80 h-36 bg-slate-900">
                          <img
                            src={ad.flyerUrl}
                            alt={ad.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
                            <p className="text-xs font-semibold text-white truncate">{ad.headline || ad.title}</p>
                          </div>
                        </div>
                      )}

                      {ad.type === 'Text' && (
                        <div className={`p-4 rounded-xl bg-gradient-to-r ${ad.bgGradient || 'from-blue-600 to-indigo-800'} text-white space-y-1.5`}>
                          {ad.badgeTag && (
                            <span className="inline-block text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-black/30 backdrop-blur-sm">
                              {ad.badgeTag}
                            </span>
                          )}
                          <p className="text-sm font-bold leading-snug">{ad.headline}</p>
                          {ad.subheadline && <p className="text-xs text-white/90 line-clamp-2">{ad.subheadline}</p>}
                        </div>
                      )}

                      {ad.type === 'Link' && (
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700/80 space-y-2">
                          <p className="text-xs font-semibold text-slate-200">{ad.headline || ad.title}</p>
                          <div className="flex items-center justify-between text-xs text-blue-400 font-medium pt-1 border-t border-slate-800">
                            <span>{ad.actionText || 'Visit Link'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      )}

                      {ad.type === 'Interactive' && (
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700/80 space-y-2">
                          <p className="text-xs font-bold text-amber-300">Poll: {ad.pollQuestion}</p>
                          <p className="text-[11px] text-slate-400">{(ad.pollOptions || []).length} Choices configured</p>
                        </div>
                      )}

                      {/* Audience & City tags */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                          <Target className="w-3 h-3 text-slate-400" />
                          <span>Audience: {ad.targetAudience}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                          <Layout className="w-3 h-3 text-slate-400" />
                          <span>{ad.placement}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Metrics & Controls */}
                  <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3 text-slate-400">
                      <span title="Impressions" className="flex items-center space-x-1">
                        <Eye className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{ad.impressionsCount || 0}</span>
                      </span>
                      <span title="Clicks" className="flex items-center space-x-1">
                        <MousePointer className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{ad.clicksCount || 0}</span>
                      </span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => setPreviewAd(ad)}
                        className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                        title="Live Preview Ad"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleToggleStatus(ad)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          ad.status === 'Active'
                            ? 'hover:bg-amber-500/20 text-emerald-400 hover:text-amber-300'
                            : 'hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-300'
                        }`}
                        title={ad.status === 'Active' ? 'Pause Campaign' : 'Activate Campaign'}
                      >
                        {ad.status === 'Active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => handleDeleteAd(ad.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                        title="Delete Ad"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== MODE 2: STEP-BY-STEP AD CREATION WIZARD ==================== */}
      {mode === 'wizard' && (
        <div className="p-6">
          {/* Stepper Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between max-w-3xl mx-auto mb-4">
              {[
                { step: 1, title: 'Category & Placement', icon: Layers },
                { step: 2, title: 'Ad Format & Style', icon: Layout },
                { step: 3, title: 'Content Details', icon: FileText },
                { step: 4, title: 'Schedule & Audience', icon: Calendar },
                { step: 5, title: 'Review & Launch', icon: CheckCircle2 }
              ].map((s) => {
                const IconComp = s.icon;
                const isActive = currentStep === s.step;
                const isDone = currentStep > s.step;

                return (
                  <div key={s.step} className="flex flex-col items-center relative z-10">
                    <button
                      onClick={() => {
                        if (isDone || s.step < currentStep) setCurrentStep(s.step);
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-between justify-center font-bold text-xs transition-all ${
                        isDone
                          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                          : isActive
                          ? 'bg-blue-600 text-white ring-4 ring-blue-500/20 shadow-lg shadow-blue-600/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {isDone ? <Check className="w-5 h-5 mx-auto" /> : <IconComp className="w-4 h-4 mx-auto" />}
                    </button>
                    <span
                      className={`text-[11px] font-medium mt-2 hidden sm:block ${
                        isActive ? 'text-blue-400 font-bold' : isDone ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Step Line Divider */}
            <div className="relative max-w-2xl mx-auto -mt-9 h-1 bg-slate-800 rounded-full -z-0">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Form Fields Panel (Left 7 Cols) */}
            <div className="lg:col-span-7 bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-6">
              {/* STEP 1: CATEGORY & PLACEMENT */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Step 1: Campaign Category & Placement</h3>
                    <p className="text-xs text-slate-400">
                      Define the educational category, target placement area in the portal, and campaign title.
                    </p>
                  </div>

                  {/* Campaign Title */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Campaign Name / Internal Reference *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Intensive BACC Exam Prep Bootcamp 2026"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Category Selection Grid */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Advertisement Category *
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        'Academic Repetition',
                        'Exam Preparation',
                        'Special Skills',
                        'Center Promotion',
                        'Sponsor & Partner',
                        'Educational Material',
                        'Tutor Hiring',
                        'Event & Workshop'
                      ].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat as AdCategory)}
                          className={`p-3 rounded-xl border text-left transition-all text-xs font-medium ${
                            category === cat
                              ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-lg shadow-blue-500/10'
                              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Portal Placement */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Placement Location in Application
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'HeaderBanner', name: 'Header Top Banner', desc: 'Prominent high-visibility banner at top of portal' },
                        { id: 'SidebarWidget', name: 'Sidebar Widget', desc: 'Persistent side card on dashboards' },
                        { id: 'InFeedCard', name: 'In-Feed Card', desc: 'Integrated seamlessly inside news & course feeds' },
                        { id: 'TopBarStrip', name: 'Top Bar Announcement Strip', desc: 'Slim urgent alert strip across top navbar' }
                      ].map((place) => (
                        <button
                          key={place.id}
                          type="button"
                          onClick={() => setPlacement(place.id as AdPlacement)}
                          className={`p-3.5 rounded-xl border text-left transition-all ${
                            placement === place.id
                              ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 ring-2 ring-indigo-500/20'
                              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <p className="text-xs font-bold text-slate-200">{place.name}</p>
                          <p className="text-[11px] text-slate-400 mt-1">{place.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: AD FORMAT & DESIGN STYLE */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Step 2: Choose Ad Format & Theme</h3>
                    <p className="text-xs text-slate-400">
                      Select the format (Flyer, Text Copy, Link CTA, Video, or Interactive Poll) and color scheme.
                    </p>
                  </div>

                  {/* Ad Format Selector Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { type: 'Flyer', title: 'Flyer / Image Poster', icon: ImageIcon, desc: 'Visual image banner with overlay text & action button' },
                      { type: 'Text', title: 'Text & Feature Box', icon: FileText, desc: 'Rich headline, body text, and key benefit bullet points' },
                      { type: 'Link', title: 'Action Link & CTA', icon: LinkIcon, desc: 'Direct destination button with call-to-action focus' },
                      { type: 'Video', title: 'Video Reel / Media', icon: Video, desc: 'Embedded video link with play button preview' },
                      { type: 'Interactive', title: 'Interactive Poll / Quiz', icon: HelpCircle, desc: 'Engage users with a quick question & options' }
                    ].map((fmt) => {
                      const IconComp = fmt.icon;
                      const isSelected = adType === fmt.type;
                      return (
                        <button
                          key={fmt.type}
                          type="button"
                          onClick={() => setAdType(fmt.type as AdType)}
                          className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-3 ${
                            isSelected
                              ? 'bg-blue-600/20 border-blue-500 ring-2 ring-blue-500/20 text-white'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div
                            className={`p-2.5 rounded-lg shrink-0 ${
                              isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-200">{fmt.title}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{fmt.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Preset Gradient Themes */}
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Card Color Palette & Gradient
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {presetGradients.map((g) => (
                        <button
                          key={g.name}
                          type="button"
                          onClick={() => {
                            setBgGradient(g.class);
                            setThemeColor(g.color);
                          }}
                          className={`p-3 rounded-xl border text-left flex items-center space-x-2.5 transition-all ${
                            bgGradient === g.class
                              ? 'border-white ring-2 ring-white/20'
                              : 'border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-lg bg-gradient-to-r ${g.class} border border-white/20 shrink-0`} />
                          <span className="text-xs font-medium text-slate-300 truncate">{g.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Badge Tag Input */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Badge Tag Overlay (e.g. Popular, Special Offer, STEM 2026)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Limited Places Available"
                      value={badgeTag}
                      onChange={(e) => setBadgeTag(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: DYNAMIC FORM GENERATION BASED ON AD TYPE */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      Step 3: Dynamic Content for &quot;{adType}&quot; Format
                    </h3>
                    <p className="text-xs text-slate-400">
                      Fill in the tailored content fields dynamically generated for your chosen advertisement type.
                    </p>
                  </div>

                  {/* --- FLYER DYNAMIC FORM --- */}
                  {adType === 'Flyer' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Flyer Image URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={flyerUrl}
                          onChange={(e) => setFlyerUrl(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-[11px] text-slate-400">Quick Samples:</span>
                          {sampleFlyers.map((s) => (
                            <button
                              key={s.title}
                              type="button"
                              onClick={() => setFlyerUrl(s.url)}
                              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 border border-slate-700"
                            >
                              {s.title}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Poster Aspect Ratio
                        </label>
                        <div className="flex space-x-3">
                          {(['16:9', '1:1', '4:5'] as const).map((ratio) => (
                            <button
                              key={ratio}
                              type="button"
                              onClick={() => setAspectRatio(ratio)}
                              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                                aspectRatio === ratio
                                  ? 'bg-blue-600 border-blue-500 text-white'
                                  : 'bg-slate-900 border-slate-800 text-slate-400'
                              }`}
                            >
                              {ratio} {ratio === '16:9' ? '(Landscape)' : ratio === '1:1' ? '(Square)' : '(Portrait)'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Headline Overlay
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Crack BACC C, D & BEPC with Top Tutors"
                          value={headline}
                          onChange={(e) => setHeadline(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* --- TEXT DYNAMIC FORM --- */}
                  {adType === 'Text' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Main Headline *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Struggling with Mathematics or Physics?"
                          value={headline}
                          onChange={(e) => setHeadline(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Subheadline / Tagline
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Certified tutors assigned to your home within 24 hours"
                          value={subheadline}
                          onChange={(e) => setSubheadline(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Detailed Description Text
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Provide descriptive details about the program or service offered..."
                          value={bodyText}
                          onChange={(e) => setBodyText(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Dynamic Bullet Points List */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                            Highlight Bullet Points
                          </label>
                          <button
                            type="button"
                            onClick={addBulletPoint}
                            className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Point
                          </button>
                        </div>
                        {bulletPoints.map((point, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={point}
                              onChange={(e) => updateBulletPoint(idx, e.target.value)}
                              className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                            />
                            <button
                              type="button"
                              onClick={() => removeBulletPoint(idx)}
                              className="p-1.5 text-slate-500 hover:text-rose-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- LINK DYNAMIC FORM --- */}
                  {adType === 'Link' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Headline / Action Call
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Enroll in Python & AI Summer Camp"
                          value={headline}
                          onChange={(e) => setHeadline(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Button Text Label
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Download Syllabus & Enroll"
                          value={actionText}
                          onChange={(e) => setActionText(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Destination URL / App Route
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. /online-repetition or https://innotech.cm/stem"
                          value={actionUrl}
                          onChange={(e) => setActionUrl(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="flex items-center space-x-3 pt-2">
                        <input
                          type="checkbox"
                          id="extLink"
                          checked={isExternalLink}
                          onChange={(e) => setIsExternalLink(e.target.checked)}
                          className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="extLink" className="text-xs text-slate-300">
                          Open in External Browser Window
                        </label>
                      </div>
                    </div>
                  )}

                  {/* --- VIDEO DYNAMIC FORM --- */}
                  {adType === 'Video' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Video Embed URL (YouTube / MP4 / Vimeo)
                        </label>
                        <input
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=..."
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Video Cover Thumbnail URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://images.unsplash.com/..."
                          value={videoThumbnail}
                          onChange={(e) => setVideoThumbnail(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Video Title / Caption
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Watch Student Success Testimonials 2025"
                          value={headline}
                          onChange={(e) => setHeadline(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* --- INTERACTIVE DYNAMIC FORM --- */}
                  {adType === 'Interactive' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                          Poll / Quiz Question Prompt
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Which subject requires the most academic support?"
                          value={pollQuestion}
                          onChange={(e) => setPollQuestion(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                            Poll Response Choices
                          </label>
                          <button
                            type="button"
                            onClick={addPollOption}
                            className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Choice
                          </button>
                        </div>
                        {pollOptions.map((opt, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <span className="text-xs text-slate-500 w-5 font-bold">{idx + 1}.</span>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => updatePollOption(idx, e.target.value)}
                              className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                            />
                            {pollOptions.length > 2 && (
                              <button
                                type="button"
                                onClick={() => removePollOption(idx)}
                                className="p-1.5 text-slate-500 hover:text-rose-400"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Common Action CTA Button Fields */}
                  <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Action Button Label
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Register Now"
                        value={actionText}
                        onChange={(e) => setActionText(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Destination Target
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. /online-repetition"
                        value={actionUrl}
                        onChange={(e) => setActionUrl(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: SCHEDULE & TARGETING */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Step 4: Campaign Schedule & Targeting</h3>
                    <p className="text-xs text-slate-400">
                      Configure start date, priority level, language, and targeted geographical regions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Campaign Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        End Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Target Portal Audience
                      </label>
                      <select
                        value={targetAudience}
                        onChange={(e) => setTargetAudience(e.target.value as AdTargetAudience)}
                        className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="All">All Portal Users & Visitors</option>
                        <option value="Parents">Parents Only</option>
                        <option value="Tutors">Tutors & Teachers</option>
                        <option value="Center Admins">Center Admins</option>
                        <option value="Students">Learners & Students</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Priority Level
                      </label>
                      <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as any)}
                        className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Featured">Featured / Top Banner</option>
                      </select>
                    </div>
                  </div>

                  {/* Target Cities Selection */}
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Target Locations / Regions
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {availableCities.map((city) => {
                        const isSelected = targetCities.includes(city);
                        return (
                          <button
                            key={city}
                            type="button"
                            onClick={() => toggleCity(city)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center space-x-1.5 ${
                              isSelected
                                ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <MapPin className="w-3 h-3" />
                            <span>{city}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: REVIEW & LAUNCH */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Step 5: Review & Publish Campaign</h3>
                    <p className="text-xs text-slate-400">
                      Verify all advertisement configuration parameter details before publishing.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Campaign Title:</span>
                      <span className="font-bold text-white">{title || 'Untitled Campaign'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Category & Placement:</span>
                      <span className="text-blue-300">{category} ({placement})</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Ad Format:</span>
                      <span className="text-indigo-300 font-semibold">{adType}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Target Audience:</span>
                      <span className="text-slate-200">{targetAudience}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Target Cities:</span>
                      <span className="text-emerald-300">{targetCities.join(', ')}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">Start Date & Priority:</span>
                      <span className="text-amber-300">{startDate} ({priority})</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Ready to Publish</p>
                      <p className="text-[11px] text-emerald-400/90 mt-0.5">
                        Your campaign meets all placement standards and will be served live across designated portal locations.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Controls Buttons */}
              <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    if (currentStep > 1) setCurrentStep(currentStep - 1);
                    else setMode('manager');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-semibold flex items-center space-x-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{currentStep === 1 ? 'Cancel' : 'Back'}</span>
                </button>

                {currentStep < 5 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (currentStep === 1 && !title.trim()) {
                        showMsg('Please provide a campaign title first.', 'error');
                        return;
                      }
                      setCurrentStep(currentStep + 1);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center space-x-1.5"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCreateAd}
                    disabled={loading}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center space-x-2"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span>Publish Campaign Live</span>
                  </button>
                )}
              </div>
            </div>

            {/* Real-time Dynamic Preview Panel (Right 5 Cols) */}
            <div className="lg:col-span-5 sticky top-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-blue-400" />
                  Live Rendering Preview
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  {placement}
                </span>
              </div>

              {/* RENDER DYNAMIC LIVE PREVIEW CARD */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
                <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2 font-bold">
                  Simulated Portal Display
                </div>

                {/* --- FLYER PREVIEW --- */}
                {adType === 'Flyer' && (
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 relative group">
                    <img
                      src={flyerUrl || sampleFlyers[0].url}
                      alt="Flyer preview"
                      className="w-full object-cover max-h-56"
                    />
                    <div className="p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
                      {badgeTag && (
                        <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-600 text-white mb-1.5">
                          {badgeTag}
                        </span>
                      )}
                      <h4 className="text-sm font-bold text-white">{headline || title || 'Your Ad Headline Here'}</h4>
                      {subheadline && <p className="text-xs text-slate-300 mt-1">{subheadline}</p>}
                      <button className="mt-3 px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center space-x-1">
                        <span>{actionText || 'Learn More'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* --- TEXT PREVIEW --- */}
                {adType === 'Text' && (
                  <div
                    className={`p-5 rounded-2xl bg-gradient-to-br ${bgGradient} text-white space-y-3 border border-white/10 shadow-lg`}
                  >
                    {badgeTag && (
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-black/30 backdrop-blur-md">
                        {badgeTag}
                      </span>
                    )}
                    <h4 className="text-base font-extrabold leading-snug">{headline || title || 'Headline goes here'}</h4>
                    {subheadline && <p className="text-xs text-white/90 font-medium">{subheadline}</p>}
                    {bodyText && <p className="text-xs text-white/80 leading-relaxed">{bodyText}</p>}

                    {bulletPoints.length > 0 && (
                      <ul className="space-y-1 pt-1 border-t border-white/20 text-xs">
                        {bulletPoints.map((b, i) => (
                          <li key={i} className="flex items-center space-x-1.5 text-white/90">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <button className="mt-2 w-full py-2 rounded-xl bg-white text-slate-900 text-xs font-extrabold hover:bg-slate-100 transition-all flex items-center justify-center space-x-1">
                      <span>{actionText || 'Enroll Now'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* --- LINK PREVIEW --- */}
                {adType === 'Link' && (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                        {badgeTag || 'Promoted Link'}
                      </span>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </div>
                    <h4 className="text-sm font-bold text-white">{headline || title || 'Action Title'}</h4>
                    <button className="w-full py-2 rounded-xl bg-purple-600 text-white text-xs font-bold flex items-center justify-center space-x-1.5">
                      <span>{actionText || 'Visit Destination'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* --- VIDEO PREVIEW --- */}
                {adType === 'Video' && (
                  <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950 space-y-3 p-3">
                    <div className="relative h-40 rounded-lg overflow-hidden bg-slate-900 flex items-center justify-center">
                      <img
                        src={
                          videoThumbnail ||
                          'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'
                        }
                        alt="Video Cover"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="p-3 rounded-full bg-blue-600/90 text-white shadow-xl hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-white ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <h4 className="text-xs font-bold text-white">{headline || title || 'Watch Video'}</h4>
                  </div>
                )}

                {/* --- INTERACTIVE POLL PREVIEW --- */}
                {adType === 'Interactive' && (
                  <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                      Interactive Poll
                    </span>
                    <h4 className="text-xs font-bold text-slate-100">{pollQuestion}</h4>
                    <div className="space-y-1.5">
                      {pollOptions.map((opt, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedPollOption(i)}
                          className={`w-full p-2 rounded-lg text-left text-xs border transition-all ${
                            selectedPollOption === i
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <p className="font-semibold text-slate-300">Audience Targeting Notice:</p>
                <p>
                  This ad will be displayed to <strong className="text-blue-400">{targetAudience}</strong> users across{' '}
                  <strong className="text-emerald-400">{targetCities.join(', ')}</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODE 3: PLACEMENT & VISIBILITY CONFIGURATION ==================== */}
      {mode === 'placement_config' && (
        <div className="p-6">
          <PlacementConfigComponent />
        </div>
      )}

      {/* ==================== PREVIEW MODAL FOR MANAGER MODE ==================== */}
      {previewAd && (

        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setPreviewAd(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                {previewAd.category}
              </span>
              <span className="text-xs text-slate-400">({previewAd.type} Format)</span>
            </div>

            <h3 className="text-lg font-bold text-white">{previewAd.title}</h3>

            {/* Ad Content */}
            {previewAd.type === 'Flyer' && previewAd.flyerUrl && (
              <div className="rounded-xl overflow-hidden border border-slate-700">
                <img src={previewAd.flyerUrl} alt={previewAd.title} className="w-full h-48 object-cover" />
              </div>
            )}

            <div className={`p-4 rounded-xl bg-gradient-to-r ${previewAd.bgGradient || 'from-blue-600 to-indigo-800'} text-white space-y-2`}>
              <h4 className="font-bold text-base">{previewAd.headline || previewAd.title}</h4>
              {previewAd.subheadline && <p className="text-xs text-white/90">{previewAd.subheadline}</p>}
              {previewAd.bodyText && <p className="text-xs text-white/80">{previewAd.bodyText}</p>}
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
              <span>Impressions: {previewAd.impressionsCount}</span>
              <span>Clicks: {previewAd.clicksCount}</span>
            </div>

            <button
              onClick={() => handleAdClick(previewAd)}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-1.5"
            >
              <span>Test Action ({previewAd.actionText || 'Visit'})</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
