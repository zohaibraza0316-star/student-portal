// ==========================================
// PORTAL CONSTANTS, DEFAULT RATES & STATE
// ==========================================
const USERS_KEY = 'sms_portal_users_v1';
const SESSION_KEY = 'sms_portal_active_user';
const LEGACY_STORAGE_KEY = 'sms_portal_data_v2';
const THEME_KEY = 'sms_portal_dark_mode';

const IDB_NAME = 'RazaTutorsEnterpriseDB';
const IDB_VERSION = 1;
const IDB_STORE = 'portalState';

// Default Offline Exchange Rates (1 unit = PKR) — editable in Admin Setup
const DEFAULT_EXCHANGE_RATES = {
  PKR: 1,
  AED: 76,
  EUR: 300,
  USD: 278,
  GBP: 355,
  SAR: 74,
  CAD: 200,
  AUD: 182
};

// Dynamic Payment Details Getter (Reads from IndexedDB state.settings — zero hardcoded leaks)
const NAYAPAY_DETAILS = {
  get nayapayId() {
    return (typeof state !== 'undefined' && state.settings && state.settings.nayapayId) || 'Not Set (Admin Setup mein add karein)';
  },
  get accountNumber() {
    return (typeof state !== 'undefined' && state.settings && state.settings.nayapayAccount) || 'Not Set';
  },
  get iban() {
    return (typeof state !== 'undefined' && state.settings && state.settings.nayapayIban) || 'Not Set';
  }
};

// Runtime UI State
let currentLoggedInUser = null;
let isFinancialUnlocked = false;
let activeProofModalContext = null;
let studentsCurrentPage = 1;
let studentsPageSize = 10;
let currentReceiptPhone = '';
let currentReceiptText = '';

// Multi-Image Gallery & Sabaq Pending Uploads State
let pendingSabaqImages = [];
let activeGalleryImages = [];
let activeGalleryIndex = 0;
let isCompressingSabaqPhotos = false;
let activeExistingSabaqPhotoId = null;
let lastSyncedTodayStr = '';

const defaultSampleData = {
  students: [],
  fees: {},
  attendance: {},
  marks: [],
  sabaqLogs: [],
  demos: [],
  salaries: [],
  expenses: [],
  snapshots: {},
  settings: {
    academyName: 'Raza Tutors — Online Quran Academy',
    phone: '',
    email: '',
    logoDataUrl: '',
    financialPin: '1234',
    nayapayId: '',
    nayapayAccount: '',
    nayapayIban: '',
    exchangeRates: { ...DEFAULT_EXCHANGE_RATES }
  }
};

let state = JSON.parse(JSON.stringify(defaultSampleData));
