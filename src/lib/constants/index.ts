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
   

   
} as const;


// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "faan_auth_token",
  USER_DATA: "faan_user_data",
  METER_NUMBER: "meter_number",
  REMEMBER_METER: "faan_remember_meter",
} as const;

export const APP_CONFIG = {
  APP_NAME: "Idea8Lab",
  SUPPORT_EMAIL: "  ",
  CALENDLY_LINK: "https://calendly.com/idea8lab-info/30min",
} as const;