import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Toolbar from '../../components/Toolbar';

export default function ArticleDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchArticle();
    }
  }, [id]);

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/articles/${id}`);
      if (!response.ok) {
        throw new Error('Article not found');
      }
      const data = await response.json();
      setArticle(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  if (loading) {
    return (
      <>
        <Head>
          <title>Loading Article...</title>
          <style dangerouslySetInnerHTML={{
            __html: `
              * { margin: 0; padding: 0; box-sizing: border-box; }
              html, body { 
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                background: #0d0d0d; 
                color: #f5f5f5; 
                line-height: 1.6;
                min-height: 100vh;
              }
              #__next { background: #0d0d0d; min-height: 100vh; }
            `
          }} />
        </Head>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          fontSize: '1.2rem',
          color: '#888'
        }}>
          Loading article...
        </div>
      </>
    );
  }

  if (error || !article) {
    return (
      <>
        <Head>
          <title>Article Not Found</title>
          <style dangerouslySetInnerHTML={{
            __html: `
              * { margin: 0; padding: 0; box-sizing: border-box; }
              html, body { 
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                background: #0d0d0d; 
                color: #f5f5f5; 
                line-height: 1.6;
                min-height: 100vh;
              }
              #__next { background: #0d0d0d; min-height: 100vh; }
            `
          }} />
        </Head>
        <Toolbar onBack={handleBack} />
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          textAlign: 'center',
          padding: '2rem'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😔</div>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#ff4444' }}>
            Article Not Found
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#888', marginBottom: '2rem' }}>
            The article you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={handleBack}
            style={{
              background: '#00e5ff',
              color: '#0d0d0d',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: '0.3s all'
            }}
          >
            ← Go Back
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{article.title} - Feed App</title>
        <meta name="description" content={article.content?.substring(0, 160)} />
        <meta name="theme-color" content="#00e5ff" />
        <style dangerouslySetInnerHTML={{
          __html: `
            * { margin: 0; padding: 0; box-sizing: border-box; }
            html, body { 
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              background: #0d0d0d; 
              color: #f5f5f5; 
              line-height: 1.7;
              min-height: 100vh;
            }
            #__next { background: #0d0d0d; min-height: 100vh; }
            
            .article-content {
              white-space: pre-line;
              word-wrap: break-word;
            }
            
            .article-content p {
              margin-bottom: 1.5rem;
            }
            
            .article-content h1, .article-content h2, .article-content h3 {
              margin-top: 2rem;
              margin-bottom: 1rem;
              color: #00e5ff;
            }
            
            .back-button:hover {
              transform: scale(1.05);
            }
          `
        }} />
      </Head>

      <Toolbar onBack={handleBack} />

      {/* Article Content */}
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
        {article.imageUrl && (
          <div style={{ marginBottom: '2rem', borderRadius: '12px', overflow: 'hidden' }}>
            <img
              src={article.imageUrl}
              alt={article.title}
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        )}

        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: '#f5f5f5',
            lineHeight: '1.2',
          }}
        >
          {article.title}
        </h1>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #333',
            fontSize: '0.9rem',
            color: '#888',
          }}
        >
          {article.author && <span>👤 By {article.author}</span>}
          {article.date && <span>📅 {article.date}</span>}
          {article.time && <span>🕐 {article.time}</span>}
        </div>

        <div
          className="article-content"
          style={{
            fontSize: '1.1rem',
            lineHeight: '1.8',
            color: '#e0e0e0',
          }}
        >
          {article.content}
        </div>
      </main>
    </>
  );
}
