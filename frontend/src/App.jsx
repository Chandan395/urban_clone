import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Verify from "./pages/Verify";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";

// Service & Booking Pages
import ServiceList from "./pages/ServiceList";
import ServiceDetail from "./pages/ServiceDetails";
import BookingHistory from "./pages/BookingHistory";

// Provider Pages
import ProviderDashboard from "./pages/ProviderDashboard";
import ProviderBookings from "./pages/ProviderBookings";
import AddService from "./pages/AddService";
import EditService from "./pages/EditService";

// Admin
import AdminDashboard from "./pages/AdminDashboard";

const App = () => {
  const location = useLocation();

  return (
    // Changed to deep black to match the new Digital Aura theme
    <div className="min-h-screen flex flex-col bg-[#050505] text-white selection:bg-emerald-500/30 selection:text-emerald-400">
      
      {/* Toast Notifications Provider */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#0a0a0a',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '12px',
            fontFamily: 'monospace'
          },
        }}
      />

      <Header />

      {/* Main content area: 
          Removed 'container' and 'mx-auto' padding here because our 
          individual pages now handle their own max-widths and internal padding.
          This allows for full-bleed background effects.
      */}
      <main className="flex-1">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/services" element={<ServiceList />} />
          <Route path="/services/:id" element={<ServiceDetail />} />

          {/* User Protected Routes */}
          <Route
            path="/bookings"
            element={
              <ProtectedRoute role="user">
                <BookingHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Provider Protected Routes */}
          <Route
            path="/provider"
            element={
              <ProtectedRoute role="provider">
                <ProviderDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider/add-service"
            element={
              <ProtectedRoute role="provider">
                <AddService />
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider/edit-service/:id"
            element={
              <ProtectedRoute role="provider">
                <EditService />
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider/bookings"
            element={
              <ProtectedRoute role="provider">
                <ProviderBookings />
              </ProtectedRoute>
            }
          />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;