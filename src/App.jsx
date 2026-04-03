import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import ModelsPage from './pages/ModelsPage';
import ServicesPage from './pages/ServicesPage';
import HeritagePage from './pages/HeritagePage';
import AuthPage from './pages/AuthPage';
import BookingModal from './components/BookingModal';

function App() {
  return (
    <div className="bg-obsidian min-h-screen text-ivory font-sans">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#2A2A35',
            color: '#FAF8F5',
            border: '1px solid rgba(201, 168, 76, 0.3)',
            borderRadius: '1rem',
            padding: '16px 20px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
          },
          success: {
            iconTheme: {
              primary: '#C9A84C',
              secondary: '#0D0D12',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#FAF8F5',
            },
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/models" element={<ModelsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/heritage" element={<HeritagePage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
      <BookingModal />
    </div>
  );
}

export default App;
