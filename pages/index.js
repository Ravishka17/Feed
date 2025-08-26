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
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading articles...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Feed App</title>
        <meta name="description" content="Latest articles and updates" />
      </Head>
      
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900">Feed App</h1>
            <p className="text-gray-600 mt-2">Latest articles and updates</p>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {articles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles available yet.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {articles.map((article) => (
                <article key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  {article.imageUrl && (
                    <div className="aspect-video bg-gray-200">
                      <img 
                        src={article.imageUrl} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                      {article.title}
                    </h2>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                      <span>{article.date}</span>
                      <span>{article.time}</span>
                      {article.author && <span>By {article.author}</span>}
                    </div>
                    
                    <div className="prose max-w-none">
                      <p className="text-gray-700 leading-relaxed">
                        {article.content}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>

        <footer className="bg-white border-t mt-16">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-500">
            <p>&copy; 2025 Feed App. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
