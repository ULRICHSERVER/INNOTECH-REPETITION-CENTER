export type Language = 'en' | 'fr';

export type UserRole = 'parent' | 'tutor' | 'admin' | 'superadmin';

export interface User {
  id: number;
  userCode: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  languagePref: Language;
  
  // Extended Parent Profile Fields
  username?: string;
  gender?: string;
  dateOfBirth?: string;
  nationality?: string;
  region?: string;
  division?: string;
  subdivision?: string;
  occupation?: string;
  employer?: string;
  phone1?: string;
  phone2?: string;
  whatsapp?: string;
  homeAddress?: string;
  preferredLanguage?: Language;
  profilePhoto?: string;
  communicationPref?: 'SMS' | 'WhatsApp' | 'Email' | 'Phone';
  emergencyContact?: string;
  notes?: string;
  accountStatus?: 'Active' | 'Pending_Verification' | 'Suspended';
  activationDate?: string;
  notificationPref?: {
    emailAlerts: boolean;
    smsAlerts: boolean;
    sessionReminders: boolean;
    paymentInvoices: boolean;
  };
}

export interface LearnerRecord {
  id: number;
  learnerCode: string;
  parentId: number;
  parentName?: string;
  fullName: string;
  gender?: 'Male' | 'Female';
  birthday?: string;
  schoolName?: string;
  academicLevel: string;
  centerId?: string;
  centerName?: string;
  category?: 'Primary' | 'Secondary' | 'University' | 'Workers';
  medicalNotes?: string;
  transportNeeded?: boolean;
  specialNeeds?: string;
  guardianName?: string;
  previousRepetition?: boolean;
  remarks?: string;
  
  // Academic Profile
  subjects: string[];
  targetGoal?: string;
  weakSubjects?: string[];
  preferredTutorGender?: 'Male' | 'Female' | 'Any';
  learningStyle?: 'Visual' | 'Auditory' | 'Practical Exercises' | 'Interactive Q&A';
  learningGoals: string;
  
  // Additional Attributes
  preferredSchedule?: string;
  notes?: string;
  documents?: { title: string; fileType: string; uploadDate: string }[];
  progressRecords?: { term: string; mathGrade: string; physicsGrade: string; comments: string }[];
  createdAt: string;
  status?: 'Active' | 'Archived';
}

export interface Repetition {
  id: number;
  repetitionCode: string;
  learnerId: number;
  learnerName: string;
  parentId: number;
  parentName: string;
  tutorId?: number;
  tutorName?: string;
  repetitionType: 'Physical' | 'Online';
  packageName: string;
  subjects: string[];
  weeklyHours: number;
  monthlyFee: number;
  tutorPayoutRate: number;
  locationAddress?: string;
  onlineMeetingLink?: string;
  status: 'pending_tutor' | 'active' | 'paused' | 'completed' | 'cancelled';
  startDate: string;
}

export interface RepetitionSession {
  id: number;
  repetitionId: number;
  learnerName: string;
  tutorName: string;
  sessionDate: string;
  startTime: string;
  endTime: string;
  topicCovered: string;
  exercisesDone: string;
  homeworkAssigned: string;
  tutorNotes: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  attendance: 'present' | 'absent' | 'late' | 'excused';
  verifiedByParent: boolean;
}

export interface Invoice {
  id: number;
  invoiceCode: string;
  repetitionId: number;
  parentName: string;
  learnerName: string;
  billingMonth: string;
  amountDue: number;
  amountPaid: number;
  dueDate: string;
  status: 'unpaid' | 'partially_paid' | 'paid' | 'overdue';
}

export interface PaymentReceipt {
  id: number;
  receiptCode: string;
  invoiceCode: string;
  parentName: string;
  amountPaid: number;
  paymentMethod: 'MTN MoMo' | 'Orange Money' | 'Credit Card' | 'Cash Deposit';
  transactionReference: string;
  paymentDate: string;
  receiptPdfUrl?: string;
}

export interface Announcement {
  id: number;
  titleEn: string;
  titleFr: string;
  contentEn: string;
  contentFr: string;
  date: string;
  important: boolean;
}

export interface NewsArticle {
  id: number;
  titleEn: string;
  titleFr: string;
  category: string;
  date: string;
  excerptEn: string;
  excerptFr: string;
}

