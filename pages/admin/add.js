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
            background: var(--bg);
            color: var(--text);
            line-height: 1.6;
            min-height: 100vh;
            width: 100%;
          }
          #__next {
            background: var(--bg);
            min-height: 100vh;
            width: 100%;
          }
        `}</style>
      </Head>

      <Toolbar />

      <main
        style={{
          width: '100%',
          maxWidth: '1000px', // Increased container width
          margin: '0 auto',
          padding: '2rem 1rem',
          minHeight: '100vh',
          background: '#0d0d0d',
          color: '#f5f5f5',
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
                maxWidth: '500px', // Shortened input field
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
                maxWidth: '500px', // Shortened textarea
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
              Image URL
            </label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              style={{
                width: '100%',
                maxWidth: '500px', // Shortened input field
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
                maxWidth: '500px', // Shortened input field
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
              maxWidth: '500px', // Match input width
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
    </>
  );
}
