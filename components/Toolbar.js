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
        </div>
        <h1 style={{ color: '#00e5ff', fontSize: '1.5rem' }}>Feed App</h1>
        <div style={{ width: '70px' }}></div>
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

// pages/admin/add.js
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Toolbar from '../../components/Toolbar';

export default function AddArticle() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    imageUrl: '',
    author: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const authToken = localStorage.getItem('adminAuth');
    if (!authToken) {
      router.push('/admin/login');
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminAuth')}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }

      setSuccess('Article added successfully!');
      setFormData({ title: '', content: '', imageUrl: '', author: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Head>
        <title>Add Article - Feed App</title>
        <style jsx global>{`
          :root {
            --bg: #0d0d0d;
            --card: #1a1a1a;
            --accent: #00e5ff;
            --text: #f5f5f5;
            --muted: #888;
          }
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          html, body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: var(--bg) !important;
            color: var(--text);
            line-height: 1.6;
            min-height: 100vh;
            width: 100%;
          }
          #__next {
            background: var(--bg) !important;
            min-height: 100vh;
            width: 100%;
          }
          body {
            background: var(--bg) !important;
          }
        `}</style>
      </Head>

      <div style={{ 
        minHeight: '100vh', 
        width: '100%', 
        background: '#0d0d0d'
      }}>
        <Toolbar />

        <main
          style={{
            width: '100%',
            maxWidth: '600px',
            margin: '0 auto',
            padding: '2rem 1rem',
            minHeight: 'calc(100vh - 80px)',
            background: '#0d0d0d',
            color: '#f5f5f5',
          }}
        >
          <h1 style={{ 
            fontSize: '2rem', 
            fontWeight: '700', 
            marginBottom: '2rem', 
            color: '#00e5ff',
            textAlign: 'center'
          }}>
            Add New Article
          </h1>

          {error && (
            <div
              style={{
                background: 'rgba(255, 68, 68, 0.1)',
                border: '1px solid #ff4444',
                color: '#ff4444',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
              }}
            >
              {error}
            </div>
          )}

          {success && (
            <div
              style={{
                background: 'rgba(0, 255, 0, 0.1)',
                border: '1px solid #00ff00',
                color: '#00ff00',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
              }}
            >
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1.5rem',
            background: '#1a1a1a',
            padding: '2rem',
            borderRadius: '12px',
            border: '1px solid rgba(0, 229, 255, 0.1)'
          }}>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '1rem',
                  fontWeight: '500',
                  color: '#f5f5f5',
                  marginBottom: '0.5rem',
                }}
              >
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#00e5ff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
                required
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '1rem',
                  fontWeight: '500',
                  color: '#f5f5f5',
                  marginBottom: '0.5rem',
                }}
              >
                Content *
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows="8"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical',
                  minHeight: '120px',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#00e5ff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
                required
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '1rem',
                  fontWeight: '500',
                  color: '#f5f5f5',
                  marginBottom: '0.5rem',
                }}
              >
                Image URL
              </label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#00e5ff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '1rem',
                  fontWeight: '500',
                  color: '#f5f5f5',
                  marginBottom: '0.5rem',
                }}
              >
                Author
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#00e5ff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '1rem',
                background: 'linear-gradient(135deg, #00e5ff, #0099cc)',
                border: 'none',
                borderRadius: '8px',
                color: '#0d0d0d',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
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
              Add Article
            </button>
          </form>
        </main>
      </div>
    </>
  );
}
