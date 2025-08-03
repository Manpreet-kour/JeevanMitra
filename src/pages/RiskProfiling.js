import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RiskProfiling = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: '',
    incomeRange: '',
    familySize: '',
    healthHabits: '',
    state: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/policy-recommendations');
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e293b' }}>
          Risk Profiling Assessment
        </h1>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Full Name *</label>
            <input 
              type="text" 
              required 
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Age *</label>
            <input 
              type="number" 
              required 
              min="18" 
              max="65"
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Gender *</label>
            <select 
              required
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Monthly Income Range *</label>
            <select 
              required
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            >
              <option value="">Select Income Range</option>
              <option value="below-25000">Below ₹25,000</option>
              <option value="25000-50000">₹25,000 - ₹50,000</option>
              <option value="50000-100000">₹50,000 - ₹1,00,000</option>
              <option value="above-100000">Above ₹1,00,000</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Family Size *</label>
            <select 
              required
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            >
              <option value="">Select Family Size</option>
              <option value="1">1 (Individual)</option>
              <option value="2">2 (Couple)</option>
              <option value="3">3 (Couple + 1 Child)</option>
              <option value="4">4 (Couple + 2 Children)</option>
              <option value="5">5+ (Extended Family)</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Health Habits *</label>
            <select 
              required
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            >
              <option value="">Select Health Habits</option>
              <option value="smoker">Smoker</option>
              <option value="non-smoker">Non-smoker</option>
              <option value="occasional-smoker">Occasional Smoker</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <label>State *</label>
            <select 
              required
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
            >
              <option value="">Select State</option>
              <option value="maharashtra">Maharashtra</option>
              <option value="delhi">Delhi</option>
              <option value="karnataka">Karnataka</option>
              <option value="tamil-nadu">Tamil Nadu</option>
              <option value="gujarat">Gujarat</option>
            </select>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <button 
              type="submit"
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                padding: '0.75rem 2rem',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Generate Recommendations
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RiskProfiling; 