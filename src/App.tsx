/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useAppContext } from "./context/AppContext";
import Home from "./screens/Home";
import Login from "./screens/Login";
import LiveTracking from "./screens/LiveTracking";
import Booking from "./screens/Booking";
import MyTrips from "./screens/MyTrips";
import AdminDashboard from "./screens/AdminDashboard";
import DriverDashboard from "./screens/DriverDashboard";
import Settings from "./screens/Settings";
import Layout from "./components/Layout";
import SplashScreen from "./components/SplashScreen";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

function AppRoutes() {
  const { user, loading, userProfile } = useAppContext();
  const [splashFinished, setSplashFinished] = useState(false);

  if (!splashFinished) {
    return <SplashScreen onFinish={() => setSplashFinished(true)} />;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-green-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <Routes>
      {!user ? (
        <Route path="*" element={<Login />} />
      ) : (
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/track/:busId" element={<LiveTracking />} />
          <Route path="/book/:routeId" element={<Booking />} />
          <Route path="/my-trips" element={<MyTrips />} />
          <Route path="/settings" element={<Settings />} />
          {userProfile?.role === "admin" && (
            <Route path="/admin" element={<AdminDashboard />} />
          )}
          {userProfile?.role === "driver" && (
            <Route path="/driver" element={<DriverDashboard />} />
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      )}
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-green-100 selection:text-green-900">
          <AppRoutes />
        </div>
      </Router>
    </AppProvider>
  );
}

