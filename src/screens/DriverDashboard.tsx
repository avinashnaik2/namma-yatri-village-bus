import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Play, Square, MapPin, Users, Phone, Navigation, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

const DriverDashboard: React.FC = () => {
  const { t } = useAppContext();
  const [isTripStarted, setIsTripStarted] = useState(false);
  const [passengerCount, setPassengerCount] = useState(24);

  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Driver Identity */}
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-xl font-bold text-green-700">
            DR
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Driver Ramesh</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Mandya Depot • KA 11 F 4522</p>
          </div>
        </div>
      </div>

      {/* Main Control */}
      <div className="bg-slate-900 rounded-[32px] p-8 text-white text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
        
        <div className="space-y-1">
          <p className="text-xs font-bold text-green-400 uppercase tracking-widest">Active Route</p>
          <h3 className="text-2xl font-bold">Mandya → Mysuru</h3>
          <p className="text-xs opacity-60">Status: {isTripStarted ? 'On Road' : 'In Depot'}</p>
        </div>

        <div className="flex justify-center gap-8 py-4">
          <div className="text-center">
            <p className="text-3xl font-black text-green-400">{passengerCount}</p>
            <p className="text-[10px] font-bold opacity-60 uppercase">On Board</p>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-center">
            <p className="text-3xl font-black text-blue-400">12</p>
            <p className="text-[10px] font-bold opacity-60 uppercase">Booked</p>
          </div>
        </div>

        <button
          onClick={() => setIsTripStarted(!isTripStarted)}
          className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
            isTripStarted 
              ? "bg-red-600 shadow-xl shadow-red-900/20 active:scale-95" 
              : "bg-green-600 shadow-xl shadow-green-900/20 active:scale-95"
          }`}
        >
          {isTripStarted ? (
            <><Square fill="currentColor" size={20} /> End Trip</>
          ) : (
            <><Play fill="currentColor" size={20} /> Start Trip</>
          )}
        </button>
      </div>

      {/* Secondary Controls */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setPassengerCount(prev => prev + 1)}
          className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3 active:bg-slate-50 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <Users size={24} />
          </div>
          <span className="text-xs font-bold text-slate-700">Add Passenger</span>
        </button>
        <button className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3 active:bg-red-50 group transition-colors">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center group-active:scale-110 transition-transform">
            <AlertTriangle size={24} />
          </div>
          <span className="text-xs font-bold text-red-700">SOS / Delay</span>
        </button>
      </div>

      {/* Stop List */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Navigation size={18} className="text-green-600" />
          Upcoming Stops
        </h4>
        <div className="space-y-8 relative">
          <div className="absolute left-[11px] top-6 bottom-6 w-0.5 bg-slate-100" />
          {[
            { name: "Mandya City", time: "Arrived", current: false },
            { name: "Maddur Gate", time: "In 15 Mins", current: true },
            { name: "Channapatna", time: "In 35 Mins", current: false },
          ].map((stop, i) => (
            <div key={i} className="flex items-center gap-6 relative">
              <div className={`w-6 h-6 rounded-full border-4 relative z-10 ${
                stop.current ? 'bg-green-600 border-green-100' : 'bg-white border-slate-100'
              }`} />
              <div className={stop.current ? 'opacity-100' : 'opacity-40'}>
                <p className="text-sm font-bold text-slate-800">{stop.name}</p>
                <p className="text-[10px] font-bold text-slate-400 lowercase">{stop.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
