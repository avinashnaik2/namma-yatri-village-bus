import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Search, MapPin, Navigation, Siren, CloudSun, ArrowRightLeft, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const villages = ["Mandya", "Ramanagara", "Channapatna", "Maddur", "Kanakapura", "Magadi", "Mysuru"];

const Home: React.FC = () => {
  const { t, language } = useAppContext();
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetch("/api/weather")
      .then(res => res.json())
      .then(data => setWeather(data));
  }, []);

  const handleSearch = () => {
    // Navigate to a result page or open a modal
    // For now, let's just go to a dummy route id
    if (from && to) navigate(`/book/route-123?from=${from}&to=${to}`);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Weather Widget */}
      {weather && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-4 text-white shadow-lg flex justify-between items-center"
        >
          <div className="space-y-1">
            <h3 className="text-xs font-bold opacity-80 uppercase tracking-wider">{t.weatherTitle}</h3>
            <p className="text-xl font-bold">{weather.village}</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{weather.temp}°C</span>
              <span className="text-sm opacity-90">{weather.condition}</span>
            </div>
          </div>
          <CloudSun size={48} className="opacity-80" />
        </motion.div>
      )}

      {/* Search Bus Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-bold text-slate-800">{t.search}</h2>
          <button className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
            <ArrowRightLeft size={18} className="text-green-600" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-green-500" size={18} />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 appearance-none outline-none focus:border-green-500 text-sm"
            >
              <option value="">{t.from}</option>
              {villages.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>

          <div className="relative">
            <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500" size={18} />
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 appearance-none outline-none focus:border-green-500 text-sm"
            >
              <option value="">{t.to}</option>
              {villages.filter(v => v !== from).map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>

          <button
            onClick={handleSearch}
            className="w-full bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-green-100 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <Search size={20} />
            {t.search}
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-2 group active:bg-slate-50">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Clock size={24} />
          </div>
          <span className="text-xs font-bold text-slate-700">{t.nearbyStops}</span>
        </button>
        <button className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-2 group active:bg-red-50">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Siren size={24} />
          </div>
          <span className="text-xs font-bold text-red-700">{t.emergency}</span>
        </button>
      </div>

      {/* Featured Routes */}
      <div>
        <h3 className="font-bold text-slate-800 mb-4 px-1">{t.routes}</h3>
        <div className="space-y-3">
          {[
            { from: "Mandya", to: "Mysuru", time: "10:30 AM", type: "KSRTC" },
            { from: "Ramanagara", to: "Bengaluru", time: "09:45 AM", type: "Private" },
          ].map((route, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 5 }}
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center cursor-pointer"
            >
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center font-bold text-xs">
                  {route.type[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{route.from} → {route.to}</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{route.type} • {route.time}</p>
                </div>
              </div>
              <ChevronRight className="text-slate-300" size={20} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ChevronRight = ({ className, size }: { className: string, size: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

export default Home;
