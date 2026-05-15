import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { useAppContext } from "../context/AppContext";
import { ChevronLeft, Phone, Info, Users, Clock, Navigation } from "lucide-react";
import { motion } from "motion/react";

const GOOGLE_MAPS_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || "";

const LiveTracking: React.FC = () => {
  const { t } = useAppContext();
  const { busId } = useParams();
  const navigate = useNavigate();
  
  const [busLocation, setBusLocation] = useState({ lat: 12.5218, lng: 76.8951 }); // Mandya area
  const [occupancy, setOccupancy] = useState<string>("medium");

  useEffect(() => {
    // Simulate live movement
    const interval = setInterval(() => {
      setBusLocation(prev => ({
        lat: prev.lat + 0.0001,
        lng: prev.lng + 0.0001
      }));
    }, 5000);

    fetch(`/api/occupancy/${busId}`)
      .then(res => res.json())
      .then(data => setOccupancy(data.occupancy));

    return () => clearInterval(interval);
  }, [busId]);

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto">
      {/* Header Over Map */}
      <div className="absolute top-4 left-4 right-4 z-40 flex justify-between items-center bg-white/90 backdrop-blur shadow-lg rounded-2xl p-3 border border-white">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <ChevronLeft size={24} className="text-slate-700" />
        </button>
        <div className="text-center flex-1">
          <h2 className="font-bold text-slate-800 text-sm">Tracking KA 11 F 4522</h2>
          <div className="flex items-center justify-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Live Updates</p>
          </div>
        </div>
        <button className="p-2 text-green-600 bg-green-50 rounded-xl shadow-sm active:scale-95 transition-all">
          <Phone size={20} />
        </button>
      </div>

      {/* Map View */}
      <div className="flex-1 relative bg-slate-100">
        {!GOOGLE_MAPS_KEY ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center text-slate-400">
              <Navigation size={40} />
            </div>
            <p className="text-slate-600 font-medium">Map view is unavailable without a valid Google Maps API Key.</p>
            <p className="text-xs text-slate-400 italic">Pretend there's a beautiful map here showing the bus moving from Mandya to Ramanagara.</p>
          </div>
        ) : (
          <APIProvider apiKey={GOOGLE_MAPS_KEY}>
            <Map
              center={busLocation}
              zoom={14}
              gestureHandling={"greedy"}
              disableDefaultUI={true}
              style={{ width: "100%", height: "100%" }}
            >
              <Marker position={busLocation} title={"Bus Location"} />
            </Map>
          </APIProvider>
        )}
      </div>

      {/* Info Panel */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white rounded-t-[32px] p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-40"
      >
        <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-6" />
        
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="flex flex-col items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="text-blue-600"><Clock size={20} /></div>
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">ETA</p>
              <p className="text-sm font-bold text-slate-800">12 Mins</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <div className={`text-${occupancy === 'high' ? 'red' : occupancy === 'medium' ? 'orange' : 'green'}-600`}>
              <Users size={20} />
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">{t.occupancy}</p>
              <p className="text-sm font-bold text-slate-800 capitalize">{t[occupancy as keyof typeof t] || occupancy}</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="text-green-600"><Info size={20} /></div>
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Dist</p>
              <p className="text-sm font-bold text-slate-800">4.2 KM</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center overflow-hidden border-2 border-green-100">
                <img src="https://ui-avatars.com/api/?name=Ramesh&background=1B5E20&color=fff" alt="Driver" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xs font-bold text-green-700">Driver Ramesh</p>
                <p className="text-[10px] text-green-600/70 font-medium">Experience: 8 Years</p>
              </div>
            </div>
            <button className="bg-white p-3 rounded-xl shadow-sm text-green-700 hover:scale-105 active:scale-95 transition-all outline-none">
              <Phone size={24} />
            </button>
          </div>
          
          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all">
            <Navigation size={20} />
            Get Directions to Stop
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LiveTracking;
