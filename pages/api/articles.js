import { getArticles, addArticle, updateArticle, deleteArticle } from '../../lib/r2-client';

function verifyAdmin(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  
  const token = authHeader.slice(7);
  return token === process.env.ADMIN_PASSWORD;
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      // Public endpoint - get all articles
      const articles = await getArticles();
      return res.status(200).json(articles);
    }
    
    // All other methods require admin auth
    if (!verifyAdmin(req)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    if (req.method === 'POST') {
      // Add new article
      const { title, content, imageUrl, author } = req.body;
      
      if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
      }
      
      const newArticle = await addArticle({ title, content, imageUrl, author });
      return res.status(201).json(newArticle);
    }
    
    if (req.method === 'PUT') {
      // Update existing article
      const { id, title, content, imageUrl, author } = req.body;
      
      if (!id) {
        return res.status(400).json({ error: 'Article ID is required' });
      }
      
      const updates = {};
      if (title !== undefined) updates.title = title;
      if (content !== undefined) updates.content = content;
      if (imageUrl !== undefined) updates.imageUrl = imageUrl;
      if (author !== undefined) updates.author = author;
      
      const updatedArticle = await updateArticle(id, updates);
      return res.status(200).json(updatedArticle);
    }
    
    if (req.method === 'DELETE') {
      // Delete article
      const { id } = req.body;
      
      if (!id) {
        return res.status(400).json({ error: 'Article ID is required' });
      }
      
      await deleteArticle(id);
      return res.status(200).json({ message: 'Article deleted successfully' });
    }
    
    return res.status(405).json({ error: 'Method not allowed' });
    
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: error.message });
  }
}
