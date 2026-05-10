import React from 'react';
import { Layout } from './components/layout/Layout';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Residential } from './pages/Residential';
import { Business } from './pages/Business';
import { BatteryBackup } from './pages/BatteryBackup';
import { Pricing } from './pages/Pricing';
import { Projects } from './pages/Projects';
import { FAQ } from './pages/FAQ';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { ThankYou } from './pages/ThankYou';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/residential" element={<Residential />} />
          <Route path="/business" element={<Business />} />
          <Route path="/battery" element={<BatteryBackup />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
