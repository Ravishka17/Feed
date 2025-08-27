import { useState, useEffect } from 'react';
import Head from 'next/head';

// Skeleton loading component
const SkeletonCard = () => (
  <div style={{
    background: 'var(--card)',
    borderRadius: '12px',
    padding: '1rem',
    animation: 'pulse 2s infinite'
  }}>
    <div style={{ 
      height: '150px', 
      background: '#333', 
      borderRadius: '8px', 
      marginBottom: '1rem' 
    }} />
    <div style={{ 
      height: '20px', 
      background: '#333', 
      borderRadius: '4px', 
      marginBottom: '0.5rem', 
      width: '80%' 
    }} />
    <div style={{ 
      height: '15px', 
      background: '#333', 
      borderRadius: '4px', 
      marginBottom: '0.5rem', 
      width: '60%' 
    }} />
    <div style={{ 
      height: '60px', 
      background: '#333', 
      borderRadius: '4px',
      width: '100%' 
    }} />
  </div>
);

// Reusable Head component
const AppHead = () => (
  <Head>
    <title>Feed App</title>
    <meta name="description" content="Latest articles and updates" />
    <meta name="theme-color" content="#00e5ff" />
    <link rel="manifest" href="/manifest.json" />
    <style dangerouslySetInnerHTML={{
      __html: `
        :root {
          --bg: #0d0d0d;
          --card: #1a1a1a;
          --accent: #00e5ff;
          --text: #f5f5f5;
          --muted: #888;
          --error: #ff4444;
          --success: #00ff88;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html, body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          background: #0d0d0d !important;
          background-color: #0d0d0d !important;
          color: #f5f5f5 !important;
          line-height: 1.6;
          min-height: 100vh;
        }
        
        #__next {
          background: #0d0d0d !important;
          min-height: 100vh;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0d0d0d;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #1a1a1a;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #00e5ff;
        }
        
        *:focus {
          outline: 2px solid #00e5ff;
          outline-offset: 2px;
        }
      `
    }} />
  </Head>
);

export default function Feed() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      
      const response = await fetch('/api/articles');
      if (!response.ok) {
        throw new Error(`Failed to fetch articles: ${response.status}`);
      }
      
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    fetchArticles(true);
  };

  const handleArticleClick = (article) => {
    if (article.url) {
      window.open(article.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleArticleKeyDown = (e, article) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleArticleClick(article);
    }
  };

  if (loading) {
    return (
      <>
        <AppHead />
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
          <span style={{ color: 'var(--muted)' }}>🌐 Loading...</span>
        </header>
        
        <main style={{ paddingTop: '0.5rem' }}>
          <section style={{
            display: 'grid',
            gap: '1rem',
            padding: '1rem',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
          }}>
            {[...Array(6)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </section>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AppHead />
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
          <span style={{ color: 'var(--error)' }}>❌ Error</span>
        </header>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '50vh',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '1rem'
          }}>😔</div>
          <h2 style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            color: 'var(--error)'
          }}>
            Something went wrong
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--muted)',
            marginBottom: '2rem',
            maxWidth: '400px'
          }}>
            {error}
          </p>
          <button
            onClick={handleRefresh}
            style={{
              background: 'var(--accent)',
              color: 'var(--bg)',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: '0.3s all'
            }}
            onMouseEnter={(e) => { e.target.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
          >
            Try Again
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <AppHead />
      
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            style={{
              background: 'transparent',
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '0.9rem',
              cursor: refreshing ? 'not-allowed' : 'pointer',
              transition: '0.3s all',
              opacity: refreshing ? 0.6 : 1
            }}
            onMouseEnter={(e) => {
              if (!refreshing) {
                e.target.style.background = 'var(--accent)';
                e.target.style.color = 'var(--bg)';
              }
            }}
            onMouseLeave={(e) => {
              if (!refreshing) {
                e.target.style.background = 'transparent';
                e.target.style.color = 'var(--accent)';
              }
            }}
          >
            {refreshing ? '↻ Refreshing...' : '↻ Refresh'}
          </button>
          <span style={{ color: 'var(--success)' }}>🌐 Live</span>
        </div>
      </header>

      <main style={{ paddingTop: '0.5rem' }}>
        {articles.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '50vh',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '3rem',
              marginBottom: '1rem'
            }}>📰</div>
            <h2 style={{
              fontSize: '1.5rem',
              marginBottom: '0.5rem',
              color: 'var(--text)'
            }}>
              No articles yet
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--muted)'
            }}>
              Check back later for the latest updates!
            </p>
          </div>
        ) : (
          <>
            <div style={{
              padding: '1rem 1rem 0.5rem',
              color: 'var(--muted)',
              fontSize: '0.9rem'
            }}>
              {articles.length} article{articles.length !== 1 ? 's' : ''} available
            </div>
            
            <section style={{
              display: 'grid',
              gap: '1rem',
              padding: '0.5rem 1rem 1rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
            }}>
              {articles.map((article, index) => (
                <article 
                  key={article.id || index}
                  tabIndex={0}
                  role="button"
                  aria-label={`Read article: ${article.title}`}
                  className="fade-in"
                  style={{
                    background: 'var(--card)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    transition: '0.3s all',
                    cursor: 'pointer',
                    animationDelay: `${index * 0.1}s`
                  }}
                  onClick={() => handleArticleClick(article)}
                  onKeyDown={(e) => handleArticleKeyDown(e, article)}
                  onMouseEnter={(e) => { 
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 229, 255, 0.1)';
                  }}
                  onMouseLeave={(e) => { 
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {article.imageUrl && (
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <img 
                        src={article.imageUrl} 
                        alt={article.title || 'Article image'}
                        style={{
                          width: '100%',
                          aspectRatio: '16/9',
                          objectFit: 'cover',
                          transition: '0.3s transform'
                        }}
                        loading="lazy"
                        onError={(e) => { 
                          e.target.parentNode.style.display = 'none'; 
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                        }}
                      />
                    </div>
                  )}
                  
                  <div style={{ padding: '1rem' }}>
                    <h2 style={{ 
                      fontSize: '1.1rem', 
                      marginBottom: '0.5rem', 
                      color: 'var(--text)',
                      fontWeight: '600',
                      lineHeight: '1.4'
                    }}>
                      {article.title}
                    </h2>
                    
                    {article.content && (
                      <p style={{
                        fontSize: '0.9rem',
                        color: 'var(--muted)',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        marginBottom: '0.75rem',
                        lineHeight: '1.5'
                      }}>
                        {article.content}
                      </p>
                    )}
                    
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666', 
                      marginBottom: '0.7rem',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem'
                    }}>
                      {article.date && <span>📅 {article.date}</span>}
                      {article.time && <span>🕐 {article.time}</span>}
                      {article.author && <span>👤 {article.author}</span>}
                    </div>
                    
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      color: 'var(--accent)',
                      fontWeight: '600',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: '0.3s all'
                    }}>
                      Read More <span style={{ marginLeft: '0.5rem' }}>→</span>
                    </span>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}
      </main>
    </>
  );
}
