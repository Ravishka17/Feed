import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Admin() {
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
    author: ''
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const method = isEditing ? 'PUT' : 'POST';
      const body = isEditing ? { id: editingId, ...formData } : formData;
      const response = await fetch('/api/articles', {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${password}`
        },
        body: JSON.stringify(body)
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }
      setSuccess(isEditing ? 'Article updated successfully!' : 'Article added successfully!');
      setFormData({ title: '', content: '', imageUrl: '', author: '' });
      setIsEditing(false);
      setEditingId(null);
      fetchArticles();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      content: article.content,
      imageUrl: article.imageUrl || '',
      author: article.author || ''
    });
    setIsEditing(true);
    setEditingId(article.id);
    setError('');
    setSuccess('');
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      const response = await fetch('/api/articles', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${password}`
        },
        body: JSON.stringify({ id })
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
              --error: #ff4d4d;
              --success: #00cc99;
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
            input, textarea {
              transition: all 0.3s ease;
            }
            input:focus, textarea:focus {
              box-shadow: 0 0 8px rgba(0, 229, 255, 0.3);
              border-color: var(--accent);
            }
            @keyframes glow {
              0%, 100% { box-shadow: 0 0 5px rgba(0, 229, 255, 0.5); }
              50% { box-shadow: 0 0 20px rgba(0, 229, 255, 0.8); }
            }
            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 0.5; }
              50% { transform: scale(1.1); opacity: 0.8; }
            }
          `}</style>
        </Head>
        <div style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <div style={{
            background: 'rgba(26, 26, 26, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(0, 229, 255, 0.1)',
            padding: '3rem',
            borderRadius: '20px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            width: '100%',
            maxWidth: '400px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50%',
              left: '-50%',
              width: '200%',
              height: '200%',
              background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
              animation: 'pulse 4s ease-in-out infinite'
            }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #00e5ff, #0099cc)',
                  borderRadius: '50%',
                  margin: '0 auto 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px'
                }}>
                  🔐
                </div>
                <h1 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  color: '#00e5ff',
                  marginBottom: '0.5rem'
                }}>
                  Admin Access
                </h1>
                <p style={{
                  color: '#888',
                  fontSize: '0.9rem'
                }}>
                  Enter your credentials to continue
                </p>
              </div>
              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    color: '#f5f5f5',
                    marginBottom: '0.5rem'
                  }}>
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      color: '#f5f5f5',
                      fontSize: '1rem',
                      outline: 'none'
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
                    boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)'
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
              <div style={{
                textAlign: 'center',
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'rgba(255, 193, 7, 0.1)',
                border: '1px solid rgba(255, 193, 7, 0.3)',
                borderRadius: '8px'
              }}>
                <p style={{
                  color: '#ffc107',
                  fontSize: '0.8rem',
                  margin: 0
                }}>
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
        <title>Admin Panel - Feed App</title>
        <style jsx global>{`
          .admin-panel {
            background: linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%);
            min-height: 100vh;
          }
          .header {
            background: rgba(26, 26, 26, 0.95);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(0, 229, 255, 0.1);
          }
          .card {
            background: rgba(26, 26, 26, 0.95);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
            backdrop-filter: blur(5px);
          }
          .input, .textarea {
            width: 100%;
            padding: 1rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            color: var(--text);
            font-size: 1rem;
            outline: none;
            resize: none;
          }
          .textarea {
            min-height: 120px;
          }
          .button {
            padding: 0.75rem 1.5rem;
            border-radius: 12px;
            font-weight: 600;
            transition: all 0.3s ease;
          }
          .button-primary {
            background: linear-gradient(135deg, #00e5ff, #0099cc);
            color: #000;
          }
          .button-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 229, 255, 0.4);
          }
          .button-secondary {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: var(--text);
          }
          .button-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
          }
          .button-danger {
            background: #ff4d4d;
            color: #fff;
          }
          .button-danger:hover {
            background: #e60000;
          }
          .button-warning {
            background: #ffa500;
            color: #000;
          }
          .button-warning:hover {
            background: #e69500;
          }
        `}</style>
      </Head>
      <div className="admin-panel">
        <header className="header">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold" style={{ color: '#00e5ff' }}>
                CyberAdmin Panel
              </h1>
              <div className="space-x-4">
                <a href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  View Feed
                </a>
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8">
          {error && (
            <div className="bg-red-900/30 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-900/30 border border-green-500/50 text-green-300 px-4 py-3 rounded-lg mb-6">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Article Form */}
            <div className="card p-6">
              <h2 className="text-xl font-bold mb-4 text-cyan-400">
                {isEditing ? 'Edit Article' : 'Add New Article'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Content *
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows="6"
                    className="textarea"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="input"
                  />
                </div>
                <div className="flex space-x-3">
                  <button type="submit" className="flex-1 button button-primary">
                    {isEditing ? 'Update Article' : 'Add Article'}
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="button button-secondary"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Articles List */}
            <div className="card p-6">
              <h2 className="text-xl font-bold mb-4 text-cyan-400">Manage Articles</h2>
              {loading ? (
                <p className="text-gray-400">Loading articles...</p>
              ) : articles.length === 0 ? (
                <p className="text-gray-400">No articles found.</p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {articles.map((article) => (
                    <div key={article.id} className="border border-gray-700/50 rounded-lg p-4">
                      <h3 className="font-semibold text-lg text-gray-200 mb-2">{article.title}</h3>
                      <p className="text-gray-400 text-sm mb-2">
                        {article.content.length > 100
                          ? `${article.content.substring(0, 100)}...`
                          : article.content
                        }
                      </p>
                      <div className="text-xs text-gray-500 mb-3">
                        {article.date} at {article.time}
                        {article.author && ` by ${article.author}`}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(article)}
                          className="button button-warning"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(article.id)}
                          className="button button-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
