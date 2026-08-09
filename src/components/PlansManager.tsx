import React, { useState, useEffect } from 'react';
import { Language, IRCPlan, CenterSubscription, UsageStats, PlanFeatures, PlanLimits } from '../types';
import { getTranslation } from '../i18n/translations';
import { 
  Check, 
  X, 
  Zap, 
  RefreshCw, 
  Edit3, 
  Plus, 
  Trash2, 
  Archive, 
  CheckCircle2, 
  BarChart3, 
  Users, 
  GraduationCap, 
  Building, 
  CreditCard, 
  AlertTriangle, 
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  HardDrive,
  MessageSquare,
  FileSpreadsheet,
  BadgePercent
} from 'lucide-react';

interface PlansManagerProps {
  lang: Language;
  userRole?: 'SuperAdmin' | 'admin' | 'Parent' | 'Tutor';
  onPlanChanged?: () => void;
}

export const PlansManager: React.FC<PlansManagerProps> = ({ lang, userRole = 'SuperAdmin', onPlanChanged }) => {
  const t = getTranslation(lang);
  const isSuperAdmin = userRole === 'SuperAdmin';

  const [activeTab, setActiveTab] = useState<'plans' | 'subscriptions' | 'usage'>('plans');
  const [plans, setPlans] = useState<IRCPlan[]>([]);
  const [subscriptions, setSubscriptions] = useState<CenterSubscription[]>([]);
  const [activeSub, setActiveSub] = useState<CenterSubscription | null>(null);
  const [activePlan, setActivePlan] = useState<IRCPlan | null>(null);
  const [usage, setUsage] = useState<UsageStats | null>(null);
  const [limitChecks, setLimitChecks] = useState<Record<string, any>>({});

  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  // Modal State for Plan Editing / Creation
  const [showPlanModal, setShowPlanModal] = useState<boolean>(false);
  const [editingPlan, setEditingPlan] = useState<Partial<IRCPlan> | null>(null);

  // Modal State for Plan Selection / Subscription Upgrade
  const [showSubscribeModal, setShowSubscribeModal] = useState<boolean>(false);
  const [selectedPlanForSub, setSelectedPlanForSub] = useState<IRCPlan | null>(null);
  const [selectedCycle, setSelectedCycle] = useState<'Monthly' | 'Yearly'>('Monthly');
  const [subPaymentMethod, setSubPaymentMethod] = useState<string>('MTN Mobile Money');

  const fetchPlansAndUsage = async () => {
    setLoading(true);
    try {
      const [plansRes, subsRes, usageRes] = await Promise.all([
        fetch('/api/plans'),
        fetch('/api/subscriptions'),
        fetch('/api/usage/stats')
      ]);

      const plansData = await plansRes.json();
      const subsData = await subsRes.json();
      const usageData = await usageRes.json();

      setPlans(Array.isArray(plansData) ? plansData : []);
      setSubscriptions(Array.isArray(subsData) ? subsData : []);

      if (usageData) {
        setUsage(usageData.usage || null);
        setActiveSub(usageData.activeSubscription || null);
        setActivePlan(usageData.activePlan || null);
        setLimitChecks(usageData.limitChecks || {});
      }
    } catch (err) {
      console.error('Error fetching plan/subscription data:', err);
      setErrorMsg('Failed to load plan and subscription data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlansAndUsage();
  }, []);

  const handleOpenCreatePlan = () => {
    setEditingPlan({
      code: `CUSTOM${Math.floor(100 + Math.random() * 900)}`,
      name: 'New Custom Plan',
      description: 'Tailored limits and feature access for specific center requirements.',
      price: 35000,
      currency: 'XAF',
      billingCycle: 'Monthly',
      status: 'Draft',
      isPopular: false,
      features: {
        chat: true,
        reports: true,
        financeFeatures: true,
        advertisements: false,
        offlineStorage: true,
        backup: true,
        advancedAnalytics: false
      },
      limits: {
        maxCenters: 2,
        maxAdmins: 4,
        maxParents: 30,
        maxLearners: 30,
        maxRepetitions: 75,
        maxStorageMB: 1000
      }
    });
    setShowPlanModal(true);
  };

  const handleOpenEditPlan = (plan: IRCPlan) => {
    setEditingPlan({ ...plan });
    setShowPlanModal(true);
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan || !editingPlan.name) return;

    try {
      let res;
      if (editingPlan.id) {
        res = await fetch(`/api/plans/${editingPlan.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingPlan)
        });
      } else {
        res = await fetch('/api/plans', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingPlan)
        });
      }

      const data = await res.json();
      if (data.success) {
        setSuccessMsg(data.message || 'Plan saved successfully!');
        setShowPlanModal(false);
        setEditingPlan(null);
        fetchPlansAndUsage();
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setErrorMsg(data.message || 'Failed to save plan.');
      }
    } catch (err) {
      setErrorMsg('Network error while saving plan.');
    }
  };

  const handleStatusChange = async (planId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/plans/${planId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(data.message);
        fetchPlansAndUsage();
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      setErrorMsg('Failed to update plan status.');
    }
  };

  const handleDeletePlan = async (planId: string) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) return;
    try {
      const res = await fetch(`/api/plans/${planId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg('Plan deleted successfully.');
        fetchPlansAndUsage();
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      setErrorMsg('Failed to delete plan.');
    }
  };

  const handleSubscribePlan = async () => {
    if (!selectedPlanForSub) return;
    try {
      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlanForSub.id,
          planCode: selectedPlanForSub.code,
          centerId: 'CTR-001',
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          billingCycle: selectedCycle,
          paymentMethod: subPaymentMethod,
          notes: `Upgraded to ${selectedPlanForSub.name} (${selectedCycle})`
        })
      });

      const data = await res.json();
      if (data.success) {
        setSuccessMsg(data.message);
        setShowSubscribeModal(false);
        setSelectedPlanForSub(null);
        fetchPlansAndUsage();
        if (onPlanChanged) onPlanChanged();
        setTimeout(() => setSuccessMsg(''), 5000);
      } else {
        setErrorMsg(data.message || 'Subscription failed.');
      }
    } catch (err) {
      setErrorMsg('Error processing subscription.');
    }
  };

  const handleRenewSub = async (subId: string) => {
    try {
      const res = await fetch(`/api/subscriptions/${subId}/renew`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(data.message);
        fetchPlansAndUsage();
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      setErrorMsg('Failed to renew subscription.');
    }
  };

  const formatLimit = (val?: number) => {
    if (val === -1 || val === undefined) return 'Unlimited';
    return val.toLocaleString();
  };

  const renderLimitProgress = (
    label: string, 
    current: number, 
    limit: number, 
    icon: React.ReactNode, 
    unit: string = ''
  ) => {
    const isUnlimited = limit === -1 || limit === undefined;
    const percentage = isUnlimited ? 0 : Math.min(100, Math.round((current / limit) * 100));
    const isOver = !isUnlimited && current >= limit;
    const isWarning = !isUnlimited && percentage >= 80;

    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-200 text-sm font-bold">
            <span className="p-1.5 bg-slate-800 rounded-lg text-amber-400">{icon}</span>
            {label}
          </div>
          <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
            isOver ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
            isWarning ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
            'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
          }`}>
            {current.toLocaleString()} {unit} / {isUnlimited ? '∞ Unlimited' : `${limit.toLocaleString()} ${unit}`}
          </span>
        </div>

        {!isUnlimited && (
          <div className="space-y-1">
            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div 
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  isOver ? 'bg-red-500' : isWarning ? 'bg-amber-400' : 'bg-emerald-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>{percentage}% utilized</span>
              {isOver ? (
                <span className="text-red-400 font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Limit Exceeded! Upgrade Required
                </span>
              ) : isWarning ? (
                <span className="text-amber-400">Approaching capacity limit</span>
              ) : (
                <span className="text-emerald-400">Within allowance</span>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      
      {/* Top Status & Alerts */}
      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-red-400" />
            <span className="text-sm font-medium">{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg('')} className="text-xs underline text-red-300 cursor-pointer">Dismiss</button>
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
            <span className="text-sm font-medium">{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg('')} className="text-xs underline text-emerald-300 cursor-pointer">Dismiss</button>
        </div>
      )}

      {/* Subscription Active Banner */}
      {activeSub && activePlan && (
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-2 max-w-2xl relative z-10">
            <div className="flex items-center gap-3">
              <span className="bg-amber-500/20 text-amber-300 text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-500/40 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Active Subscription: {activeSub.status}
              </span>
              <span className="text-xs text-slate-400">Renews on {activeSub.endDate}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
              Current Plan: <span className="text-amber-400">{activePlan.name}</span>
            </h2>
            <p className="text-sm text-slate-300">
              {activePlan.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10 w-full md:w-auto justify-start md:justify-end">
            <button
              onClick={() => setActiveTab('usage')}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition flex items-center gap-2 cursor-pointer"
            >
              <BarChart3 className="w-4 h-4 text-amber-400" />
              View Usage
            </button>

            <button
              onClick={() => {
                const availablePlans = plans.filter(p => p.id !== activePlan.id);
                if (availablePlans.length > 0) {
                  setSelectedPlanForSub(availablePlans[0]);
                  setShowSubscribeModal(true);
                }
              }}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl transition shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
            >
              <ArrowUpRight className="w-4 h-4" />
              Upgrade / Switch Plan
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('plans')}
            className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'plans'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            Plans Catalog ({plans.length})
          </button>

          <button
            onClick={() => setActiveTab('usage')}
            className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'usage'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Usage & Limits
          </button>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'subscriptions'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            Subscriptions Log ({subscriptions.length})
          </button>
        </div>

        {isSuperAdmin && (
          <button
            onClick={handleOpenCreatePlan}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create New Plan
          </button>
        )}
      </div>

      {/* Workflow Section */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 space-y-2">
        <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold block">
          Plan & Subscription Lifecycle Workflow:
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-300">
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">1. Create Plan</span>
          <span>→</span>
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">2. Define Price</span>
          <span>→</span>
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">3. Define Features</span>
          <span>→</span>
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">4. Define Limits</span>
          <span>→</span>
          <span className="bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-lg font-bold border border-amber-500/30">5. Publish</span>
          <span>→</span>
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">6. Select Plan</span>
          <span>→</span>
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">7. Subscription</span>
          <span>→</span>
          <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-lg font-bold border border-emerald-500/30">8. Limits Applied & Enforced</span>
          <span>→</span>
          <span className="bg-slate-800 px-2.5 py-1 rounded-lg">9. Upgrade/Renewal</span>
        </div>
      </div>

      {/* TAB 1: PLANS CATALOG */}
      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => {
              const isActiveCurrent = activePlan?.id === plan.id;

              return (
                <div
                  key={plan.id}
                  className={`bg-slate-900/90 rounded-3xl border transition-all duration-300 flex flex-col justify-between p-6 relative ${
                    isActiveCurrent
                      ? 'border-amber-400 ring-2 ring-amber-400/30 shadow-2xl shadow-amber-500/10'
                      : plan.isPopular
                      ? 'border-indigo-500/60 shadow-xl'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {plan.isPopular && !isActiveCurrent && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                      Most Popular
                    </span>
                  )}

                  {isActiveCurrent && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Zap className="w-3 h-3 fill-slate-950" />
                      Active Plan
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="flex justify-between items-start pt-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                          Code: {plan.code}
                        </span>
                        <h3 className="text-xl font-black text-white font-heading mt-0.5">
                          {plan.name}
                        </h3>
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        plan.status === 'Published' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        plan.status === 'Draft' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {plan.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 min-h-[40px] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="border-t border-b border-slate-800 py-3 space-y-1">
                      <div className="text-2xl font-black text-white font-mono">
                        {plan.price === 0 ? 'Free' : `${plan.price.toLocaleString()} ${plan.currency}`}
                        {plan.price > 0 && <span className="text-xs text-slate-400 font-sans font-normal"> / {plan.billingCycle}</span>}
                      </div>
                    </div>

                    {/* Limits Overview */}
                    <div className="space-y-2 text-xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Included Usage Limits:
                      </span>
                      <ul className="space-y-1.5 text-slate-300">
                        <li className="flex justify-between text-xs">
                          <span className="text-slate-400">Centers:</span>
                          <span className="font-bold text-white">{formatLimit(plan.limits?.maxCenters)}</span>
                        </li>
                        <li className="flex justify-between text-xs">
                          <span className="text-slate-400">Admins:</span>
                          <span className="font-bold text-white">{formatLimit(plan.limits?.maxAdmins)}</span>
                        </li>
                        <li className="flex justify-between text-xs">
                          <span className="text-slate-400">Parents:</span>
                          <span className="font-bold text-white">{formatLimit(plan.limits?.maxParents)}</span>
                        </li>
                        <li className="flex justify-between text-xs">
                          <span className="text-slate-400">Learners:</span>
                          <span className="font-bold text-white">{formatLimit(plan.limits?.maxLearners)}</span>
                        </li>
                        <li className="flex justify-between text-xs">
                          <span className="text-slate-400">Repetitions:</span>
                          <span className="font-bold text-white">{formatLimit(plan.limits?.maxRepetitions)}</span>
                        </li>
                        <li className="flex justify-between text-xs">
                          <span className="text-slate-400">Storage:</span>
                          <span className="font-bold text-white">
                            {plan.limits?.maxStorageMB === -1 ? 'Unlimited' : `${plan.limits?.maxStorageMB} MB`}
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* Features Badges */}
                    <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Platform Features:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          {plan.features?.financeFeatures ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <X className="w-3.5 h-3.5 text-slate-600" />
                          )}
                          <span>Finance Ledger</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-300">
                          {!plan.features?.advertisements ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <X className="w-3.5 h-3.5 text-amber-400" />
                          )}
                          <span>{plan.features?.advertisements ? 'Contains Ads' : 'Ad-Free'}</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-300">
                          {plan.features?.backup ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <X className="w-3.5 h-3.5 text-slate-600" />
                          )}
                          <span>Auto Backup</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-300">
                          {plan.features?.advancedAnalytics ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <X className="w-3.5 h-3.5 text-slate-600" />
                          )}
                          <span>Analytics</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Plan Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-800 space-y-2">
                    {!isActiveCurrent ? (
                      <button
                        onClick={() => {
                          setSelectedPlanForSub(plan);
                          setShowSubscribeModal(true);
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        Select Plan & Subscribe
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full bg-emerald-500/20 text-emerald-300 font-bold text-xs py-2.5 rounded-xl border border-emerald-500/30 text-center cursor-default"
                      >
                        Active Subscription
                      </button>
                    )}

                    {isSuperAdmin && (
                      <div className="flex items-center justify-between pt-2 gap-2 text-xs">
                        <button
                          onClick={() => handleOpenEditPlan(plan)}
                          className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-1.5 rounded-lg transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </button>

                        {plan.status === 'Draft' ? (
                          <button
                            onClick={() => handleStatusChange(plan.id, 'Published')}
                            className="bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 font-medium px-2.5 py-1.5 rounded-lg transition text-[11px] cursor-pointer"
                          >
                            Publish
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(plan.id, 'Draft')}
                            className="bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 font-medium px-2.5 py-1.5 rounded-lg transition text-[11px] cursor-pointer"
                          >
                            Draft
                          </button>
                        )}

                        <button
                          onClick={() => handleDeletePlan(plan.id)}
                          className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-500/10 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: USAGE & LIMIT ENFORCEMENT */}
      {activeTab === 'usage' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white font-heading flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-400" />
                Active Subscription Limit Enforcement Monitor
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Real-time tracking of center resources against the limits defined by your active <span className="text-amber-400 font-bold">{activePlan?.name || 'Pro'}</span> plan.
              </p>
            </div>

            {usage ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {renderLimitProgress(
                  'Learners Enrolled', 
                  usage.learnersCount, 
                  activePlan?.limits?.maxLearners ?? 50, 
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                )}

                {renderLimitProgress(
                  'Repetitions & Requests', 
                  usage.repetitionsCount, 
                  activePlan?.limits?.maxRepetitions ?? 100, 
                  <Layers className="w-4 h-4 text-emerald-400" />
                )}

                {renderLimitProgress(
                  'Parent Accounts', 
                  usage.parentsCount, 
                  activePlan?.limits?.maxParents ?? 50, 
                  <Users className="w-4 h-4 text-purple-400" />
                )}

                {renderLimitProgress(
                  'Admins & Staff', 
                  usage.adminsCount, 
                  activePlan?.limits?.maxAdmins ?? 5, 
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                )}

                {renderLimitProgress(
                  'Learning Centers', 
                  usage.centersCount, 
                  activePlan?.limits?.maxCenters ?? 3, 
                  <Building className="w-4 h-4 text-amber-400" />
                )}

                {renderLimitProgress(
                  'Storage Usage', 
                  usage.storageMBUsed, 
                  activePlan?.limits?.maxStorageMB ?? 2000, 
                  <HardDrive className="w-4 h-4 text-rose-400" />,
                  'MB'
                )}
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 text-sm">Loading usage metrics...</div>
            )}

            {/* Feature Access Grid */}
            <div className="pt-6 border-t border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-slate-200 font-heading">
                Feature Enforcement Matrix for Current Plan ({activePlan?.name}):
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className={`p-3 rounded-xl border flex items-center gap-2 ${
                  activePlan?.features?.financeFeatures ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-slate-800/40 border-slate-800 text-slate-500'
                }`}>
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Financial Management</span>
                </div>

                <div className={`p-3 rounded-xl border flex items-center gap-2 ${
                  !activePlan?.features?.advertisements ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}>
                  <BadgePercent className="w-4 h-4" />
                  <span>{activePlan?.features?.advertisements ? 'Ad-Supported' : 'Ad-Free Platform'}</span>
                </div>

                <div className={`p-3 rounded-xl border flex items-center gap-2 ${
                  activePlan?.features?.backup ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-slate-800/40 border-slate-800 text-slate-500'
                }`}>
                  <RefreshCw className="w-4 h-4" />
                  <span>Automated Backup</span>
                </div>

                <div className={`p-3 rounded-xl border flex items-center gap-2 ${
                  activePlan?.features?.advancedAnalytics ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-slate-800/40 border-slate-800 text-slate-500'
                }`}>
                  <BarChart3 className="w-4 h-4" />
                  <span>Advanced Analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SUBSCRIPTIONS LOG */}
      {activeTab === 'subscriptions' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-white font-heading flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-indigo-400" />
                Center Subscriptions & Renewal Log
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Audit records for active, pending, expired, and renewed center plans.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/60 text-slate-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-3">Subscription ID</th>
                  <th className="p-3">Center Name</th>
                  <th className="p-3">Plan</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Cycle</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Valid Until</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-800/30 transition">
                    <td className="p-3 font-bold text-white">{sub.id}</td>
                    <td className="p-3 font-sans">{sub.centerName}</td>
                    <td className="p-3 text-amber-400 font-bold">{sub.planName}</td>
                    <td className="p-3">{sub.price.toLocaleString()} {sub.currency}</td>
                    <td className="p-3">{sub.billingCycle}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        sub.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        sub.status === 'Trial' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                        sub.status === 'Pending' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        'bg-red-500/20 text-red-300 border border-red-500/30'
                      }`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">{sub.endDate}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleRenewSub(sub.id)}
                        className="bg-indigo-600/30 hover:bg-indigo-600/60 text-indigo-300 font-sans font-bold text-xs px-3 py-1 rounded-lg transition cursor-pointer"
                      >
                        Renew
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PLAN CREATION / EDIT MODAL (SUPER ADMIN) */}
      {showPlanModal && editingPlan && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-heading">
                  {editingPlan.id ? `Edit Plan: ${editingPlan.name}` : 'Create New Subscription Plan'}
                </h3>
                <p className="text-xs text-slate-400">Configure plan parameters, pricing, features, and strict resource limits.</p>
              </div>
              <button onClick={() => setShowPlanModal(false)} className="text-slate-400 hover:text-white p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlan} className="space-y-6 text-xs text-slate-300">
              
              {/* Basic Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Plan Code</label>
                  <input
                    type="text"
                    required
                    value={editingPlan.code || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, code: e.target.value.toUpperCase() })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    placeholder="e.g. ULTRA"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Plan Display Name</label>
                  <input
                    type="text"
                    required
                    value={editingPlan.name || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    placeholder="e.g. Ultra Academy"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-400 font-bold mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={editingPlan.description || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, description: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Price (XAF)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingPlan.price ?? 0}
                    onChange={(e) => setEditingPlan({ ...editingPlan, price: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Billing Cycle</label>
                  <select
                    value={editingPlan.billingCycle || 'Monthly'}
                    onChange={(e) => setEditingPlan({ ...editingPlan, billingCycle: e.target.value as any })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Yearly">Yearly</option>
                    <option value="One-Time">One-Time</option>
                    <option value="Lifetime">Lifetime</option>
                  </select>
                </div>
              </div>

              {/* Resource Limits Section */}
              <div className="border-t border-slate-800 pt-4 space-y-3">
                <h4 className="font-bold text-amber-400 text-sm font-heading flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Define Usage Limits (-1 = Unlimited):
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Max Centers</label>
                    <input
                      type="number"
                      value={editingPlan.limits?.maxCenters ?? 1}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        limits: { ...editingPlan.limits!, maxCenters: Number(e.target.value) }
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Max Admins</label>
                    <input
                      type="number"
                      value={editingPlan.limits?.maxAdmins ?? 5}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        limits: { ...editingPlan.limits!, maxAdmins: Number(e.target.value) }
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Max Parents</label>
                    <input
                      type="number"
                      value={editingPlan.limits?.maxParents ?? 50}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        limits: { ...editingPlan.limits!, maxParents: Number(e.target.value) }
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Max Learners</label>
                    <input
                      type="number"
                      value={editingPlan.limits?.maxLearners ?? 50}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        limits: { ...editingPlan.limits!, maxLearners: Number(e.target.value) }
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Max Repetitions</label>
                    <input
                      type="number"
                      value={editingPlan.limits?.maxRepetitions ?? 100}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        limits: { ...editingPlan.limits!, maxRepetitions: Number(e.target.value) }
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Storage (MB)</label>
                    <input
                      type="number"
                      value={editingPlan.limits?.maxStorageMB ?? 1000}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        limits: { ...editingPlan.limits!, maxStorageMB: Number(e.target.value) }
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Feature Toggles */}
              <div className="border-t border-slate-800 pt-4 space-y-3">
                <h4 className="font-bold text-indigo-400 text-sm font-heading">
                  Feature Permissions:
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center gap-2 cursor-pointer bg-slate-800/50 p-2.5 rounded-xl">
                    <input
                      type="checkbox"
                      checked={editingPlan.features?.financeFeatures ?? true}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        features: { ...editingPlan.features!, financeFeatures: e.target.checked }
                      })}
                      className="rounded accent-indigo-500"
                    />
                    <span>Finance & Billing Ledger</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer bg-slate-800/50 p-2.5 rounded-xl">
                    <input
                      type="checkbox"
                      checked={editingPlan.features?.backup ?? true}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        features: { ...editingPlan.features!, backup: e.target.checked }
                      })}
                      className="rounded accent-indigo-500"
                    />
                    <span>Automated Backup</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer bg-slate-800/50 p-2.5 rounded-xl">
                    <input
                      type="checkbox"
                      checked={editingPlan.features?.advancedAnalytics ?? false}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        features: { ...editingPlan.features!, advancedAnalytics: e.target.checked }
                      })}
                      className="rounded accent-indigo-500"
                    />
                    <span>Advanced Analytics</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer bg-slate-800/50 p-2.5 rounded-xl">
                    <input
                      type="checkbox"
                      checked={editingPlan.features?.advertisements ?? false}
                      onChange={(e) => setEditingPlan({
                        ...editingPlan,
                        features: { ...editingPlan.features!, advertisements: e.target.checked }
                      })}
                      className="rounded accent-indigo-500"
                    />
                    <span>Show Advertisements</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowPlanModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black transition cursor-pointer"
                >
                  Save Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUBSCRIBE / PLAN SWITCH MODAL */}
      {showSubscribeModal && selectedPlanForSub && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-heading flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Subscribe to {selectedPlanForSub.name}
                </h3>
                <p className="text-xs text-slate-400">Confirm plan selection and payment method.</p>
              </div>
              <button onClick={() => setShowSubscribeModal(false)} className="text-slate-400 hover:text-white p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 space-y-2">
                <div className="flex justify-between font-bold text-sm text-white">
                  <span>{selectedPlanForSub.name}</span>
                  <span className="text-amber-400 font-mono">
                    {selectedPlanForSub.price === 0 ? 'Free' : `${selectedPlanForSub.price.toLocaleString()} ${selectedPlanForSub.currency}`}
                  </span>
                </div>
                <p className="text-slate-400">{selectedPlanForSub.description}</p>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Billing Cycle</label>
                <select
                  value={selectedCycle}
                  onChange={(e) => setSelectedCycle(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  <option value="Monthly">Monthly Billing</option>
                  <option value="Yearly">Yearly Billing (15% Discount Applied)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Payment Method</label>
                <select
                  value={subPaymentMethod}
                  onChange={(e) => setSubPaymentMethod(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  <option value="MTN Mobile Money">MTN Mobile Money (+237 677 889 900)</option>
                  <option value="Orange Money">Orange Money (+237 699 000 111)</option>
                  <option value="Bank Transfer">Bank Wire Transfer (UBA Cameroon)</option>
                  <option value="Cash">Cash at Center Desk</option>
                </select>
              </div>

              <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-[11px] text-indigo-300">
                Note: Upon confirmation, resource limits for Learners, Repetitions, and Admins will instantly update across all portals.
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowSubscribeModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubscribePlan}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black transition cursor-pointer flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirm Subscription
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
