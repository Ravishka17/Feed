// components/Toolbar.js
import { useState } from 'react';
import Link from 'next/link';

export default function Toolbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header
        style={{
          width: '100vw',
          maxWidth: '100vw',
          position: 'fixed', // Changed from sticky to fixed
          top: 0,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 1.2rem',
          background: '#0d0d0d',
          zIndex: 1000,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
          boxSizing: 'border-box',
          margin: 0,
          transform: 'translateX(0)', // Force positioning
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '0 0 auto' }}>
          <button
            onClick={toggleMenu}
            style={{
              background: 'transparent',
              color: '#00e5ff',
              border: '1px solid #00e5ff',
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: '0.3s all',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#00e5ff';
              e.target.style.color = '#0d0d0d';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#00e5ff';
            }}
          >
            ☰ Menu
          </button>
        </div>
        
        <h1 style={{ 
          color: '#00e5ff', 
          fontSize: '1.5rem', 
          flex: '1', 
          textAlign: 'center',
          margin: 0 
        }}>
          Feed App
        </h1>
        
        {/* Invisible spacer to balance the layout - matches the menu button width */}
        <div style={{ 
          flex: '0 0 auto',
          width: '70px', // Keep this for visual balance but make it responsive
          '@media (max-width: 480px)': {
            width: '50px'
          }
        }}></div>
      </header>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1500,
          }}
          onClick={toggleMenu}
        />
      )}

      {/* Side Menu */}
      {isMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '250px',
            height: '100vh',
            background: '#1a1a1a',
            padding: '2rem 1rem',
            zIndex: 2000,
            boxShadow: '2px 0 5px rgba(0, 0, 0, 0.3)',
            transition: 'transform 0.3s ease',
            transform: isMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
          }}
        >
          <button
            onClick={toggleMenu}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'transparent',
              color: '#00e5ff',
              border: 'none',
              fontSize: '1.2rem',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
          <h2 style={{ color: '#00e5ff', fontSize: '1.2rem', marginBottom: '1rem' }}>
            Admin Menu
          </h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link href="/admin/add">
              <a
                style={{
                  color: '#f5f5f5',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#00e5ff';
                  e.target.style.color = '#0d0d0d';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#f5f5f5';
                }}
              >
                Add Article
              </a>
            </Link>
            <Link href="/admin/manage">
              <a
                style={{
                  color: '#f5f5f5',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#00e5ff';
                  e.target.style.color = '#0d0d0d';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#f5f5f5';
                }}
              >
                Manage Articles
              </a>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
