import React from "react";
import { useAppContext } from "../context/AppContext";
import { User, Bell, Shield, HelpCircle, LogOut, ChevronRight, Globe, Moon } from "lucide-react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

const Settings: React.FC = () => {
  const { t, language, setLanguage, userProfile } = useAppContext();

  const handleLogout = async () => {
    localStorage.removeItem("demo_user");
    await signOut(auth);
    window.location.reload();
  };

  const sections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Profile Information", sub: userProfile?.name || "Villager" },
        { icon: Globe, label: t.languageSelect, sub: language === "en" ? "English" : "ಕನ್ನಡ", onClick: () => setLanguage(language === "en" ? "kn" : "en") },
      ]
    },
    {
      title: "Preferences",
      items: [
        { icon: Bell, label: "Notifications", sub: "Delays, Bookings, Weather" },
        { icon: Moon, label: "Appearance", sub: "System Theme" },
      ]
    },
    {
      title: "Support",
      items: [
        { icon: Shield, label: "Privacy Policy" },
        { icon: HelpCircle, label: "Help & Support" },
      ]
    }
  ];

  return (
    <div className="pb-8">
      {/* Profile Header */}
      <div className="bg-white p-8 border-b border-slate-100 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center text-3xl font-bold text-green-700 mb-4 border-4 border-white shadow-lg">
          {userProfile?.name?.[0] || "U"}
        </div>
        <h2 className="text-xl font-bold text-slate-800">{userProfile?.name}</h2>
        <p className="text-sm text-slate-500 font-medium">{userProfile?.phone}</p>
        <span className="mt-3 px-3 py-1 bg-green-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
          {userProfile?.role}
        </span>
      </div>

      <div className="p-4 space-y-6">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="px-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
              {section.title}
            </h3>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              {section.items.map((item, i) => (
                <button
                  key={i}
                  onClick={item.onClick}
                  className={`w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors ${
                    i !== section.items.length - 1 ? "border-b border-slate-50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-50 rounded-lg text-slate-500">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{item.label}</p>
                      {item.sub && <p className="text-[10px] text-slate-400 font-bold">{item.sub}</p>}
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-green-700 rounded-3xl p-6 text-white shadow-xl shadow-green-100 overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="font-bold mb-2">Developed for Rural India</h3>
            <p className="text-xs opacity-80 leading-relaxed">
              This prototype demonstrates a full-stack solution for village transportation in Karnataka, featuring real-time Firestore tracking, Google Auth, and bilingual support.
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-red-50 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors active:scale-95 transition-all focus:outline-none"
        >
          <LogOut size={20} />
          Sign Out
        </button>

        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-8">
          Version 1.0.0 • Made in Karnataka 🌾
        </p>
      </div>
    </div>
  );
};

export default Settings;
