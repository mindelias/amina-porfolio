export const ROUTE_PATHS = {
  // Root
  HOME: '/',
  
  // Auth Routes
  AUTH: {
    BASE: '/',
    LOGIN: '/login',
    HOME: '/idea8lab',
    MFA_LOGIN: '/auth/mfa',
    ONBOARDING: '/auth/onboarding',
    VERIFY: '/auth/verify',

    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    CHANGE_PASSWORD: '/change-password',
    LINK_SENT: '/link-sent',
    SUCCESS: '/success',
  },
  
  // App Routes
  APP: {
    BASE: '/app',
    DASHBOARD: '/dashboard',
    PROFILE: '/profile',
    SETTINGS: '/settings',
    BILLING: '/app/billing',
    USAGE: '/app/usage',
    SUPPORT: '/app/support'
  },
  
  // Public Routes
  PUBLIC: {
    ABOUT: '/about',
    CONTACT: '/contact',
    PRIVACY: '/privacy',
    TERMS: '/terms',
    NOT_FOUND: '/404',
    UNAUTHORIZED: '/unauthorized',
    SERVER_ERROR: '/500'
  }
} as const;


export const API_ENDPOINTS = {
  BASE_URL: "https://emsapitest.avitechng.com",
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
  SEND_CODE: "/self/send-otp",
  VERIFY_CODE: "/self/validate-otp",
  RESEND_CODE: "/api/auth/resend-code",
  LOGIN: "/self/login",
  REGISTER: "/register-user",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/password-reset",


  //settings 
  UPDATE_PROFILE: "/self/update-user",
  CHANGE_PASSWORD: "/self/change-password",
  ENABLE_2FA: "/self/enable-2fa",
  CONFIRM_2FA: "/self/verify-2fa",
  DISABLE_2FA: "/self/disable-2fa",
  GET_PROFILE: "/settings/profile",

  // Buy Power
  GENERATE_INVOICE: "/self/generate-invoice",
  VERIFY_AND_GENERATE_TOKEN: '/self/generate-token',
  VERIFY_PAYMENT: "/self/verify-payment",

  BUY_POWER_SUMMARY: "/self/buy-power-summary",
  VENDING_HISTORY: "/self/vending-history",
  VENDING_HISTORY_DETAILS: "/self/vending-history-details",
  DOWNLOAD_INVOICE: "/self/download-invoice",
  DOWNLOAD_RECEIPT: "/self/get-receipt", 
  GEN_TRANS_ID: "/self/get-transactionId",

  CMS_FAQ: "/Faq/GetProductFaqs",
} as const;


// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "faan_auth_token",
  USER_DATA: "faan_user_data",
  METER_NUMBER: "meter_number",
  REMEMBER_METER: "faan_remember_meter",
} as const;

export const PRODUCT_NAME = "EMS Self-Service Portal";
export const PAYMENT_STATUS = {
  UNPAID: "Unpaid invoice",
  PAID: "Paid invoice",
  AWAITING_VENDING: "Awaiting vending",
  SUCCESS: "Successful",  
  PENDING: "Pending",
  FAILED: "Failed",
};