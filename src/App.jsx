import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Login from './components/Login';
import CustomerPortal from './components/CustomerPortal';
import AdminDashboard from './components/AdminDashboard';
import LandingPage from './components/LandingPage';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);

  console.log("APP JSX ÇALIŞIYOR");

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        console.log("=== FİREBASE AUTH BİLGİSİ ===");
        console.log("🔐 Firebase User ID:", firebaseUser.uid);
        console.log("📧 Email:", firebaseUser.email);
        console.log("============================");
        
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email,
          package: "base",
          remainingFreeTickets: 5,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
  }, []);

  const handleLogout = async () => {
    await auth.signOut();
    setUser(null);
  };

  const isAdmin = user?.email === 'admin@bilene.com' || user?.email === 'test@bilene.com';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  // Giriş yapılmamışsa Landing veya Login göster
  if (!user) {
    if (showLogin) {
      return <Login />;
    }
    return (
      <LandingPage 
        onLoginClick={() => setShowLogin(true)} 
        onRegisterClick={() => setShowLogin(true)}
      />
    );
  }

  // Admin ise AdminDashboard
  if (isAdmin) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  // Customer ise CustomerPortal
  return <CustomerPortal user={user} onLogout={handleLogout} />;
}
