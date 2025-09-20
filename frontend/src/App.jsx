import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage.jsx';
import { LoginPage } from './components/LoginPage.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { LiveClass } from './components/LiveClass.jsx';
import { Assignments } from './components/Assignments.jsx';
import { Settings } from './components/Settings.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const handleLogin = (type) => {
    setUserType(type);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setCurrentPage('landing');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'login':
      case 'register':
        return <LoginPage onLogin={handleLogin} onBack={() => navigateTo('landing')} isRegister={currentPage === 'register'} />;
      case 'dashboard':
        return <Dashboard userType={userType} onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'live-class':
        return <LiveClass onBack={() => navigateTo('dashboard')} userType={userType} />;
      case 'assignments':
        return <Assignments onBack={() => navigateTo('dashboard')} userType={userType} />;
      case 'settings':
        return <Settings onBack={() => navigateTo('dashboard')} onLogout={handleLogout} />;
      default:
        return <LandingPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {renderCurrentPage()}
    </div>
  );
}