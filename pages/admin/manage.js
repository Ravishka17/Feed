import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Toolbar from '../../components/Toolbar';

export default function ManageArticles() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    imageUrl: '',
    author: '',
  });

  useEffect(() => {
    if (isAuthenticated) {
      fetchArticles();
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    localStorage.setItem('adminAuth', password);
  };

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/articles');
      if (!response.ok) throw new Error('Failed to fetch articles');
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      content: article.content,
      imageUrl: article.imageUrl || '',
      author: article.author || '',
    });
    setIsEditing(true);
    setEditingId(article.id);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/articles', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ id: editingId, ...formData }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }

      setSuccess('Article updated successfully!');
      setFormData({ title: '', content: '', imageUrl: '', author: '' });
      setIsEditing(false);
      setEditingId(null);
      fetchArticles();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await fetch('/api/articles', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }

      setSuccess('Article deleted successfully!');
      fetchArticles();
    } catch (err) {
      setError(err.message);
    }
  };

  const cancelEdit = () => {
    setFormData({ title: '', content: '', imageUrl: '', author: '' });
    setIsEditing(false);
    setEditingId(null);
    setError('');
    setSuccess('');
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <Head>
          <title>Admin Login - Feed App</title>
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
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              background: var(--bg);
              color: var(--text);
              line-height: 1.6;
            }
          `}</style>
        </Head>

        <Toolbar onBack={handleBack} />

        <div
          style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div
            style={{
              background: 'rgba(26, 26, 26, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 229, 255, 0.1)',
              padding: '3rem',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              width: '100%',
              maxWidth: '400px',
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
                0%,
                100% {
                  transform: scale(1);
                  opacity: 0.5;
                }
                50% {
                  transform: scale(1.1);
                  opacity: 0.8;
                }
              }
              @keyframes glow {
                0%,
                100% {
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
                    fontSize: '2rem',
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

              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      color: '#f5f5f5',
                      marginBottom: '0.5rem',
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
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      color: '#f5f5f5',
                      fontSize: '1rem',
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
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #00e5ff, #0099cc)',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#000',
                    fontSize: '1rem',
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
                  padding: '1rem',
                  background: 'rgba(255, 193, 7, 0.1)',
                  border: '1px solid rgba(255, 193, 7, 0.3)',
                  borderRadius: '8px',
                }}
              >
                <p style={{ color: '#ffc107', fontSize: '0.8rem', margin: 0 }}>
                  🔒 Secure admin authentication required
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Manage Articles - Feed App</title>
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
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.6;
          }
        `}</style>
      </Head>

      <Toolbar onBack={handleBack} />

      <main
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem 1rem',
          minHeight: '100vh',
          background: '#0d0d0d',
          color: '#f5f5f5',
        }}
      >
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', color: '#00e5ff' }}>
          Manage Articles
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

        {isEditing && (
          <div
            style={{
              background: '#1a1a1a',
              padding: '1.5rem',
              borderRadius: '8px',
              marginBottom: '2rem',
            }}
          >
            <h2 style={{ fontSize: '1.5rem', color: '#00e5ff', marginBottom: '1rem' }}>
              Edit Article
            </h2>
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
                    padding: '0.75rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#f5f5f5',
                    fontSize: '1rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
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
                  Update Article
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid #888',
                    borderRadius: '8px',
                    color: '#f5f5f5',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#888';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div
            style={{
              textAlign: 'center',
              color: '#888',
              fontSize: '1.2rem',
            }}
          >
            Loading articles...
          </div>
        ) : articles.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              color: '#888',
              fontSize: '1.2rem',
            }}
          >
            No articles found.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {articles.map((article) => (
              <div
                key={article.id}
                style={{
                  background: '#1a1a1a',
                  padding: '1rem',
                  borderRadius: '8px',
                  border: '1px solid #333',
                }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#f5f5f5', marginBottom: '0.5rem' }}>
                  {article.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#e0e0e0', marginBottom: '0.5rem' }}>
                  {article.content.length > 100 ? `${article.content.substring(0, 100)}...` : article.content}
                </p>
                <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '1rem' }}>
                  {article.date} at {article.time}
                  {article.author && ` by ${article.author}`}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleEdit(article)}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#f5c107',
                      border: 'none',
                      borderRadius: '6px',
                      color: '#0d0d0d',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#e0a800';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f5c107';
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(article.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#ff4444',
                      border: 'none',
                      borderRadius: '6px',
                      color: '#f5f5f5',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#cc0000';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#ff4444';
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
