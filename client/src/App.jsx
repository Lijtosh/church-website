import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Visit from './pages/Visit';
import Contact from './pages/Contact';
import Ministries from './pages/Ministries';
import Sermons from './pages/Sermons';
import Leadership from './pages/Leadership';
import StatementOfFaith from './pages/StatementOfFaith';
import ChildrenMinistry from './pages/ChildrenMinistry';
import Join from './pages/Join';
import Outreach from './pages/Outreach';
import Praise from './pages/Praise';
import Hope from './pages/Hope';
import Mizizi from './pages/Mizizi';
import MiziziProgram from './pages/MiziziProgram';
import MiziziRegister from './pages/MiziziRegister';
import WorshipRegister from './pages/WorshipRegister';
import Give from './pages/Give';
import PaymentStatus from './pages/PaymentStatus';

// Placeholder components for other pages
const Placeholder = ({ title }) => (
  <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-900 text-white">
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">{title}</h1>
      <p>This page is under construction.</p>
    </div>
  </div>
);

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
      <Navbar />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="/about" element={<About />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/ministries/children" element={<ChildrenMinistry />} />
          <Route path="/ministries/join" element={<Join />} />
          <Route path="/ministries/outreach" element={<Outreach />} />
          <Route path="/ministries/praise" element={<Praise />} />
          <Route path="/ministries/worship/register" element={<WorshipRegister />} />
          <Route path="/ministries/hope" element={<Hope />} />
          <Route path="/ministries/mizizi" element={<Mizizi />} />
          <Route path="/ministries/mizizi/program" element={<MiziziProgram />} />
          <Route path="/ministries/mizizi/register" element={<MiziziRegister />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/statement-of-faith" element={<StatementOfFaith />} />
          <Route path="/give" element={<Give />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/payment/success" element={<PaymentStatus />} />
          <Route path="/payment/cancel" element={<PaymentStatus />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
