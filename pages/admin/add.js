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

  // Check authentication on mount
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
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          html {
            background: #0d0d0d !important;
            height: 100%;
            overflow-x: hidden;
            width: 100% !important;
          }
          
          body {
            background: #0d0d0d !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #f5f5f5;
            line-height: 1.6;
            min-height: 100vh;
            width: 100% !important;
            overflow-x: hidden;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          #__next {
            background: #0d0d0d !important;
            min-height: 100vh;
            width: 100% !important;
            position: relative;
            margin: 0 !important;
            padding: 0 !important;
          }

          /* Force full width on all containers */
          * {
            background-color: transparent !important;
          }
          
          html, body, #__next {
            background-color: #0d0d0d !important;
            width: 100vw !important;
            max-width: 100vw !important;
          }
          
          /* Force header and toolbar to full width */
          header {
            width: 100vw !important;
            max-width: 100vw !important;
            left: 0 !important;
            right: 0 !important;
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
          width: '100vw',
          maxWidth: '100vw',
          background: '#0d0d0d',
          position: 'relative',
          margin: 0,
          padding: 0,
        }}
      >
        <div style={{ 
          width: '100vw', 
          maxWidth: '100vw', 
          background: '#0d0d0d',
          position: 'relative',
          margin: 0,
          padding: 0,
        }}>
          <Toolbar />
        </div>

        <main
          style={{
            minHeight: 'calc(100vh - 80px)',
            width: '100%',
            maxWidth: '600px',
            margin: '0 auto',
            padding: '2rem 1rem',
            background: '#0d0d0d',
            color: '#f5f5f5',
            position: 'relative',
          }}
        >
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', color: '#00e5ff' }}>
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

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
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
                  maxWidth: '280px', // Reduced to 280px for narrower fields
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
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
                rows="6"
                style={{
                  width: '100%',
                  maxWidth: '280px', // Reduced to 280px for narrower fields
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
                  resize: 'vertical',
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
                  maxWidth: '280px', // Reduced to 280px for narrower fields
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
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
                  maxWidth: '280px', // Reduced to 280px for narrower fields
                  padding: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#f5f5f5',
                  fontSize: '1rem',
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                maxWidth: '280px', // Match input width
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #00e5ff, #0099cc)',
                border: 'none',
                borderRadius: '8px',
                color: '#0d0d0d',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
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
