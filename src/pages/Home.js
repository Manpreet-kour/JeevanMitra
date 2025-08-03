import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const scrollToFeatures = () => {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
        color: 'white',
        padding: '4rem 0',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1.5rem', lineHeight: '1.2' }}>
                JeevanMitra – Har Parivar Ke Liye Suraksha
              </h1>
              <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: '0.9', lineHeight: '1.6' }}>
                Affordable, simple, and personalized life insurance for Indian families. 
                Get comprehensive coverage that adapts to your lifestyle and protects your loved ones.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/risk-profiling" style={{
                  backgroundColor: 'white',
                  color: '#dc2626',
                  padding: '0.75rem 1.5rem',
                  textDecoration: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '500',
                  display: 'inline-block'
                }}>
                  Get Started
                </Link>
                <button onClick={scrollToFeatures} style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  border: '2px solid white',
                  borderRadius: '0.5rem',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Learn More
                </button>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '1rem',
                padding: '3rem',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛡️</div>
                <p style={{ fontSize: '1.1rem', opacity: '0.8' }}>Digital Protection for Your Family</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '5rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: '700', marginBottom: '3rem', color: '#1e293b' }}>
            Why Choose JeevanMitra?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '🤖', title: 'AI-Powered Recommendations', desc: 'Get personalized insurance plans based on your unique profile and requirements.' },
              { icon: '💰', title: 'Affordable Premiums', desc: 'Start with as low as ₹10 per day and get comprehensive coverage for your family.' },
              { icon: '🏃‍♂️', title: 'Wellness Rewards', desc: 'Earn discounts on premiums by maintaining a healthy lifestyle and regular check-ups.' },
              { icon: '📱', title: 'Digital-First Experience', desc: 'Complete your insurance journey online with our user-friendly mobile app.' },
              { icon: '🛡️', title: 'Quick Claims Processing', desc: 'File claims instantly through our AI-powered chatbot and get faster settlements.' },
              { icon: '🌍', title: 'Pan India Coverage', desc: 'Available across all states with localized support and regional language options.' }
            ].map((feature, index) => (
              <div key={index} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                border: '1px solid #e2e8f0',
                textAlign: 'center',
                transition: 'transform 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-4px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#1e293b' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#64748b', lineHeight: '1.6' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
        color: 'white',
        padding: '4rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>
            Ready to Secure Your Family's Future?
          </h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: '0.9' }}>
            Join thousands of Indian families who trust JeevanMitra for their life insurance needs.
          </p>
          <Link to="/risk-profiling" style={{
            backgroundColor: 'white',
            color: '#059669',
            padding: '1rem 2rem',
            textDecoration: 'none',
            borderRadius: '0.5rem',
            fontSize: '1.1rem',
            fontWeight: '500',
            display: 'inline-block'
          }}>
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 