export type RepetitionRequestStatus = 
  | 'New' 
  | 'Under Review' 
  | 'Contacted' 
  | 'Accepted' 
  | 'Waiting for Payment' 
  | 'Scheduled' 
  | 'Active' 
  | 'Completed' 
  | 'Cancelled' 
  | 'Rejected';

export interface RepetitionRequest {
  id: string; // Unique Repetition Request ID, e.g. REQ-2026-001
  repetitionType: 'Physical' | 'Online';
  service: string;
  category: 'Primary' | 'Secondary' | 'University' | 'Workers';
  type: 'Individual' | 'Small Group' | 'Family' | 'Exam Prep';
  subjects: string[];
  learnerInfo: {
    fullName: string;
    academicLevel: string;
    schoolName?: string;
    age?: number;
    medicalNotes?: string;
    specialNeeds?: string;
  };
  preferredSchedule: {
    days: string[];
    timeSlot: string;
    frequency?: string;
    duration?: string;
  };
  locationMode: {
    mode: 'Physical' | 'Online';
    address?: string;
    quarter?: string;
    centerBranch?: string;
  };
  parentContact: {
    fullName: string;
    phone: string;
    whatsapp?: string;
    email: string;
    address?: string;
  };
  message: string;
  status: RepetitionRequestStatus;
  createdAt: string;
  reviewNotes?: string;
}

export interface RepetitionSchedule {
  days: string[];
  startTime: string;
  endTime: string;
  frequency: string;
  sessionDuration: string;
  recurrence: string;
}

export interface RepetitionFinance {
  package: string;
  price: number;
  discount: number;
  amountPaid: number;
  amountDue: number;
  paymentDeadline: string;
  paymentStatus: 'Unpaid' | 'Partially_Paid' | 'Paid';
}

export interface RepetitionProgress {
  sessionCount: number;
  completedSessions: number;
  cancelledSessions: number;
  attendanceRate: string;
  notes: string;
  observations: string;
}

export interface RepetitionRecord {
  id: string; // Repetition ID, e.g. REP-2026-001
  repetitionCode: string;
  center: string;
  parent: {
    id?: number;
    name: string;
    phone: string;
    email: string;
  };
  learner: {
    id?: number;
    name: string;
    classLevel: string;
  };
  service: string;
  subjects: string[];
  tutor: {
    id?: number;
    name: string;
  };
  mode: 'Physical' | 'Online';
  location: string;
  startDate: string;
  endDate: string;
  status: 'pending_tutor' | 'active' | 'paused' | 'completed' | 'cancelled';
  schedule: RepetitionSchedule;
  finance: RepetitionFinance;
  progress: RepetitionProgress;
}

export interface GroupLearner {
  learnerCode: string;
  learnerName: string;
  classLevel: string;
  parentName: string;
  parentPhone: string;
  parentId?: number;
}

export interface RepetitionGroup {
  id: string;
  groupCode: string; // e.g. P-01, P-02, S-01, S-02, U-01, W-01, Evening, Weekend, Holiday, Online Morning, Online Night
  name: string;
  category: 'Primary' | 'Secondary' | 'University' | 'Workers';
  academicLevel: string;
  service: string;
  center: string;
  room: string;
  capacity: number;
  tutorId?: number;
  tutorName?: string;
  timetable: {
    days: string[];
    timeSlot: string;
  };
  deliveryMode: 'Physical' | 'Online';
  learners: GroupLearner[];
  attendanceRate: number;
  performanceScore: string;
  status: 'Active' | 'Full' | 'Archived';
}

export type RepetitionSessionStatus = 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';

export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused' | 'Cancelled' | 'Rescheduled';

export interface SessionDocument {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
}

export interface SessionRecord {
  id: string; // e.g. SES-2026-001
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  learner: {
    id?: number;
    name: string;
    code?: string;
    classLevel?: string;
  };
  subject: string;
  tutor: {
    id: number;
    name: string;
  };
  mode: 'Physical' | 'Online';
  location: string; // Room 101 or Google Meet URL
  attendance: AttendanceStatus;
  topic: string;
  notes: string;
  homework: string;
  documents: SessionDocument[];
  paymentStatus: 'Paid' | 'Unpaid' | 'Pending';
  groupCode?: string;
  repetitionCode?: string;
}

