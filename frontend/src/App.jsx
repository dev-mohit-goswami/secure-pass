
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import { Protected } from './auth';
import Navbar from './components/Navbar';


import Home from './pages/Home';
import AnalyzerPage from './pages/AnalyzerPage';
import Generator from './pages/Generator';
import Tips from './pages/Tips';
import History from './pages/History';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} SecurePass. All rights reserved.
        </p>

        <div className="flex flex-wrap gap-5">
          <Link to="/about#privacy" className="transition hover:text-brand">
            Privacy
          </Link>

          <Link to="/about" className="transition hover:text-brand">
            FAQ
          </Link>

          <Link to="/contact" className="transition hover:text-brand">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-mist">
      <ScrollToTop />

      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analyzer" element={<AnalyzerPage />} />
          <Route path="/generator" element={<Generator />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route
            path="/dashboard"
            element={
              <Protected>
                <Dashboard />
              </Protected>
            }
          />

          <Route
            path="/history"
            element={
              <Protected>
                <History />
              </Protected>
            }
          />

          <Route
            path="/profile"
            element={
              <Protected>
                <Profile />
              </Protected>
            }
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
