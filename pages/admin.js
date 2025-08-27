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
          <title>Admin Login - CyberFeed</title>
          <style jsx global>{`
            :root {
              --bg: #0a0a1a;
              --card: #1a1a2a;
              --accent: #00ffcc;
              --text: #e0e0ff;
              --muted: #a0a0c0;
              --error: #ff5555;
              --success: #55ffaa;
            }
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: 'Orbitron', 'Arial', sans-serif;
              background: var(--bg);
              color: var(--text);
              line-height: 1.5;
            }
            .particle-bg {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              pointer-events: none;
              background: radial-gradient(circle at 20% 20%, rgba(0, 255, 204, 0.1) 0%, transparent 70%), radial-gradient(circle at 80% 80%, rgba(0, 255, 204, 0.1) 0%, transparent 70%);
              animation: particleFlow 15s linear infinite;
            }
            @keyframes particleFlow {
              0% { background-position: 0 0, 0 0; }
              100% { background-position: 100px 100px, -100px -100px; }
            }
            input, textarea {
              transition: all 0.3s ease;
            }
            input:focus, textarea:focus {
              box-shadow: 0 0 15px rgba(0, 255, 204, 0.6);
              border-color: var(--accent);
            }
            @keyframes neonPulse {
              0%, 100% { box-shadow: 0 0 5px var(--accent), 0 0 10px var(--accent); }
              50% { box-shadow: 0 0 15px var(--accent), 0 0 20px var(--accent); }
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
            padding: '1rem'
          }}>
            <div style={{
              background: 'rgba(26, 26, 42, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 255, 204, 0.3)',
              padding: '2.5rem',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
              width: '100%',
              maxWidth: '400px',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '-30%',
                left: '-30%',
                width: '160%',
                height: '160%',
                background: 'radial-gradient(circle, rgba(0, 255, 204, 0.2) 0%, transparent 70%)',
                animation: 'neonPulse 3s ease-in-out infinite'
              }}></div>
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <h1 style={{
                  fontSize: '2.5rem',
                  fontWeight: '900',
                  color: '#00ffcc',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  marginBottom: '1rem'
                }}>
                  Cyber Login
                </h1>
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', color: '#a0a0c0', marginBottom: '0.5rem' }}>
                      Access Code
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        color: '#e0e0ff',
                        fontSize: '1rem',
                        outline: 'none'
                      }}
                      placeholder="Enter secure code"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '0.9rem',
                      background: 'linear-gradient(135deg, #00ffcc, #00aaff)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#000',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      animation: 'neonPulse 2s ease-in-out infinite'
                    }}
                  >
                    Enter Hub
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
        <title>CyberFeed Control Hub</title>
        <style jsx global>{`
          .admin-panel {
            background: var(--bg);
            min-height: 100vh;
            position: relative;
            font-family: 'Orbitron', sans-serif;
          }
          .particle-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background: radial-gradient(circle at 20% 20%, rgba(0, 255, 204, 0.1) 0%, transparent 70%), radial-gradient(circle at 80% 80%, rgba(0, 255, 204, 0.1) 0%, transparent 70%);
            animation: particleFlow 15s linear infinite;
          }
          .section-title {
            color: #00ffcc;
            font-size: 1.8rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 1rem;
            position: relative;
          }
          .section-title::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 50px;
            height: 3px;
            background: #00ffcc;
            animation: pulseLine 2s ease-in-out infinite;
          }
          @keyframes pulseLine {
            0%, 100% { width: 50px; }
            50% { width: 70px; }
          }
          .form-group {
            margin-bottom: 1.5rem;
          }
          .input, .textarea {
            width: 100%;
            padding: 0.75rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 8px;
            color: var(--text);
            font-size: 1rem;
            outline: none;
            resize: none;
            transition: all 0.3s ease;
          }
          .textarea {
            min-height: 120px;
            line-height: 1.5;
          }
          .input:focus, .textarea:focus {
            box-shadow: 0 0 15px rgba(0, 255, 204, 0.6);
            border-color: var(--accent);
          }
          .button {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            cursor: pointer;
            transition: all 0.3s ease;
          }
          .button-primary {
            background: linear-gradient(135deg, #00ffcc, #00aaff);
            color: #000;
            animation: neonPulse 2s ease-in-out infinite;
          }
          .button-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0, 255, 204, 0.5);
          }
          .button-secondary {
            background: rgba(255, 255, 255, 0.05);
            color: var(--text);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          .button-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: translateY(-3px);
          }
          .button-danger {
            background: #ff5555;
            color: #fff;
          }
          .button-danger:hover {
            background: #cc0000;
            transform: translateY(-3px);
          }
          .article-card {
            background: rgba(26, 26, 42, 0.9);
            border: 1px solid rgba(0, 255, 204, 0.2);
            border-radius: 8px;
            padding: 1rem;
            margin-bottom: 1rem;
            transition: all 0.3s ease;
          }
          .article-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0, 255, 204, 0.3);
          }
          .message {
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            font-size: 0.9rem;
          }
          .error { background: rgba(255, 85, 85, 0.2); color: #ff5555; border: 1px solid rgba(255, 85, 85, 0.5); }
          .success { background: rgba(85, 255, 170, 0.2); color: #55ffaa; border: 1px solid rgba(85, 255, 170, 0.5); }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>
      </Head>
      <div className="admin-panel">
        <div className="particle-bg"></div>
        <header style={{ padding: '1rem', textAlign: 'center', background: 'rgba(10, 10, 26, 0.9)', backdropFilter: 'blur(5px)' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#00ffcc', textTransform: 'uppercase', letterSpacing: '2px' }}>
            CyberFeed Control Hub
          </h1>
        </header>
        <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
          {error && <div className="message error" style={{ animation: 'fadeIn 0.5s ease' }}>{error}</div>}
          {success && <div className="message success" style={{ animation: 'fadeIn 0.5s ease' }}>{success}</div>}
          <section>
            <h2 className="section-title">Add New Article</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.9rem', color: '#a0a0c0', marginBottom: '0.5rem' }}>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input"
                  required
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.9rem', color: '#a0a0c0', marginBottom: '0.5rem' }}>Content *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="textarea"
                  required
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.9rem', color: '#a0a0c0', marginBottom: '0.5rem' }}>Image URL</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="input"
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.9rem', color: '#a0a0c0', marginBottom: '0.5rem' }}>Author</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="input"
                />
              </div>
              <button type="submit" className="button button-primary">Add Article</button>
              {isEditing && (
                <button type="button" onClick={cancelEdit} className="button button-secondary" style={{ marginTop: '0.5rem' }}>
                  Cancel
                </button>
              )}
            </form>
          </section>
          <section style={{ marginTop: '2rem' }}>
            <h2 className="section-title">Manage Articles</h2>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '1rem' }}>Loading...</div>
            ) : articles.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#a0a0c0', padding: '1rem' }}>No articles found.</div>
            ) : (
              articles.map((article) => (
                <div key={article.id} className="article-card">
                  <h3 style={{ fontSize: '1.2rem', color: '#e0e0ff', marginBottom: '0.5rem' }}>{article.title}</h3>
                  <p style={{ color: '#a0a0c0', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    {article.content.length > 50 ? `${article.content.substring(0, 50)}...` : article.content}
                  </p>
                  <div style={{ color: '#a0a0c0', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                    {article.date} at {article.time} by {article.author || 'Unknown'}
                  </div>
                  <div>
                    <button onClick={() => handleEdit(article)} className="button button-secondary" style={{ marginRight: '0.5rem' }}>Edit</button>
                    <button onClick={() => handleDelete(article.id)} className="button button-danger">Delete</button>
                  </div>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </>
  );
}
