import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, getTranslation, Translations } from "../i18n";
import { auth, db } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  user: User | null;
  loading: boolean;
  userProfile: any;
  refreshProfile: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem("lang") as Language) || "en";
  });
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isDemo, setIsDemo] = useState(false);

  const t = getTranslation(language);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lang", lang);
  };

  const refreshProfile = async (u: any) => {
    if (u) {
      if (isDemo || u.uid === "demo-123") {
        setUserProfile({
          uid: u.uid,
          name: "Guest Villager",
          phone: "9988776655",
          role: "passenger",
          language: language,
          createdAt: new Date().toISOString()
        });
        return;
      }

      try {
        const docSnap = await getDoc(doc(db, "users", u.uid));
        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        } else {
          // Create initial profile if missing
          const newProfile = {
            uid: u.uid,
            name: u.displayName || "Villager",
            phone: u.phoneNumber || "",
            role: "passenger",
            language: language,
            createdAt: new Date().toISOString()
          };
          await setDoc(doc(db, "users", u.uid), newProfile);
          setUserProfile(newProfile);
        }
      } catch (e) {
        console.error("Firestore Profile Error:", e);
        // Fallback for profile
        setUserProfile({
          uid: u.uid,
          name: "Villager",
          phone: "",
          role: "passenger",
          language: language,
          createdAt: new Date().toISOString()
        });
      }
    }
  };

  useEffect(() => {
    // Check for demo user first
    const demoUser = localStorage.getItem("demo_user");
    if (demoUser) {
      const parsedUser = JSON.parse(demoUser);
      setUser(parsedUser as any);
      setIsDemo(true);
      refreshProfile(parsedUser);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        await refreshProfile(u);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, [language, isDemo]);

  return (
    <AppContext.Provider value={{ language, setLanguage, t, user, loading, userProfile, refreshProfile }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};
