import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bus, Languages } from "lucide-react";

const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onFinish, 500); // Wait for exit animation
    }, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-green-600 flex flex-col items-center justify-center text-white"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-24 h-24 bg-white rounded-[32px] flex items-center justify-center shadow-2xl rotate-6">
              <Bus size={48} className="text-green-600" />
            </div>
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-black tracking-tight">NAMMA YATRI</h1>
              <div className="flex items-center justify-center gap-2">
                <span className="h-[2px] w-8 bg-yellow-400 rounded-full" />
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-400">Village Bus</p>
                <span className="h-[2px] w-8 bg-yellow-400 rounded-full" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-16 flex flex-col items-center gap-2"
          >
            <Languages size={24} className="opacity-50" />
            <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Mandya • Ramanagara • Mysuru</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
