import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MentorRegistration from './pages/MentorRegistration';
import MentorDashboard from './pages/MentorDashboard';
import MenteeRegistration from './pages/MenteeRegistration';
import MenteeDashboard from './pages/MenteeDashboard';
import OpportunitiesPage from './pages/OpportunitiesPage';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
export function App() {
  return <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/mentor/register" element={<MentorRegistration />} />
            <Route path="/mentor/dashboard" element={<MentorDashboard />} />
            <Route path="/mentee/register" element={<MenteeRegistration />} />
            <Route path="/mentee/dashboard" element={<MenteeDashboard />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>;
}