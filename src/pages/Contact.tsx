import React, { useState } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface ContactProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Contact: React.FC<ContactProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setSubmitting(false);

      if (data.success) {
        setFeedback({ type: 'success', msg: data.message });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setFeedback({ type: 'error', msg: data.message || 'Something went wrong while saving your message. Please try again.' });
      }
    } catch (err) {
      setSubmitting(false);
      setFeedback({ type: 'error', msg: 'Something went wrong while saving your message. Please try again.' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {t.nav.contact}
        </span>
        <h1 className="text-3xl font-extrabold font-heading text-white">
          {lang === 'en' ? 'Contact Center Administration' : 'Contacter l\'Administration du Centre'}
        </h1>
        <p className="text-slate-400 text-sm">
          Have questions about repetition programs, tutor certification, or pricing? Send us a message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Information */}
        <div className="lg:col-span-5 bg-[#123B6D] text-white p-8 rounded-3xl space-y-6 shadow-2xl border border-white/10 border-b-8 border-[#F5B700]">
          <h2 className="text-xl font-heading font-bold text-[#F5B700]">INNOTECH REPETITION CENTER</h2>
          <p className="text-xs text-slate-200 leading-relaxed italic">"{t.slogan}"</p>

          <div className="space-y-4 text-xs text-slate-200 pt-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Central Office Address</p>
                <p>Innotech Building, Tech Quarter, Douala & Yaoundé, Cameroon</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Direct Phone / WhatsApp</p>
                <p>+237 670 000 111 / +237 690 000 222</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Official Email</p>
                <p>contact@innotech-repetition.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[#1E293B] p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
          <h2 className="text-lg font-heading font-bold text-white">Send Us a Direct Message</h2>

          {feedback && (
            <div className={`p-4 rounded-xl text-xs flex items-center gap-2 ${
              feedback.type === 'success' ? 'bg-[#18A558]/20 text-emerald-300 border border-[#18A558]/40' : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
            }`}>
              {feedback.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
              <span>{feedback.msg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Phone / WhatsApp *</label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Tutor Application / Package Query"
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Your Message *</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-white font-bold px-6 py-3 rounded-xl transition-colors text-xs shadow-md flex items-center gap-2 border border-[#F5B700]/30"
            >
              <Send className="w-4 h-4 text-[#F5B700]" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
