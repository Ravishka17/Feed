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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
          <title>Admin Login - CyberFeed</title>
          <style jsx global>{`
            :root {
              --bg: #0a0a0a;
              --card: #1c1c1e;
              --accent: #00ffea;
              --text: #e0e0e0;
              --muted: #6b7280;
              --error: #ff4d4d;
              --success: #00cc99;
            }
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
              background: var(--bg);
              color: var(--text);
              line-height: 1.6;
            }
            .particle-bg {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              pointer-events: none;
              background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><circle cx="10" cy="10" r="1" fill="rgba(0, 255, 234, 0.2)"/><circle cx="50" cy="50" r="1.5" fill="rgba(0, 255, 234, 0.3)"/><circle cx="90" cy="90" r="1" fill="rgba(0, 255, 234, 0.2)"/></svg>') repeat;
              animation: particleMove 20s linear infinite;
            }
            @keyframes particleMove {
              0% { background-position: 0 0; }
              100% { background-position: 100px 100px; }
            }
            input, textarea {
              transition: all 0.3s ease;
            }
            input:focus, textarea:focus {
              box-shadow: 0 0 10px rgba(0, 255, 234, 0.5);
              border-color: var(--accent);
            }
            @keyframes glow {
              0%, 100% { box-shadow: 0 0 5px rgba(0, 255, 234, 0.5); }
              50% { box-shadow: 0 0 20px rgba(0, 255, 234, 0.8); }
            }
            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 0.4; }
              50% { transform: scale(1.2); opacity: 0.7; }
            }
          `}</style>
        </Head>
        <div style={{ minHeight: '100vh', position: 'relative' }}>
          <div className="particle-bg"></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1c2526 100%)',
            padding: '1rem'
          }}>
            <div style={{
              background: 'rgba(28, 28, 30, 0.95)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(0, 255, 234, 0.2)',
              padding: '3rem',
              borderRadius: '16px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
              width: '100%',
              maxWidth: '420px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(0, 255, 234, 0.1) 0%, transparent 70%)',
                animation: 'pulse 5s ease-in-out infinite'
              }}></div>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: 'linear-gradient(135deg, #00ffea, #00a3cc)',
                    borderRadius: '50%',
                    margin: '0 auto 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    boxShadow: '0 0 15px rgba(0, 255, 234, 0.5)'
                  }}>
                    🔐
                  </div>
                  <h1 style={{
                    fontSize: '2.2rem',
                    fontWeight: '800',
                    color: '#00ffea',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    CyberFeed Admin
                  </h1>
                  <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                    Secure access to manage content
                  </p>
                </div>
                <form onSubmit={handleLogin}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      color: '#e0e0e0',
                      marginBottom: '0.5rem'
                    }}>
                      Admin Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        borderRadius: '10px',
                        color: '#e0e0e0',
                        fontSize: '1rem',
                        outline: 'none'
                      }}
                      placeholder="Enter secure password"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'linear-gradient(135deg, #00ffea, #00a3cc)',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#000',
                      fontSize: '1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.4s ease',
                      animation: 'glow 2s ease-in-out infinite'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 10px 20px rgba(0, 255, 234, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 5px 15px rgba(0, 255, 234, 0.3)';
                    }}
                  >
                    Enter Control Hub
                  </button>
                </form>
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
        <title>Admin Control Hub - CyberFeed</title>
        <style jsx global>{`
          .admin-panel {
            background: linear-gradient(135deg, #0a0a0a 0%, #1c2526 100%);
            min-height: 100vh;
            position: relative;
            overflow-x: hidden;
          }
          .particle-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><circle cx="10" cy="10" r="1" fill="rgba(0, 255, 234, 0.2)"/><circle cx="50" cy="50" r="1.5" fill="rgba(0, 255, 234, 0.3)"/><circle cx="90" cy="90" r="1" fill="rgba(0, 255, 234, 0.2)"/></svg>') repeat;
            animation: particleMove 20s linear infinite;
          }
          .header {
            background: rgba(28, 28, 30, 0.95);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(0, 255, 234, 0.2);
          }
          .sidebar {
            background: rgba(28, 28, 30, 0.95);
            backdrop-filter: blur(12px);
            border-right: 1px solid rgba(0, 255, 234, 0.2);
            transition: transform 0.3s ease;
          }
          .card {
            background: rgba(28, 28, 30, 0.95);
            border: 1px solid rgba(0, 255, 234, 0.15);
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(8px);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 40px rgba(0, 255, 234, 0.2);
          }
          .input, .textarea {
            width: 100%;
            padding: 1rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 10px;
            color: var(--text);
            font-size: 1rem;
            outline: none;
            resize: none;
          }
          .textarea {
            min-height: 150px;
          }
          .button {
            padding: 0.75rem 1.5rem;
            border-radius: 10px;
            font-weight: 600;
            transition: all 0.3s ease;
          }
          .button-primary {
            background: linear-gradient(135deg, #00ffea, #00a3cc);
            color: #000;
            animation: glow 2s ease-in-out infinite;
          }
          .button-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(0, 255, 234, 0.5);
          }
          .button-secondary {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: var(--text);
          }
          .button-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: translateY(-3px);
          }
          .button-danger {
            background: #ff4d4d;
            color: #fff;
          }
          .button-danger:hover {
            background: #e60000;
            transform: translateY(-3px);
          }
          .button-warning {
            background: #ffa500;
            color: #000;
          }
          .button-warning:hover {
            background: #e69500;
            transform: translateY(-3px);
          }
          .spinner {
            border: 4px solid rgba(0, 255, 234, 0.2);
            border-top: 4px solid #00ffea;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            animation: spin 1s linear infinite;
            margin: 0 auto;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes slideIn {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
        `}</style>
      </Head>
      <div className="admin-panel">
        <div className="particle-bg"></div>
        {/* Sidebar */}
        <div
          className="sidebar"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '250px',
            height: '100%',
            transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
            zIndex: 1000,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          <h2 style={{ color: '#00ffea', fontSize: '1.5rem', fontWeight: '700' }}>
            CyberFeed
          </h2>
          <a href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            View Feed
          </a>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-red-400 hover:text-red-300 transition-colors text-left"
          >
            Logout
          </button>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{
            position: 'fixed',
            top: '1rem',
            left: '1rem',
            zIndex: 1001,
            background: 'rgba(0, 255, 234, 0.2)',
            border: 'none',
            borderRadius: '8px',
            padding: '0.5rem',
            cursor: 'pointer'
          }}
        >
          {isSidebarOpen ? '✖' : '☰'}
        </button>
        <header className="header">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold" style={{ color: '#00ffea', textTransform: 'uppercase' }}>
              CyberFeed Control Hub
            </h1>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-8">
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
              <h2 className="text-xl font-bold mb-4" style={{ color: '#00ffea' }}>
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
              <h2 className="text-xl font-bold mb-4" style={{ color: '#00ffea' }}>
                Manage Articles
              </h2>
              {loading ? (
                <div className="spinner"></div>
              ) : articles.length === 0 ? (
                <p className="text-gray-400">No articles found.</p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      className="card p-4"
                      style={{ border: '1px solid rgba(0, 255, 234, 0.15)' }}
                    >
                      <h3 className="font-semibold text-lg text-gray-200 mb-2">
                        {article.title}
                      </h3>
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
