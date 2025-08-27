// components/Toolbar.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Toolbar({ onBack }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 1.2rem',
          background: '#0d0d0d',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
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
          <button
            onClick={onBack}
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
            className="back-button"
            onMouseEnter={(e) => {
              e.target.style.background = '#00e5ff';
              e.target.style.color = '#0d0d0d';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#00e5ff';
            }}
          >
            ← Back
          </button>
        </div>
        <h1 style={{ color: '#00e5ff', fontSize: '1.5rem' }}>Feed App</h1>
        <div style={{ width: '70px' }}></div>
      </header>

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
                onMouse配件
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