export interface MasterSchedule {
  id: string; // SCH-2026-001
  title: string;
  tutorId: number;
  tutorName: string;
  room: string;
  onlineLink?: string;
  days: string[]; // e.g. ['Monday', 'Wednesday', 'Friday']
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Custom';
  recurrence: string;
  duration: string;
  startDate: string;
  endDate: string;
  groupCode?: string;
  capacityLimit?: number;
  assignedLearnerCodes?: string[];
  assignedLearnerNames?: string[];
}

export interface TutorAssignment {
  id: string;
  tutorId: number;
  tutorName: string;
  title: string;
  groupCode: string;
  subject: string;
  dueDate: string;
  maxScore: number;
  instructions: string;
  createdAt: string;
}

export interface TutorMark {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  learnerCode: string;
  learnerName: string;
  score: number;
  maxScore: number;
  feedback: string;
  date: string;
}

export interface TutorPedagogyReport {
  id: string;
  tutorId: number;
  tutorName: string;
  learnerCode: string;
  learnerName: string;
  month: string;
  overallProgress: 'Excellent' | 'Good' | 'Needs Work';
  attendanceRate: string;
  strengths: string;
  areasForImprovement: string;
  pedagogicalPlan: string;
  createdAt: string;
}

export type PaymentMethod = 
  | 'Cash' 
  | 'Bank transfer' 
  | 'Mobile Money' 
  | 'Online payment' 
  | 'Card' 
  | 'Custom method';

export type PaymentStatus = 'Pending' | 'Confirmed' | 'Failed' | 'Refunded' | 'Cancelled';

export interface PaymentRecord {
  id: string; // PAY-2026-001
  parentName: string;
  parentId?: number;
  learnerName: string;
  repetitionCode: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  transactionRef: string;
  date: string;
  status: PaymentStatus;
  receiptNumber?: string;
  notes?: string;
}

export interface FinancialInvoice {
  id: string; // INV-2026-001
  invoiceNumber: string;
  parentName: string;
  parentId?: number;
  learnerName: string;
  repetitionCode: string;
  service: string;
  packageName: string;
  amount: number;
  discount: number;
  amountPaid: number;
  amountDue: number;
  paymentStatus: 'Unpaid' | 'Partially_Paid' | 'Paid' | 'Overdue';
  issueDate: string;
  dueDate: string;
  paymentInfo: string;
  branding: {
    centerName: string;
    address: string;
    phone: string;
    email: string;
  };
}

export interface FinancialReceipt {
  id: string; // RCT-2026-001
  receiptNumber: string;
  paymentId: string;
  invoiceNumber?: string;
  parentName: string;
  learnerName: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  date: string;
  transactionRef: string;
  centerName: string;
  branding: {
    centerName: string;
    address: string;
    phone: string;
    email: string;
  };
}

export type ExpenseCategory = 
  | 'Transport' 
  | 'Internet' 
  | 'Equipment' 
  | 'Teaching materials' 
  | 'Advertising' 
  | 'Staff/tutor payments' 
  | 'Platform costs' 
  | 'Other';

export interface ExpenseRecord {
  id: string; // EXP-2026-001
  category: ExpenseCategory;
  description: string;
  amount: number;
  currency: string;
  date: string;
  paidTo?: string;
  reference?: string;
  recordedBy: string;
}

export interface FinancialSummaryReport {
  period: 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';
  expectedRevenue: number;
  receivedRevenue: number;
  outstandingRevenue: number;
  totalExpenses: number;
  netEarnings: number;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  performedBy: string;
  role: string;
  timestamp: string;
  details: string;
}

export interface PublicRequest {
  id: string;
  parentName: string;
  email: string;
  phone: string;
  learnerName: string;
  learnerClass: string;
  repetitionType: 'Physical' | 'Online';
  servicePackage: string;
  subjects: string[];
  preferredDays: string[];
  preferredTime: string;
  address: string;
  status: RepetitionRequestStatus | 'Pending' | 'In_Review' | 'Assigned' | 'Closed';
  createdAt: string;
}

// ==========================================
// IRC CONNECT & NOTIFICATION TYPES (PROMPT 08)
// ==========================================

export type ChatRole = 'Parent' | 'Center' | 'Admin' | 'Tutor' | 'SuperAdmin';

export type ChatChannelType = 
  | 'Parent_Center' 
  | 'Parent_Admin' 
  | 'Admin_Tutor' 
  | 'SuperAdmin_Admin';

