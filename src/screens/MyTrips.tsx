import React from "react";
import { useAppContext } from "../context/AppContext";
import { Ticket, Calendar, QrCode, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

const MyTrips: React.FC = () => {
  const { t } = useAppContext();
  
  const trips = [
    { id: "T-101", from: "Mandya", to: "Mysuru", date: "Today", time: "10:30 AM", status: "Active", seat: "12" },
    { id: "T-098", from: "Ramanagara", to: "Kanakapura", date: "12 May", time: "09:15 AM", status: "Completed", seat: "04" },
    { id: "T-095", from: "Magadi", to: "Bengaluru", date: "10 May", time: "07:30 AM", status: "Completed", seat: "21" },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-xl font-bold text-slate-800">{t.myTrips}</h2>
        <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase">3 Total</span>
      </div>

      <div className="space-y-4">
        {trips.map((trip, i) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden ${
              trip.status === "Active" ? "ring-2 ring-green-600 ring-offset-2" : ""
            }`}
          >
            <div className="p-4 flex items-center justify-between">
              <div className="flex gap-4 items-start">
                <div className={`p-3 rounded-xl ${trip.status === 'Active' ? 'bg-green-600 text-white shadow-lg shadow-green-100' : 'bg-slate-100 text-slate-400'}`}>
                  {trip.status === 'Active' ? <QrCode size={24} /> : <Ticket size={24} />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{trip.from} → {trip.to}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                      <Calendar size={12} /> {trip.date}
                    </span>
                    <span className="w-1 h-1 bg-slate-200 rounded-full" />
                    <span className="text-[10px] font-bold text-slate-400">{trip.time}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-[10px] font-bold uppercase mb-1 ${trip.status === 'Active' ? 'text-green-600' : 'text-slate-400'}`}>
                  {trip.status}
                </p>
                <p className="text-sm font-bold text-slate-700">Seat {trip.seat}</p>
              </div>
            </div>
            
            {trip.status === "Active" && (
              <div className="bg-green-600 p-3 flex justify-center items-center gap-2 text-white text-xs font-bold cursor-pointer hover:bg-green-700 transition-colors">
                View Live Status <ChevronRight size={14} />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MyTrips;
