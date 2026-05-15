export type Language = "en" | "kn";

export interface Translations {
  welcome: string;
  from: string;
  to: string;
  search: string;
  bookNow: string;
  myTrips: string;
  tracking: string;
  settings: string;
  otpSent: string;
  login: string;
  phonePlaceholder: string;
  languageSelect: string;
  occupancy: string;
  low: string;
  medium: string;
  high: string;
  eta: string;
  emergency: string;
  driverContact: string;
  nearbyStops: string;
  weatherTitle: string;
  routes: string;
  admin: string;
  driver: string;
}

const translations: Record<Language, Translations> = {
  en: {
    welcome: "Namma Yatri Village Bus",
    from: "From Village",
    to: "To Village",
    search: "Search Buses",
    bookNow: "Book Now",
    myTrips: "My Trips",
    tracking: "Live Track",
    settings: "Settings",
    otpSent: "OTP sent to your phone",
    login: "Login",
    phonePlaceholder: "Enter Phone Number",
    languageSelect: "Select Language",
    occupancy: "Occupancy",
    low: "Low",
    medium: "Medium",
    high: "High",
    eta: "ETA",
    emergency: "Emergency SOS",
    driverContact: "Contact Driver",
    nearbyStops: "Nearby Stops",
    weatherTitle: "Village Weather",
    routes: "Village Routes",
    admin: "Admin",
    driver: "Driver"
  },
  kn: {
    welcome: "ನಮ್ಮ ಯಾತ್ರಿ ಗ್ರಾಮ ಬಸ್",
    from: "ಯಾವ ಊರಿನಿಂದ",
    to: "ಯಾವ ಊರಿಗೆ",
    search: "ಬಸ್ ಹುಡುಕಿ",
    bookNow: "ಬುಕ್ ಮಾಡಿ",
    myTrips: "ನನ್ನ ಪ್ರಯಾಣಗಳು",
    tracking: "ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್",
    settings: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    otpSent: "ನಿಮ್ಮ ಫೋನ್‌ಗೆ OTP ಕಳುಹಿಸಲಾಗಿದೆ",
    login: "ಲಾಗಿನ್",
    phonePlaceholder: "ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
    languageSelect: "ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ",
    occupancy: "ಬಸ್ ತುಂಬಿದಿಕೆ",
    low: "ಕಡಿಮೆ",
    medium: "ಮಧ್ಯಮ",
    high: "ಹೆಚ್ಚು",
    eta: "ಬರುವ ಸಮಯ",
    emergency: "ತುರ್ತು ಪರಿಸ್ಥಿತಿ",
    driverContact: "ಚಾಲಕರನ್ನು ಸಂಪರ್ಕಿಸಿ",
    nearbyStops: "ಹತ್ತಿರದ ನಿಲ್ದಾಣಗಳು",
    weatherTitle: "ಹಳ್ಳಿಯ ಹವಾಮಾನ",
    routes: "ಗ್ರಾಮ ಮಾರ್ಗಗಳು",
    admin: "ಅಡ್ಮಿನ್",
    driver: "ಚಾಲಕ"
  }
};

export const getTranslation = (lang: Language): Translations => translations[lang];