export type MessageType = 
  | 'text' 
  | 'image' 
  | 'document' 
  | 'voice' 
  | 'link' 
  | 'session_related' 
  | 'payment_related';

export interface ChatMessage {
  id: string;
  threadId: string;
  senderRole: ChatRole;
  senderName: string;
  receiverRole: ChatRole;
  receiverName: string;
  type: MessageType;
  text: string;
  mediaUrl?: string;
  fileName?: string;
  fileSize?: string;
  voiceDurationSec?: number;
  linkUrl?: string;
  sessionInfo?: {
    sessionCode: string;
    subject: string;
    date: string;
    timeSlot: string;
  };
  paymentInfo?: {
    invoiceOrReceiptCode: string;
    amount: number;
    status: string;
  };
  timestamp: string;
  isRead: boolean;
}

export interface ChatThread {
  id: string;
  title: string;
  participants: { role: ChatRole; name: string }[];
  channelType: ChatChannelType;
  lastMessage: string;
  lastUpdated: string;
  unreadCount: number;
}

export type ExternalChannelType = 'WhatsApp' | 'Phone' | 'Email' | 'SMS' | 'Telegram' | 'Other';

export interface ExternalChannelConfig {
  id: string;
  channel: ExternalChannelType;
  enabled: boolean;
  provider: string;
  apiKey?: string;
  senderAddress?: string;
  webhookUrl?: string;
  autoSyncNotifications: boolean;
  lastUpdated: string;
}

export type NotificationTrigger = 
  | 'new_repetition_request'
  | 'request_accepted'
  | 'session_scheduled'
  | 'session_changed'
  | 'session_cancelled'
  | 'payment_received'
  | 'payment_overdue'
  | 'new_message'
  | 'new_announcement'
  | 'new_promotion'
  | 'new_document'
  | 'backup_completed'
  | 'backup_failed'
  | 'system_maintenance';

export type NotificationDeliveryChannel = 'in_app' | 'push' | 'email' | 'sms' | 'whatsapp';

export interface NotificationRecord {
  id: string;
  recipientRole: ChatRole;
  recipientName: string;
  trigger: NotificationTrigger;
  title: string;
  message: string;
  category: 'General' | 'Session' | 'Payment' | 'System' | 'Message';
  isRead: boolean;
  isImportant: boolean;
  timestamp: string;
  deliveryChannels: NotificationDeliveryChannel[];
  actionLink?: string;
}

export type NotificationFilter = 'Unread' | 'Read' | 'All' | 'Important';

// ==========================================
// CONTENT MANAGEMENT SYSTEM (CMS) TYPES (PROMPT 09)
// ==========================================

export type CMSStatus = 'Draft' | 'Published' | 'Scheduled' | 'Archived';
export type CMSLanguage = 'en' | 'fr' | 'all';

export type NewsCategory = 
  | 'News' 
  | 'Article' 
  | 'Update' 
  | 'Tip' 
  | 'Educational' 
  | 'Promotion' 
  | 'Center Announcement';

export interface NewsItem {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  content: string;
  category: NewsCategory;
  author: string;
  date: string;
  status: CMSStatus;
  scheduledAt?: string;
  featured: boolean;
  language: CMSLanguage;
  createdAt: string;
  updatedAt: string;
}

export type AnnouncementType = 
  | 'Holiday schedule' 
  | 'New service' 
  | 'Temporary closure' 
  | 'Payment reminder' 
  | 'Important center message' 
  | 'New plan' 
  | 'New partnership' 
  | 'Maintenance' 
  | 'Other';

export type AnnouncementPriority = 'Normal' | 'Important' | 'Urgent' | 'Emergency';

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  type: AnnouncementType;
  priority: AnnouncementPriority;
  status: CMSStatus;
  scheduledAt?: string;
  language: CMSLanguage;
  author: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt?: string;
}

export type FAQCategory = 
  | 'General' 
  | 'Enrollment' 
  | 'Payments & Pricing' 
  | 'Tutors & Classes' 
  | 'Schedule' 
  | 'Technical';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
  language: CMSLanguage;
  status: CMSStatus;
  displayOrder: number;
  createdAt: string;
  updatedAt?: string;
}

