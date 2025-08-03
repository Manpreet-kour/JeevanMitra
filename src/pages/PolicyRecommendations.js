import React from 'react';
import { Link } from 'react-router-dom';

const PolicyRecommendations = () => {
  const policies = [
    {
      id: 1,
      name: 'Micro-Insurance Plan',
      premium: '₹10/day',
      coverage: '₹2 lakh',
      description: 'Perfect for individuals starting their insurance journey. Low premium with essential coverage.',
      benefits: [
        'Basic life coverage',
        'Easy monthly payments',
        'No medical tests required',
        'Instant policy issuance'
      ],
      color: '#059669'
    },
    {
      id: 2,
      name: 'Standard Term Plan',
      premium: '₹500/month',
      coverage: '₹25 lakh',
      description: 'Comprehensive coverage for families with moderate income. Balanced premium and protection.',
      benefits: [
        'High coverage amount',
        'Flexible payment options',
        'Rider benefits available',
        'Tax benefits under 80C'
      ],
      color: '#dc2626'
    },
    {
      id: 3,
      name: 'Wellness Reward Plan',
      premium: '₹800/month',
      coverage: '₹30 lakh',
      description: 'Premium plan with wellness rewards. Earn discounts by maintaining healthy habits.',
      benefits: [
        'Maximum coverage',
        'Wellness rewards program',
        'Health check-up benefits',
        'Premium discounts for healthy lifestyle'
      ],
      color: '#f59e0b'
    }
  ];

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem' }}>
            Personalized Policy Recommendations
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>
            Based on your profile, we've selected the best insurance plans for you and your family.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          {policies.map((policy) => (
            <div key={policy.id} style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              border: `2px solid ${policy.color}`,
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                right: '0',
                height: '4px',
                backgroundColor: policy.color
              }}></div>
              
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1e293b', marginBottom: '0.5rem' }}>
                  {policy.name}
                </h3>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: policy.color }}>
                      {policy.premium}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Premium</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: policy.color }}>
                      {policy.coverage}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Coverage</div>
                  </div>
                </div>
                <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                  {policy.description}
                </p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1e293b', marginBottom: '0.75rem' }}>
                  Key Benefits:
                </h4>
                <ul style={{ listStyle: 'none', padding: '0' }}>
                  {policy.benefits.map((benefit, index) => (
                    <li key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '0.5rem',
                      fontSize: '0.95rem',
                      color: '#64748b'
                    }}>
                      <span style={{ color: policy.color, marginRight: '0.5rem' }}>✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ textAlign: 'center' }}>
                <button style={{
                  backgroundColor: policy.color,
                  color: 'white',
                  padding: '0.75rem 2rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  width: '100%',
                  transition: 'transform 0.2s ease'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Select Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/rewards" style={{
            backgroundColor: '#059669',
            color: 'white',
            padding: '1rem 2rem',
            textDecoration: 'none',
            borderRadius: '0.5rem',
            fontSize: '1.1rem',
            fontWeight: '500',
            display: 'inline-block',
            marginTop: '1rem'
          }}>
            View Wellness Rewards →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PolicyRecommendations; 