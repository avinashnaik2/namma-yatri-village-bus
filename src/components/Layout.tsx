import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Home, MapPin, Ticket, Settings, ShieldAlert, Truck } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

const Layout: React.FC = () => {
  const { t, userProfile } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: t.welcome.split(" ")[0], path: "/" },
    { icon: Ticket, label: t.myTrips, path: "/my-trips" },
    { icon: Settings, label: t.settings, path: "/settings" },
  ];

  if (userProfile?.role === "admin") {
    navItems.splice(2, 0, { icon: ShieldAlert, label: t.admin, path: "/admin" });
  }

  if (userProfile?.role === "driver") {
    navItems.splice(2, 0, { icon: Truck, label: t.driver, path: "/driver" });
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden max-w-md mx-auto bg-white shadow-xl relative">
      {/* Header */}
      <header className="bg-green-700 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="font-bold text-lg tracking-tight">{t.welcome}</h1>
        <div className="w-8 h-8 rounded-full bg-green-200 border-2 border-white flex items-center justify-center text-green-800 font-bold text-xs">
          {userProfile?.name?.charAt(0) || "U"}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 bg-slate-50">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-6 py-2 flex justify-between items-center z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? "text-green-700" : "text-slate-400"
              }`}
            >
              <item.icon size={isActive ? 24 : 20} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] font-medium ${isActive ? "opacity-100" : "opacity-70"}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="w-1 h-1 rounded-full bg-green-700"
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
