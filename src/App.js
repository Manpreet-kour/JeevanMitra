import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RiskProfiling from './pages/RiskProfiling';
import PolicyRecommendations from './pages/PolicyRecommendations';
import Rewards from './pages/Rewards';
import Claims from './pages/Claims';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/risk-profiling" element={<RiskProfiling />} />
          <Route path="/policy-recommendations" element={<PolicyRecommendations />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/claims" element={<Claims />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 