import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";
import { motion } from "motion/react";
import { Phone, ChevronRight, Languages, LogIn } from "lucide-react";

const Login: React.FC = () => {
  const { t, setLanguage, language } = useAppContext();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/admin-restricted-operation' || err.code === 'auth/popup-blocked' || err.code === 'auth/popup-closed-by-user') {
        setError("Login restricted or blocked. Launching Demo Mode...");
        // Simulate a successful login for the prototype session
        setTimeout(() => {
          localStorage.setItem("demo_user", JSON.stringify({ uid: "demo-123", name: "Guest Villager" }));
          window.location.reload(); 
        }, 1500);
      } else {
        setError(err.message || "Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    setLoading(true);
    setError("Entering as Guest...");
    setTimeout(() => {
      localStorage.setItem("demo_user", JSON.stringify({ uid: "demo-123", name: "Guest Villager" }));
      window.location.reload();
    }, 800);
  };

  const handlePhoneLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    handleGuestLogin();
  };

  return (
    <div className="flex flex-col h-screen bg-green-50 max-w-md mx-auto relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-50 -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-50 -ml-32 -mb-32" />

      <div className="flex-1 flex flex-col justify-center px-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3" id="app_logo">
            <Languages className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-green-900 mb-2 leading-tight">
            {t.welcome}
          </h1>
          <p className="text-green-700 opacity-80">
            {language === 'en' ? 'Traveling through villages made easy' : 'ಹಳ್ಳಿಗಳ ಪ್ರಯಾಣ ಈಗ ಸುಗಮ'}
          </p>
        </motion.div>

        <form onSubmit={handlePhoneLogin} className="space-y-4">
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600" size={20} />
            <input
              type="tel"
              placeholder={t.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white border-2 border-green-100 rounded-xl py-4 pl-12 pr-4 focus:border-green-600 outline-none transition-all shadow-sm h-14"
              id="phone_input"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !phone}
            className="w-full bg-green-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-green-200 disabled:opacity-50 h-14"
            id="login_btn"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                {t.login}
                <ChevronRight size={20} />
              </>
            )}
          </button>
        </form>

        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1 h-px bg-green-100" />
          <span className="text-[10px] font-bold text-green-300 uppercase tracking-widest">OR</span>
          <div className="flex-1 h-px bg-green-100" />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="bg-white border-2 border-green-100 text-green-700 font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all h-14 text-xs"
            id="google_signin"
          >
            <LogIn size={16} className="text-green-600" />
            Google
          </button>
          
          <button
            onClick={handleGuestLogin}
            disabled={loading}
            className="bg-white border-2 border-green-100 text-green-700 font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all h-14 text-xs"
            id="guest_signin"
          >
            Enter as Guest
          </button>
        </div>

        {error && (
          <p className="mt-4 text-xs text-red-500 text-center font-medium bg-red-50 p-2 rounded-lg border border-red-100">
            {error}
          </p>
        )}

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => setLanguage("kn")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              language === "kn" ? "bg-green-600 text-white shadow-md" : "bg-white text-green-700 border border-green-100"
            }`}
          >
            ಕನ್ನಡ
          </button>
          <button
            onClick={() => setLanguage("en")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              language === "en" ? "bg-green-600 text-white shadow-md" : "bg-white text-green-700 border border-green-100"
            }`}
          >
            English
          </button>
        </div>
      </div>

      <div className="p-8 text-center text-xs text-green-800 opacity-50 uppercase tracking-widest font-bold">
        Inspired by KSRTC & Namma Yatri
      </div>
    </div>
  );
};

export default Login;