export interface PublicPageInfo {
  id: string;
  sectionKey: string; // e.g. 'hero_banner', 'about_center', 'contact_info', 'operating_hours', 'features'
  title: string;
  subtitle?: string;
  content: string;
  bannerImage?: string;
  metaData?: Record<string, any>;
  language: CMSLanguage;
  updatedBy: string;
  updatedAt: string;
}

// ==========================================
// PLANS, SUBSCRIPTIONS & LIMITS TYPES (PROMPT 10)
// ==========================================

export type PlanStatus = 'Draft' | 'Published' | 'Active' | 'Inactive' | 'Archived';
export type BillingCycle = 'Monthly' | 'Yearly' | 'One-Time' | 'Lifetime';
export type SubscriptionStatus = 'Active' | 'Pending' | 'Expired' | 'Cancelled' | 'Suspended' | 'Trial';

export interface PlanFeatures {
  chat: boolean;
  reports: boolean;
  financeFeatures: boolean;
  advertisements: boolean; // true = contains ads, false = ad-free
  offlineStorage: boolean;
  backup: boolean;
  advancedAnalytics: boolean;
}

export interface PlanLimits {
  maxCenters: number; // -1 or 999999 for unlimited
  maxAdmins: number;
  maxParents: number;
  maxLearners: number;
  maxRepetitions: number; // Max active sessions or repetition requests
  maxStorageMB: number;
}

