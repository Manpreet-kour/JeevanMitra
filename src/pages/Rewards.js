import React from 'react';

const Rewards = () => {
  const stepsWalked = 5200;
  const targetSteps = 10000;
  const stepsProgress = (stepsWalked / targetSteps) * 100;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem' }}>
            Wellness Rewards Dashboard
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#64748b' }}>
            Track your health activities and earn premium discounts
          </p>
        </div>

        {/* Congratulations Message */}
        <div style={{
          backgroundColor: '#059669',
          color: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            🎉 Congratulations!
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: '0.9' }}>
            You earned ₹50 discount this month by staying active!
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Steps Tracker */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '1rem' }}>
              🚶‍♂️ Steps Walked Today
            </h3>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#059669' }}>
                {stepsWalked.toLocaleString()}
              </div>
              <div style={{ color: '#64748b' }}>out of {targetSteps.toLocaleString()} steps</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Progress</span>
                <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#059669' }}>
                  {Math.round(stepsProgress)}%
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#e2e8f0',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${stepsProgress}%`,
                  height: '100%',
                  backgroundColor: '#059669',
                  borderRadius: '4px',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <button style={{
                backgroundColor: '#059669',
                color: 'white',
                padding: '0.75rem 1.5rem',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                Sync Fitness Data
              </button>
            </div>
          </div>

          {/* Health Check-up Status */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '1rem' }}>
              🏥 Health Check-up Status
            </h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ color: '#64748b' }}>Last Check-up</span>
                <span style={{ fontWeight: '500', color: '#059669' }}>3 months ago</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ color: '#64748b' }}>Next Due</span>
                <span style={{ fontWeight: '500', color: '#f59e0b' }}>1 month</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#64748b' }}>Status</span>
                <span style={{ 
                  backgroundColor: '#fef3c7', 
                  color: '#92400e', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '1rem',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}>
                  Good Health
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <button style={{
                backgroundColor: '#f59e0b',
                color: 'white',
                padding: '0.75rem 1.5rem',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                Schedule Check-up
              </button>
            </div>
          </div>

          {/* Premium Discount Progress */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '1rem' }}>
              💰 Premium Discount Progress
            </h3>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: '700', color: '#dc2626', marginBottom: '0.5rem' }}>
                ₹150
              </div>
              <div style={{ color: '#64748b', marginBottom: '1rem' }}>Total earned this year</div>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#e2e8f0',
                borderRadius: '4px',
                overflow: 'hidden',
                marginBottom: '0.5rem'
              }}>
                <div style={{
                  width: '60%',
                  height: '100%',
                  backgroundColor: '#dc2626',
                  borderRadius: '4px'
                }}></div>
              </div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                60% of annual target (₹250)
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <button style={{
                backgroundColor: '#dc2626',
                color: 'white',
                padding: '0.75rem 1.5rem',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Wellness Activities */}
        <div style={{ marginTop: '3rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '600', color: '#1e293b', marginBottom: '1.5rem', textAlign: 'center' }}>
            Wellness Activities
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {[
              { icon: '🏃‍♂️', title: 'Daily Walk', points: '+10 points', status: 'Completed' },
              { icon: '💧', title: 'Water Intake', points: '+5 points', status: 'In Progress' },
              { icon: '🧘‍♀️', title: 'Meditation', points: '+15 points', status: 'Pending' },
              { icon: '🥗', title: 'Healthy Meal', points: '+8 points', status: 'Completed' }
            ].map((activity, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                boxShadow: '0 2px 4px -1px rgb(0 0 0 / 0.1)',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>{activity.icon}</span>
                  <div>
                    <div style={{ fontWeight: '500', color: '#1e293b' }}>{activity.title}</div>
                    <div style={{ fontSize: '0.875rem', color: '#64748b' }}>{activity.points}</div>
                  </div>
                </div>
                <div style={{
                  backgroundColor: activity.status === 'Completed' ? '#dcfce7' : 
                               activity.status === 'In Progress' ? '#fef3c7' : '#f3f4f6',
                  color: activity.status === 'Completed' ? '#166534' : 
                         activity.status === 'In Progress' ? '#92400e' : '#6b7280',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  {activity.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards; 