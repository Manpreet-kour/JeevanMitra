import React, { useState } from 'react';

const Claims = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Namaste! I\'m JeevanBot. Please enter your policy number to start the claim process.',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsProcessing(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        {
          text: 'Thank you! I found your policy JM-2024-001234. What type of claim would you like to file?',
          options: ['Death Claim', 'Maturity Claim', 'Surrender Claim', 'Other']
        },
        {
          text: 'I understand you want to file a death claim. Please provide the following information:',
          options: ['Date of death', 'Cause of death', 'Hospital details', 'Documents required']
        },
        {
          text: 'Perfect! I\'ve initiated your claim. Your claim number is CL-2024-567890. You can track the status here.',
          options: ['Track Claim', 'Upload Documents', 'Contact Support', 'Back to Home']
        }
      ];

      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: randomResponse.text,
        options: randomResponse.options,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsProcessing(false);
    }, 1500);
  };

  const handleOptionClick = (option) => {
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: option,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsProcessing(true);

    // Simulate bot response based on option
    setTimeout(() => {
      let botResponse = '';
      if (option === 'Death Claim') {
        botResponse = 'I understand you want to file a death claim. Please provide the following information:';
      } else if (option === 'Maturity Claim') {
        botResponse = 'Great! For maturity claims, please confirm your bank account details for the payout.';
      } else if (option === 'Track Claim') {
        botResponse = 'Your claim CL-2024-567890 is currently under review. Expected completion: 15-20 working days.';
      } else {
        botResponse = 'Thank you for your response. I\'ll guide you through the next steps.';
      }

      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem' }}>
              Claims Assistance
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#64748b' }}>
              Get instant help with your insurance claims through our AI-powered assistant
            </p>
          </div>

          {/* Chat Interface */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            overflow: 'hidden',
            height: '600px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Chat Header */}
            <div style={{
              backgroundColor: '#dc2626',
              color: 'white',
              padding: '1rem 1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.25rem'
              }}>
                🤖
              </div>
              <div>
                <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>JeevanBot</div>
                <div style={{ fontSize: '0.875rem', opacity: '0.8' }}>AI Assistant</div>
              </div>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1,
              padding: '1.5rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              {messages.map((message) => (
                <div key={message.id} style={{
                  display: 'flex',
                  justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start'
                }}>
                  <div style={{
                    maxWidth: '70%',
                    padding: '1rem',
                    borderRadius: '1rem',
                    backgroundColor: message.type === 'user' ? '#dc2626' : '#f1f5f9',
                    color: message.type === 'user' ? 'white' : '#1e293b',
                    position: 'relative'
                  }}>
                    <div style={{ marginBottom: '0.5rem' }}>{message.text}</div>
                    {message.options && (
                      <div style={{ marginTop: '1rem' }}>
                        {message.options.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => handleOptionClick(option)}
                            style={{
                              backgroundColor: 'white',
                              color: '#dc2626',
                              border: '1px solid #dc2626',
                              padding: '0.5rem 1rem',
                              borderRadius: '0.5rem',
                              margin: '0.25rem',
                              fontSize: '0.875rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                              e.target.style.backgroundColor = '#dc2626';
                              e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                              e.target.style.backgroundColor = 'white';
                              e.target.style.color = '#dc2626';
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                    <div style={{
                      fontSize: '0.75rem',
                      opacity: '0.7',
                      marginTop: '0.5rem',
                      textAlign: message.type === 'user' ? 'right' : 'left'
                    }}>
                      {message.timestamp}
                    </div>
                  </div>
                </div>
              ))}
              
              {isProcessing && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{
                    padding: '1rem',
                    borderRadius: '1rem',
                    backgroundColor: '#f1f5f9',
                    color: '#64748b'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        border: '2px solid #64748b',
                        borderTop: '2px solid transparent',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }}></div>
                      JeevanBot is typing...
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} style={{
              padding: '1.5rem',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '1rem'
            }}>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message here..."
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem',
                  fontSize: '1rem'
                }}
                disabled={isProcessing}
              />
              <button
                type="submit"
                disabled={isProcessing || !inputValue.trim()}
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  opacity: isProcessing || !inputValue.trim() ? '0.5' : '1'
                }}
              >
                Send
              </button>
            </form>
          </div>

          {/* Quick Actions */}
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '1rem' }}>
              Quick Actions
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              {[
                { label: 'Track Claim', icon: '📊' },
                { label: 'Upload Documents', icon: '📁' },
                { label: 'Contact Support', icon: '📞' },
                { label: 'FAQ', icon: '❓' }
              ].map((action, index) => (
                <button
                  key={index}
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    padding: '1rem 1.5rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '500',
                    color: '#1e293b',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = '#f8fafc';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'white';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  <span style={{ fontSize: '1.25rem' }}>{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Claims; 