import { S3Client, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';

const r2Client = new S3Client({
  region: 'auto',
  endpoint: process.env.CLOUDFLARE_R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET_NAME = process.env.CLOUDFLARE_R2_BUCKET_NAME;
const ARTICLES_KEY = 'articles.json';

export async function getArticles() {
  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: ARTICLES_KEY,
    });
    
    const response = await r2Client.send(command);
    const body = await response.Body.transformToString();
    return JSON.parse(body);
  } catch (error) {
    if (error.name === 'NoSuchKey') {
      // File doesn't exist yet, return empty array
      return [];
    }
    throw error;
  }
}

export async function saveArticles(articles) {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: ARTICLES_KEY,
    Body: JSON.stringify(articles, null, 2),
    ContentType: 'application/json',
  });
  
  await r2Client.send(command);
}

export async function addArticle(article) {
  const articles = await getArticles();
  const newArticle = {
    id: generateId(),
    title: article.title,
    content: article.content,
    imageUrl: article.imageUrl || '',
    author: article.author || '',
    date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    time: new Date().toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  articles.unshift(newArticle); // Add to beginning
  await saveArticles(articles);
  return newArticle;
}

export async function updateArticle(id, updates) {
  const articles = await getArticles();
  const index = articles.findIndex(article => article.id === id);
  
  if (index === -1) {
    throw new Error('Article not found');
  }
  
  articles[index] = {
    ...articles[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  await saveArticles(articles);
  return articles[index];
}

export async function deleteArticle(id) {
  const articles = await getArticles();
  const filteredArticles = articles.filter(article => article.id !== id);
  
  if (filteredArticles.length === articles.length) {
    throw new Error('Article not found');
  }
  
  await saveArticles(filteredArticles);
  return { success: true };
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
