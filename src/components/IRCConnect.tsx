import React, { useState, useEffect, useRef } from 'react';
import { Send, Image as ImageIcon, FileText, Mic, Link as LinkIcon, Calendar, DollarSign, MessageSquare, Check, CheckCheck, Paperclip, Play, Square, User, ShieldCheck } from 'lucide-react';
import { ChatRole, ChatThread, ChatMessage, MessageType } from '../types';

interface IRCConnectProps {
  currentRole: ChatRole;
  currentUserName: string;
}

export const IRCConnect: React.FC<IRCConnectProps> = ({ currentRole, currentUserName }) => {
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [activeThread, setActiveThread] = useState<ChatThread | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [textInput, setTextInput] = useState('');
  const [activeMessageType, setActiveMessageType] = useState<MessageType>('text');
  
  // Attachments State
  const [mediaUrlInput, setMediaUrlInput] = useState('');
  const [fileNameInput, setFileNameInput] = useState('');
  const [fileSizeInput, setFileSizeInput] = useState('1.5 MB');
  const [linkUrlInput, setLinkUrlInput] = useState('');
  
  // Voice Recording Simulation State
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceTimer, setVoiceTimer] = useState(0);
  const voiceIntervalRef = useRef<any>(null);

  // Session Picker State
  const [sessionCodeInput, setSessionCodeInput] = useState('SES-2026-003');
  const [sessionSubjectInput, setSessionSubjectInput] = useState('Physics-Chemistry');
  const [sessionDateInput, setSessionDateInput] = useState('2026-08-09');
  const [sessionTimeInput, setSessionTimeInput] = useState('16:00 - 18:00');

  // Payment Picker State
  const [paymentRefInput, setPaymentRefInput] = useState('RCT-2026-001');
  const [paymentAmountInput, setPaymentAmountInput] = useState('85000');
  const [paymentStatusInput, setPaymentStatusInput] = useState('Confirmed');

  const [loadingThreads, setLoadingThreads] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchThreads = () => {
    setLoadingThreads(true);
    fetch(`/api/communication/threads?role=${currentRole}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setThreads(data);
          if (data.length > 0 && !activeThread) {
            setActiveThread(data[0]);
          }
        }
        setLoadingThreads(false);
      })
      .catch((err) => {
        console.error('Failed to load threads:', err);
        setLoadingThreads(false);
      });
  };

  useEffect(() => {
    fetchThreads();
  }, [currentRole]);

  const fetchMessages = (threadId: string) => {
    setLoadingMessages(true);
    fetch(`/api/communication/messages/${threadId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setMessages(data);
        }
        setLoadingMessages(false);
      })
      .catch((err) => {
        console.error('Failed to load messages:', err);
        setLoadingMessages(false);
      });
  };

  useEffect(() => {
    if (activeThread) {
      fetchMessages(activeThread.id);
    }
  }, [activeThread]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Voice recording simulation handler
  const handleToggleVoiceRecording = () => {
    if (isRecordingVoice) {
      clearInterval(voiceIntervalRef.current);
      setIsRecordingVoice(false);
    } else {
      setIsRecordingVoice(true);
      setVoiceTimer(0);
      setActiveMessageType('voice');
      voiceIntervalRef.current = setInterval(() => {
        setVoiceTimer((prev) => prev + 1);
      }, 1000);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;

    // Determine receiver
    const receiver = activeThread.participants.find((p) => p.role !== currentRole) || {
      role: 'Center' as ChatRole,
      name: 'Center Admin'
    };

    let msgPayload: any = {
      threadId: activeThread.id,
      senderRole: currentRole,
      senderName: currentUserName,
      receiverRole: receiver.role,
      receiverName: receiver.name,
      type: activeMessageType,
      text: textInput || (activeMessageType === 'voice' ? 'Audio Voice Message' : `[${activeMessageType.toUpperCase()}]`)
    };

    if (activeMessageType === 'image') {
      msgPayload.mediaUrl = mediaUrlInput || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop';
    } else if (activeMessageType === 'document') {
      msgPayload.fileName = fileNameInput || 'Repetition_Worksheet_Summary.pdf';
      msgPayload.fileSize = fileSizeInput;
      msgPayload.mediaUrl = '#';
    } else if (activeMessageType === 'voice') {
      msgPayload.voiceDurationSec = voiceTimer > 0 ? voiceTimer : 18;
      clearInterval(voiceIntervalRef.current);
      setIsRecordingVoice(false);
    } else if (activeMessageType === 'link') {
      msgPayload.linkUrl = linkUrlInput || 'https://innotech-repetition.com/portal';
    } else if (activeMessageType === 'session_related') {
      msgPayload.sessionInfo = {
        sessionCode: sessionCodeInput,
        subject: sessionSubjectInput,
        date: sessionDateInput,
        timeSlot: sessionTimeInput
      };
    } else if (activeMessageType === 'payment_related') {
      msgPayload.paymentInfo = {
        invoiceOrReceiptCode: paymentRefInput,
        amount: Number(paymentAmountInput),
        status: paymentStatusInput
      };
    }

    try {
      const res = await fetch('/api/communication/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msgPayload)
      });

      if (res.ok) {
        setTextInput('');
        setMediaUrlInput('');
        setFileNameInput('');
        setLinkUrlInput('');
        setActiveMessageType('text');
        setVoiceTimer(0);
        fetchMessages(activeThread.id);
        fetchThreads();
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  return (
    <div className="bg-[#1E293B] border border-white/10 rounded-3xl shadow-2xl overflow-hidden text-xs text-white flex flex-col md:flex-row h-[700px]">
      
      {/* THREADS SIDEBAR */}
      <div className="w-full md:w-80 border-r border-white/10 bg-slate-900/90 flex flex-col shrink-0">
        <div className="p-4 border-b border-white/10 bg-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#123B6D] p-2 rounded-xl text-[#F5B700]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-sm text-white">IRC CONNECT</h2>
              <p className="text-[10px] text-slate-400 font-mono">Role: {currentRole}</p>
            </div>
          </div>
          <span className="bg-[#18A558]/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Secure
          </span>
        </div>

        {/* Permissions Channel Filter Info */}
        <div className="p-3 bg-slate-950/60 border-b border-white/5 text-[10px] text-slate-400 leading-relaxed font-mono">
          {currentRole === 'Parent' && 'Allowed: Parent ↔ Center, Parent ↔ Admin'}
          {currentRole === 'Tutor' && 'Allowed: Admin ↔ Tutor'}
          {currentRole === 'Admin' && 'Allowed: Parent ↔ Admin, Admin ↔ Tutor, SuperAdmin ↔ Admin'}
          {currentRole === 'SuperAdmin' && 'Allowed: SuperAdmin ↔ Admin, Center Admin Channels'}
        </div>

        {/* Threads List */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/5">
          {loadingThreads ? (
            <div className="p-6 text-center text-slate-400 font-bold">Loading chat channels...</div>
          ) : threads.length === 0 ? (
            <div className="p-6 text-center text-slate-400">No active threads for role {currentRole}</div>
          ) : (
            threads.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveThread(t)}
                className={`w-full p-4 text-left transition-all hover:bg-slate-800/80 cursor-pointer flex flex-col gap-1 ${
                  activeThread?.id === t.id ? 'bg-slate-800 border-l-4 border-[#18A558]' : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-white text-xs truncate max-w-[170px]">{t.title}</h3>
                  <span className="text-[9px] text-slate-400 font-mono">{t.lastUpdated.split(' ')[1] || ''}</span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">{t.lastMessage}</p>
                <div className="flex justify-between items-center pt-1 text-[9px] font-mono text-slate-400">
                  <span className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">{t.channelType}</span>
                  {t.unreadCount > 0 && (
                    <span className="bg-[#F5B700] text-slate-950 font-bold px-1.5 py-0.2 rounded-full text-[9px]">
                      {t.unreadCount} new
                    </span>
                  )}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* CHAT MESSAGING WINDOW */}
      <div className="flex-1 flex flex-col bg-slate-900/50">
        {activeThread ? (
          <>
            {/* Thread Header */}
            <div className="p-4 border-b border-white/10 bg-slate-900/90 flex items-center justify-between">
              <div>
                <h2 className="font-heading font-extrabold text-sm text-white flex items-center gap-2">
                  {activeThread.title}
                </h2>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                  <span>Channel: {activeThread.channelType}</span>
                  <span>•</span>
                  <span>Participants: {activeThread.participants.map((p) => p.name).join(', ')}</span>
                </div>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {loadingMessages ? (
                <div className="text-center py-10 text-slate-400">Loading conversation history...</div>
              ) : messages.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  No messages yet in this channel. Start the conversation below!
                </div>
              ) : (
                messages.map((m) => {
                  const isMe = m.senderRole === currentRole;
                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] text-slate-400">
                        <span className="font-bold text-slate-300">{m.senderName} ({m.senderRole})</span>
                        <span>•</span>
                        <span className="font-mono">{m.timestamp}</span>
                      </div>

                      <div
                        className={`p-3.5 rounded-2xl max-w-md shadow-lg space-y-2 ${
                          isMe
                            ? 'bg-[#123B6D] text-white border border-sky-500/30 rounded-tr-none'
                            : 'bg-slate-800 text-slate-200 border border-white/10 rounded-tl-none'
                        }`}
                      >
                        {/* Text Message */}
                        {m.text && <p className="text-xs leading-relaxed">{m.text}</p>}

                        {/* Image Attachment */}
                        {m.type === 'image' && m.mediaUrl && (
                          <div className="rounded-xl overflow-hidden border border-white/10 mt-1">
                            <img src={m.mediaUrl} alt="Chat attachment" className="w-full max-h-48 object-cover" />
                          </div>
                        )}

                        {/* Document Attachment */}
                        {m.type === 'document' && (
                          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <FileText className="w-5 h-5 text-emerald-400" />
                              <div>
                                <p className="font-bold text-xs text-white">{m.fileName || 'Document.pdf'}</p>
                                <p className="text-[10px] text-slate-400 font-mono">{m.fileSize || '1.2 MB'}</p>
                              </div>
                            </div>
                            <a
                              href={m.mediaUrl || '#'}
                              download
                              className="bg-emerald-950 text-emerald-300 border border-emerald-500 px-2.5 py-1 rounded-lg font-bold text-[10px]"
                            >
                              Download
                            </a>
                          </div>
                        )}

                        {/* Voice Message */}
                        {m.type === 'voice' && (
                          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 flex items-center gap-3">
                            <button className="p-2 bg-[#18A558] text-white rounded-full hover:bg-emerald-600 transition-colors cursor-pointer">
                              <Play className="w-3.5 h-3.5 fill-current" />
                            </button>
                            <div className="flex-1 space-y-1">
                              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                <div className="w-2/3 h-full bg-[#F5B700]"></div>
                              </div>
                              <p className="text-[9px] text-slate-400 font-mono">
                                Voice Note ({m.voiceDurationSec || 15}s)
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Link Attachment */}
                        {m.type === 'link' && m.linkUrl && (
                          <a
                            href={m.linkUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2.5 rounded-xl bg-slate-900/80 border border-sky-500/30 block hover:bg-slate-900 transition-colors"
                          >
                            <p className="font-bold text-sky-400 text-xs flex items-center gap-1">
                              <LinkIcon className="w-3.5 h-3.5" /> Attached Link
                            </p>
                            <p className="text-[10px] text-slate-300 underline font-mono truncate">{m.linkUrl}</p>
                          </a>
                        )}

                        {/* Session-related Message */}
                        {m.type === 'session_related' && m.sessionInfo && (
                          <div className="p-3 rounded-xl bg-slate-900/90 border border-emerald-500/40 space-y-1">
                            <div className="flex items-center justify-between text-emerald-400 font-bold text-xs">
                              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Session Details</span>
                              <span className="font-mono text-[10px] text-amber-300">{m.sessionInfo.sessionCode}</span>
                            </div>
                            <p className="text-white font-bold">{m.sessionInfo.subject}</p>
                            <p className="text-[10px] text-slate-400 font-mono">
                              Date: {m.sessionInfo.date} • Slot: {m.sessionInfo.timeSlot}
                            </p>
                          </div>
                        )}

                        {/* Payment-related Message */}
                        {m.type === 'payment_related' && m.paymentInfo && (
                          <div className="p-3 rounded-xl bg-slate-900/90 border border-[#F5B700]/40 space-y-1">
                            <div className="flex items-center justify-between text-[#F5B700] font-bold text-xs">
                              <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> Payment Record</span>
                              <span className="font-mono text-[10px] text-emerald-300">{m.paymentInfo.status}</span>
                            </div>
                            <p className="text-white font-mono font-bold text-sm">
                              {m.paymentInfo.amount?.toLocaleString()} XAF
                            </p>
                            <p className="text-[10px] text-slate-400 font-mono">
                              Ref: {m.paymentInfo.invoiceOrReceiptCode}
                            </p>
                          </div>
                        )}

                        <div className="flex justify-end items-center gap-1 pt-0.5 text-[9px] text-slate-400 font-mono">
                          {m.isRead ? <CheckCheck className="w-3 h-3 text-sky-400" /> : <Check className="w-3 h-3 text-slate-500" />}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Panel & Type Selector */}
            <div className="p-4 border-t border-white/10 bg-slate-900/95 space-y-3">
              
              {/* Type Selector Bar */}
              <div className="flex gap-1 overflow-x-auto pb-1 text-[10px] font-bold border-b border-white/5">
                {[
                  { type: 'text', label: 'Text', icon: MessageSquare },
                  { type: 'image', label: 'Image', icon: ImageIcon },
                  { type: 'document', label: 'Document', icon: FileText },
                  { type: 'voice', label: 'Voice Note', icon: Mic },
                  { type: 'link', label: 'Link', icon: LinkIcon },
                  { type: 'session_related', label: 'Session', icon: Calendar },
                  { type: 'payment_related', label: 'Payment', icon: DollarSign },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setActiveMessageType(item.type as MessageType)}
                      className={`px-2.5 py-1 rounded-xl flex items-center gap-1 cursor-pointer transition-all ${
                        activeMessageType === item.type
                          ? 'bg-[#123B6D] text-[#F5B700] border border-sky-400/40'
                          : 'bg-slate-800 text-slate-400 hover:text-white border border-white/5'
                      }`}
                    >
                      <Icon className="w-3 h-3" /> {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Type Options */}
              {activeMessageType === 'image' && (
                <div className="p-2.5 bg-slate-950/80 rounded-2xl border border-white/10 space-y-2">
                  <span className="text-[10px] font-bold text-sky-400">Image Attachment URL / Upload Path:</span>
                  <input
                    type="url"
                    value={mediaUrlInput}
                    onChange={(e) => setMediaUrlInput(e.target.value)}
                    placeholder="https://images.unsplash.com/... or upload image path"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                </div>
              )}

              {activeMessageType === 'document' && (
                <div className="p-2.5 bg-slate-950/80 rounded-2xl border border-white/10 grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-400">File Name:</span>
                    <input
                      type="text"
                      value={fileNameInput}
                      onChange={(e) => setFileNameInput(e.target.value)}
                      placeholder="Worksheet_Aug2026.pdf"
                      className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-400">File Size:</span>
                    <input
                      type="text"
                      value={fileSizeInput}
                      onChange={(e) => setFileSizeInput(e.target.value)}
                      placeholder="1.5 MB"
                      className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                    />
                  </div>
                </div>
              )}

              {activeMessageType === 'voice' && (
                <div className="p-3 bg-slate-950/80 rounded-2xl border border-rose-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleToggleVoiceRecording}
                      className={`p-3 rounded-full font-bold cursor-pointer transition-colors ${
                        isRecordingVoice ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-800 text-rose-400 hover:bg-slate-700'
                      }`}
                    >
                      {isRecordingVoice ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
                    </button>
                    <div>
                      <p className="font-bold text-white text-xs">
                        {isRecordingVoice ? 'Recording Voice Message...' : 'Voice Recorder Ready'}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {isRecordingVoice ? `Duration: ${voiceTimer}s` : 'Click microphone to record audio note'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeMessageType === 'link' && (
                <div className="p-2.5 bg-slate-950/80 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-bold text-sky-400">Link URL:</span>
                  <input
                    type="url"
                    value={linkUrlInput}
                    onChange={(e) => setLinkUrlInput(e.target.value)}
                    placeholder="https://innotech-repetition.com/resource"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-sky-300 font-mono"
                  />
                </div>
              )}

              {activeMessageType === 'session_related' && (
                <div className="p-2.5 bg-slate-950/80 rounded-2xl border border-emerald-500/30 grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={sessionCodeInput}
                    onChange={(e) => setSessionCodeInput(e.target.value)}
                    placeholder="Session Code (SES-2026-003)"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-[11px]"
                  />
                  <input
                    type="text"
                    value={sessionSubjectInput}
                    onChange={(e) => setSessionSubjectInput(e.target.value)}
                    placeholder="Subject (Mathematics)"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white text-[11px]"
                  />
                </div>
              )}

              {activeMessageType === 'payment_related' && (
                <div className="p-2.5 bg-slate-950/80 rounded-2xl border border-[#F5B700]/30 grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={paymentRefInput}
                    onChange={(e) => setPaymentRefInput(e.target.value)}
                    placeholder="Receipt / Invoice Ref (RCT-2026-001)"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-[11px]"
                  />
                  <input
                    type="number"
                    value={paymentAmountInput}
                    onChange={(e) => setPaymentAmountInput(e.target.value)}
                    placeholder="Amount (XAF)"
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-amber-300 font-mono text-[11px]"
                  />
                </div>
              )}

              {/* Main Text Form */}
              <form onSubmit={handleSendMessage} className="flex gap-2 items-center">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={`Type your message or notes for ${activeThread.title}...`}
                  className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-900 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#18A558]"
                />
                <button
                  type="submit"
                  className="bg-[#18A558] text-white px-5 py-2.5 rounded-2xl font-extrabold hover:bg-emerald-700 transition-colors cursor-pointer flex items-center gap-1.5 border border-emerald-500"
                >
                  <Send className="w-4 h-4" /> Send
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 font-bold">
            Select a chat thread to view messages
          </div>
        )}
      </div>
    </div>
  );
};
