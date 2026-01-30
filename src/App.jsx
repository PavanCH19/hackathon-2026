import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Competitions from './pages/Competitions.jsx';
import CodeSprint from './pages/CodeSprint.jsx';
import BugBusters from './pages/BugBusters.jsx';
import InnovateX from './pages/InnovateX.jsx';
import Schedule from './pages/Schedule.jsx';
import Register from './pages/Register.jsx';
import Prizes from './pages/Prizes.jsx';
import Judges from './pages/Judges.jsx';
import Contact from './pages/Contact.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-slate-950 text-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/competitions" element={<Competitions />} />
          <Route path="/competitions/codesprint" element={<CodeSprint />} />
          <Route path="/competitions/bugbusters" element={<BugBusters />} />
          <Route path="/competitions/innovatex" element={<InnovateX />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/register" element={<Register />} />
          <Route path="/prizes" element={<Prizes />} />
          <Route path="/judges" element={<Judges />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