export interface IRCPlan {
  id: string;
  code: string; // 'FREE' | 'PRO' | 'PREMIUM' | 'UNLIMITED'
  name: string;
  description: string;
  price: number;
  currency: string;
  billingCycle: BillingCycle;
  features: PlanFeatures;
  limits: PlanLimits;
  status: PlanStatus;
  isPopular?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CenterSubscription {
  id: string;
  centerId: string;
  centerName: string;
  planId: string;
  planCode: string;
  planName: string;
  price: number;
  currency: string;
  billingCycle: BillingCycle;
  status: SubscriptionStatus;
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  paymentMethod?: string;
  trialEndsAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UsageStats {
  centersCount: number;
  adminsCount: number;
  parentsCount: number;
  learnersCount: number;
  repetitionsCount: number;
  storageMBUsed: number;
}

export interface PlanLimitCheckResult {
  allowed: boolean;
  resource: string;
  currentUsage: number;
  limit: number;
  message?: string;
  planName?: string;
}

export type AdCategory = 
  | 'Academic Repetition' 
  | 'Exam Preparation' 
  | 'Special Skills' 
  | 'Center Promotion' 
  | 'Sponsor & Partner' 
  | 'Educational Material' 
  | 'Tutor Hiring' 
  | 'Event & Workshop';

export type AdType = 'Flyer' | 'Text' | 'Link' | 'Video' | 'Interactive';

export type AdPlacement = 'HeaderBanner' | 'SidebarWidget' | 'InFeedCard' | 'ModalPopup' | 'TopBarStrip';

export type AdTargetAudience = 'All' | 'Parents' | 'Tutors' | 'Center Admins' | 'Students';

export type AdStatus = 'Draft' | 'Active' | 'Paused' | 'Scheduled' | 'Expired';

export interface Advertisement {
  id: string;
  title: string;
  category: AdCategory;
  type: AdType;
  placement: AdPlacement;
  targetAudience: AdTargetAudience;
  status: AdStatus;
  
  // Specific Type Content Data
  flyerUrl?: string;
  aspectRatio?: '1:1' | '16:9' | '4:5';
  headline?: string;
  subheadline?: string;
  bodyText?: string;
  bulletPoints?: string[];
  
  // Action Link Data
  actionUrl?: string;
  actionText?: string;
  isExternalLink?: boolean;
  buttonIcon?: string;
  
  // Media Data
  videoUrl?: string;
  videoThumbnail?: string;
  
  // Interactive Data
  pollQuestion?: string;
  pollOptions?: string[];
  
  // Styling & Design
  themeColor?: string;
  bgGradient?: string;
  badgeTag?: string;
  
  // Schedule & Campaign Limits
  startDate: string;
  endDate?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Featured';
  language: 'all' | 'en' | 'fr';
  targetCities?: string[];
  
  // Metrics & Stats
  impressionsCount: number;
  clicksCount: number;
  
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export type PageType = 'Home' | 'News' | 'Announcements' | 'FAQs' | 'Services' | 'IRC' | 'Plans' | 'PublicPage';

export type UserSegmentRole = 'Guest' | 'Student' | 'Parent' | 'Tutor' | 'CenterAdmin' | 'SystemAdmin';

export type UserPlanTier = 'Free' | 'Pro' | 'Premium' | 'Unlimited';

export type UserEngagementSegment = 'NewVisitor' | 'ActiveLearner' | 'Inactive' | 'HighIntent';

export type PlacementFrequencyCap = 'EveryPage' | 'OncePerSession' | 'OncePer24Hours' | 'Max3PerDay';

export type PlacementPriorityStrategy = 'PriorityFirst' | 'Random' | 'HighestCTR' | 'RoundRobin';

export type PlacementFallback = 'ShowDefaultPromo' | 'CollapseSlot' | 'ShowCustomHTML';

export interface PlacementRuleConfig {
  id: string;
  placement: AdPlacement | 'FooterBanner';
  name: string;
  description: string;
  isEnabled: boolean;
  
  // Page Types targeting
  targetPages: PageType[];
  routePathPatterns?: string[];
  excludedRoutePatterns?: string[];

  // User Segments targeting
  allowedUserRoles: UserSegmentRole[];
  allowedPlanTiers: UserPlanTier[];
  allowedLanguages: ('all' | 'en' | 'fr')[];
  allowedCities?: string[];
  allowedEngagementSegments?: UserEngagementSegment[];

  // Delivery & Frequency Rules
  maxAdsPerPage: number;
  autoRotateIntervalSeconds: number; // 0 = disabled
  frequencyCap: PlacementFrequencyCap;
  priorityStrategy: PlacementPriorityStrategy;
  fallbackBehavior: PlacementFallback;
  customFallbackText?: string;

  // Layout & Presentation
  containerClassName?: string;
  maxHeightPx?: number;
  stickyOnScroll?: boolean;
  dismissibleByUser?: boolean;

  updatedAt: string;
  updatedBy?: string;
}

// --- OFFLINE & SYNCHRONIZATION ENGINE TYPES ---
export type NetworkSyncStatus = 'Online' | 'Offline' | 'Syncing' | 'Synced' | 'Sync Failed' | 'Pending Changes';

export type OfflineActionType =
  | 'add_learner'
  | 'edit_learner'
  | 'add_session'
  | 'record_attendance'
  | 'add_payment'
  | 'add_expense'
  | 'create_note'
  | 'update_schedule'
  | 'send_message';

export interface QueuedSyncAction {
  actionId: string; // Unique nonce for replay attack prevention
  actionType: OfflineActionType;
  payload: any;
  timestamp: string;
  user: string;
  deviceId: string;
  version: number;
  status: 'pending' | 'syncing' | 'failed' | 'conflict' | 'synced';
  attempts: number;
  lastErrorMessage?: string;
  isFinancial: boolean;
  financialAuditHash?: string;
}

export type ConflictResolutionOption = 'Keep local' | 'Keep server' | 'Merge' | 'Ask authorized administrator';

export interface SyncConflict {
  id: string;
  actionId: string;
  actionType: OfflineActionType;
  entityType: string;
  entityId: string;
  record: string; // Record label
  timestamp: string;
  user: string;
  deviceId: string;
  version: number;
  localData: any;
  serverData: any;
  status: 'Unresolved' | 'KeepLocal' | 'KeepServer' | 'Merged' | 'EscalatedToAdmin';
  resolutionStrategy?: ConflictResolutionOption;
  resolvedBy?: string;
  resolvedAt?: string;
}

export interface SyncBatchResultItem {
  actionId: string;
  actionType: OfflineActionType;
  status: 'SUCCESS' | 'CONFLICT' | 'VALIDATION_ERROR' | 'REPLAY_IGNORED';
  message: string;
  serverEntityId?: string;
  conflictDetails?: SyncConflict;
  financialAuditHash?: string;
}

export interface SyncBatchResponse {
  success: boolean;
  processedCount: number;
  failedCount: number;
  conflictCount: number;
  results: SyncBatchResultItem[];
  timestamp: string;
}

export interface OfflineBootstrapData {
  parents: any[];
  learners: any[];
  repetitions: any[];
  schedules: any[];
  sessions: any[];
  attendance: any[];
  payments: any[];
  expenses: any[];
  notes: any[];
  messages: any[];
  settings: any;
  publicPages: any[];
  lastSyncedAt: string;
  serverVersion: string;
}





