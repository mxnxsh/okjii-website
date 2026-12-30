import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';

function App() {
  const [lang, setLang] = useState('en');

  return (
    <Router>
      <CustomCursor />
      <Navbar lang={lang} setLang={setLang} />
      <Routes>
        <Route path="/" element={<HomePage lang={lang} />} />
        <Route path="/about" element={<HomePage lang={lang} initialSection="about" />} />
        <Route path="/services" element={<HomePage lang={lang} initialSection="services" />} />
        <Route path="/interior" element={<HomePage lang={lang} initialSection="interior" />} />
        <Route
          path="/download-app"
          element={<HomePage lang={lang} initialSection="download-app" />}
        />
        <Route
          path="/how-it-works"
          element={<HomePage lang={lang} initialSection="how-it-works" />}
        />
        <Route path="/faqs" element={<HomePage lang={lang} initialSection="faqs" />} />
        <Route path="/careers" element={<HomePage lang={lang} initialSection="careers" />} />
        <Route path="/contact" element={<HomePage lang={lang} initialSection="contact" />} />

        {/* Dedicated Legal & Policy Routes */}
        <Route
          path="/terms-and-conditions"
          element={<LegalPage lang={lang} policyKey="terms" />}
        />
        <Route
          path="/privacy-policy"
          element={<LegalPage lang={lang} policyKey="privacy" />}
        />
        <Route path="/refund-policy" element={<LegalPage lang={lang} policyKey="refund" />} />
        <Route
          path="/cancellation-policy"
          element={<LegalPage lang={lang} policyKey="refund" />}
        />
        <Route path="/warranty-policy" element={<LegalPage lang={lang} policyKey="warranty" />} />
        <Route path="/disclaimer" element={<LegalPage lang={lang} policyKey="disclaimer" />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer lang={lang} />
    </Router>
  );
}

export default App;
