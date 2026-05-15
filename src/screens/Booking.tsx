import React, { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { ChevronLeft, CreditCard, CheckCircle2, QrCode } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { QRCodeSVG } from "qrcode.react";

const Booking: React.FC = () => {
  const { t } = useAppContext();
  const { routeId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const from = searchParams.get("from") || "Village A";
  const to = searchParams.get("to") || "Village B";
  
  const [step, setStep] = useState(1);
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [isPaid, setIsPaid] = useState(false);

  const seats = Array.from({ length: 24 }, (_, i) => i + 1);

  const handleBook = () => {
    if (selectedSeat) setStep(2);
  };

  const handlePay = () => {
    setIsPaid(true);
    setStep(3);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Bar */}
      <div className="bg-white p-4 flex items-center gap-4 sticky top-0 z-10 border-b border-slate-200">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ChevronLeft size={24} className="text-slate-700" />
        </button>
        <div>
          <h2 className="font-bold text-slate-800">{from} → {to}</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.bookNow}</p>
        </div>
      </div>

      <div className="p-4 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-green-500 rounded-full" />
                  Select Your Seat
                </h3>
                
                <div className="grid grid-cols-4 gap-3">
                  {seats.map(num => (
                    <button
                      key={num}
                      onClick={() => setSelectedSeat(num)}
                      className={`h-12 rounded-lg border-2 font-bold text-sm transition-all flex items-center justify-center ${
                        selectedSeat === num 
                          ? "bg-green-600 border-green-600 text-white shadow-md scale-105" 
                          : "bg-white border-slate-100 text-slate-500 hover:border-green-200"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <div className="mt-8 flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Total Fare</p>
                    <p className="text-xl font-bold text-green-700">₹45.00</p>
                  </div>
                  <button
                    disabled={!selectedSeat}
                    onClick={handleBook}
                    className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-green-100 disabled:opacity-50 active:scale-95 transition-all"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6 text-center">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <CreditCard size={32} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Quick Payment</h3>
                  <p className="text-sm text-slate-500">Secure transactions via UPI</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl text-left space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Seat {selectedSeat}</span>
                    <span className="font-bold">₹40.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Taxes</span>
                    <span className="font-bold">₹5.00</span>
                  </div>
                  <div className="h-px bg-slate-200 my-2" />
                  <div className="flex justify-between font-bold">
                    <span>Payable Amount</span>
                    <span className="text-green-700">₹45.00</span>
                  </div>
                </div>

                <button
                  onClick={handlePay}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all"
                >
                  Pay with GPay / PhonePe
                </button>
                <button
                  onClick={() => setStep(1)}
                  className="w-full bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm"
                >
                  Change Seat
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-2 bg-green-500" />
                
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>

                <h3 className="text-2xl font-bold text-slate-800 mb-2">Ticket Confirmed!</h3>
                <p className="text-sm text-slate-500 mb-8 font-medium">Hurry! Your bus is arriving in 15 mins</p>

                <div className="bg-slate-50 p-6 rounded-2xl flex flex-col items-center gap-4 mb-6 border border-dashed border-slate-300">
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <QRCodeSVG value={`TICKET-${selectedSeat}-${Date.now()}`} size={160} />
                  </div>
                  <div className="flex justify-between w-full px-4 text-xs font-bold text-slate-400 tracking-tighter">
                    <span>SCAN THIS CODE BY CONDUCTOR</span>
                  </div>
                </div>

                <div className="flex justify-between text-left p-4 bg-green-50 rounded-xl">
                  <div>
                    <p className="text-[10px] text-green-700 font-bold uppercase">Bus No</p>
                    <p className="font-bold text-slate-800">KA 11 F 4522</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-green-700 font-bold uppercase">Seat No</p>
                    <p className="font-bold text-slate-800">{selectedSeat}</p>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/")}
                  className="mt-8 w-full bg-slate-800 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-all"
                >
                  Go to Home
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
