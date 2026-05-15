import React from "react";
import { useAppContext } from "../context/AppContext";
import { LayoutDashboard, Users, Map, Truck, BarChart3, Plus, Search, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

const AdminDashboard: React.FC = () => {
  const { t } = useAppContext();

  const stats = [
    { label: "Active Buses", count: "42", color: "text-green-600", bg: "bg-green-50" },
    { label: "Bookings Today", count: "1.2k", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Drivers Online", count: "38", color: "text-orange-600", bg: "bg-orange-50" },
  ];

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex justify-between items-center p-1">
        <h2 className="text-xl font-bold text-slate-800">Admin Panel</h2>
        <button className="bg-green-600 text-white p-2 rounded-xl shadow-lg shadow-green-100 flex items-center gap-2 text-xs font-bold active:scale-95 transition-all">
          <Plus size={16} /> New Bus
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s, i) => (
          <div key={i} className={`${s.bg} p-3 rounded-2xl border border-white shadow-sm text-center`}>
            <p className="text-[10px] font-bold text-slate-400 uppercase leading-tight mb-1">{s.label}</p>
            <p className={`text-xl font-black ${s.color}`}>{s.count}</p>
          </div>
        ))}
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: Truck, label: "Manage Buses", count: "42 Total", color: "bg-green-600 shadow-green-100" },
          { icon: Map, label: "Edit Routes", count: "12 Areas", color: "bg-blue-600 shadow-blue-100" },
          { icon: Users, label: "Driver Directory", count: "38 Verified", color: "bg-orange-600 shadow-orange-100" },
          { icon: BarChart3, label: "Earning Reports", count: "May 2026", color: "bg-slate-800 shadow-slate-200" },
        ].map((item, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 text-left group"
          >
            <div className={`p-3 rounded-2xl text-white ${item.color} shadow-lg`}>
              <item.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{item.label}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">{item.count}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Search Bus Section */}
      <div className="bg-slate-800 rounded-3xl p-6 text-white space-y-4">
        <h3 className="font-bold flex items-center gap-2">
          <Search size={18} className="text-green-400" />
          Track Current Assets
        </h3>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search by Bus No or Driver ID" 
            className="w-full bg-slate-700 border-none rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <div className="space-y-3 pt-2">
          {["KA 11 F 4522 (In Motion)", "KA 13 G 1234 (Delayed)", "KA 11 H 9988 (Offline)"].map((bus, i) => (
            <div key={i} className="flex justify-between items-center text-xs font-bold opacity-80 border-b border-slate-700 pb-2 mb-2 last:border-0 hover:opacity-100 cursor-pointer">
              <span>{bus}</span>
              <ChevronRight size={14} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
