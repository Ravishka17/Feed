// pages/admin/login.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Toolbar from '../../components/Toolbar';

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password) {
      localStorage.setItem('adminAuth', password);
      setError('');
      router.push('/admin/add');
    } else {
      setError('Please enter a password');
    }
  };

  return (
    <>
      <Head>
        <title>Admin Login - Feed App</title>
        <style jsx global>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          html {
            background: #0d0d0d !important;
            height: 100%;
            overflow-x: hidden;
          }
          
          body {
            background: #0d0d0d !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #f5f5f5;
            line-height: 1.6;
            min-height: 100vh;
            width: 100%;
            overflow-x: hidden;
          }
          
          #__next {
            background: #0d0d0d !important;
            min-height: 100vh;
            width: 100%;
            position: relative;
          }
          
          /* Force dark background on all elements */
          * {
            background-color: transparent !important;
          }
          
          html, body, #__next {
            background-color: #0d0d0d !important;
          }
        `}</style>
      </Head>

      {/* Full page container with forced dark background */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: '#0d0d0d',
          zIndex: -1,
        }}
      />

      <div
        style={{
          minHeight: '100vh',
          width: '100%',
          background: '#0d0d0d',
          position: 'relative',
        }}
      >
        <Toolbar />

        <div
          style={{
            minHeight: 'calc(100vh - 80px)',
            width: '100%',
            background: '#0d0d0d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            position: 'relative',
          }}
        >
          <div
            style={{
              background: 'rgba(26, 26, 26, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 229, 255, 0.1)',
              padding: '2rem',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              width: '100%',
              maxWidth: '350px', // Reduced for better balance with narrower input
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
                animation: 'pulse 4s ease-in-out infinite',
              }}
            ></div>

            <style jsx>{`
              @keyframes pulse {
                0%, 100% {
                  transform: scale(1);
                  opacity: 0.5;
                }
                50% {
                  transform: scale(1.1);
                  opacity: 0.8;
                }
              }
              @keyframes glow {
                0%, 100% {
                  box-shadow: 0 0 5px rgba(0, 229, 255, 0.5);
                }
                50% {
                  box-shadow: 0 0 20px rgba(0, 229, 255, 0.8), 0 0 30px rgba(0, 229, 255, 0.4);
                }
              }
              .login-input:focus {
                animation: glow 2s ease-in-out infinite;
              }
            `}</style>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #00e5ff, #0099cc)',
                    borderRadius: '50%',
                    margin: '0 auto 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                  }}
                >
                  🔐
                </div>
                <h1
                  style={{
                    fontSize: '1.8rem',
                    fontWeight: '700',
                    color: '#00e5ff',
                    marginBottom: '0.5rem',
                  }}
                >
                  Admin Access
                </h1>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>
                  Enter your credentials to continue
                </p>
              </div>

              {error && (
                <div
                  style={{
                    background: 'rgba(255, 68, 68, 0.1)',
                    border: '1px solid #ff4444',
                    color: '#ff4444',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    maxWidth: '350px', // Reduced to match container
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      color: '#f5f5f5',
                      marginBottom: '0.5rem',
                      textAlign: 'center', // Center label to align with input
                    }}
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="login-input"
                    style={{
                      width: '250px', // Further reduced width
                      margin: '0 auto', // Center the input
                      display: 'block', // Ensure block-level for centering
                      padding: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#f5f5f5',
                      fontSize: '0.9rem',
                      transition: 'all 0.3s ease',
                      outline: 'none',
                    }}
                    placeholder="Enter admin password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    maxWidth: '350px', // Reduced to match container
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #00e5ff, #0099cc)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#000',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: 'translateY(0)',
                    boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0, 229, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(0, 229, 255, 0.3)';
                  }}
                >
                  Access Admin Panel
                </button>
              </form>

              <div
                style={{
                  textAlign: 'center',
                  marginTop: '1.5rem',
                  padding: '0.75rem',
                  background: 'rgba(255, 193, 7, 0.1)',
                  border: '1px solid rgba(255, 193, 7, 0.3)',
                  borderRadius: '8px',
                  maxWidth: '350px', // Reduced to match container
                  marginLeft: 'auto',
                  marginRight: 'auto',
                }}
              >
                <p style={{ color: '#ffc107', fontSize: '0.8rem', margin: 0 }}>
                  🔒 Secure admin authentication required
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
