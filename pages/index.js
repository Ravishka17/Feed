import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Feed() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/articles');
      if (!response.ok) {
        throw new Error('Failed to fetch articles');
      }
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Head>
          <title>Feed App</title>
          <meta name="description" content="Latest articles and updates" />
          <meta name="theme-color" content="#00e5ff" />
          <link rel="manifest" href="/manifest.json" />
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
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '50vh',
          fontSize: '1.2rem',
          color: '#888'
        }}>
          Loading…
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Head>
          <title>Feed App</title>
          <meta name="description" content="Latest articles and updates" />
          <meta name="theme-color" content="#00e5ff" />
          <link rel="manifest" href="/manifest.json" />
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
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '50vh',
          fontSize: '1.2rem',
          color: '#ff4444'
        }}>
          Error: {error}
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Feed App</title>
        <meta name="description" content="Latest articles and updates" />
        <meta name="theme-color" content="#00e5ff" />
        <link rel="manifest" href="/manifest.json" />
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
      
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 1.2rem',
        background: 'var(--bg)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
      }}>
        <h1 style={{ color: 'var(--accent)', fontSize: '1.5rem' }}>Feed App</h1>
        <span style={{ color: 'var(--muted)' }}>🌐 Live</span>
      </header>

      <main style={{
        paddingTop: '0.5rem' // Adds space below sticky header
      }}>
        {articles.length === 0 ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '50vh',
            fontSize: '1.2rem',
            color: 'var(--muted)'
          }}>
            No articles available yet.
          </div>
        ) : (
          <section style={{
            display: 'grid',
            gap: '1rem',
            padding: '1rem',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
          }}>
            {articles.map((article) => (
              <article 
                key={article.id} 
                style={{
                  background: 'var(--card)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: '0.3s transform',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {article.imageUrl && (
                  <img 
                    src={article.imageUrl} 
                    alt={article.title}
                    style={{
                      width: '100%',
                      aspectRatio: '16/9',
                      objectFit: 'cover'
                    }}
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                )}
                
                <div style={{ padding: '1rem' }}>
                  <h2 style={{
                    fontSize: '1.1rem',
                    marginBottom: '0.5rem',
                    color: 'var(--text)'
                  }}>
                    {article.title}
                  </h2>
                  
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--muted)',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    marginBottom: '0.5rem'
                  }}>
                    {article.content}
                  </p>
                  
                  <div style={{
                    fontSize: '0.8rem',
                    color: '#666',
                    marginBottom: '0.7rem'
                  }}>
                    {article.date} • {article.time}
                    {article.author && ` • By ${article.author}`}
                  </div>
                  
                  <span style={{
                    display: 'inline-block',
                    color: 'var(--accent)',
                    fontWeight: '600',
                    textDecoration: 'none',
                    fontSize: '0.9rem'
                  }}>
                    Read More →
                  </span>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}
