import { getArticles } from '../../../lib/r2-client';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Article ID is required' });
  }

  try {
    // Get all articles from articles.json in R2
    const articles = await getArticles();
    
    // Find the specific article by ID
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
