// pages/api/articles/[id].js

export default async function handler(req, res) {
  const { id } = req.query;

  try {
    // Fetch all articles from your existing API
    const response = await fetch(`${req.headers.host.includes('localhost') ? 'http://' : 'https://'}${req.headers.host}/api/articles`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch articles');
    }
    
    const articles = await response.json();
    
    // Find the article by ID
    const article = articles.find(article => article.id === id);

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.status(200).json(article);
  } catch (error) {
    console.error('Error fetching article:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
}
