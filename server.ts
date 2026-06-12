import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import apiRouter from './server/api';
import cookieParser from 'cookie-parser';
import fs from 'fs';
import db from './server/db'; // Make sure we can access DB to get post data

const PORT = 3000;

async function startServer() {
  const app = express();
  
  app.use(express.json({ limit: '10mb' }));
  app.use(cookieParser());

  // API router
  app.use('/api', apiRouter);

  app.get('/sitemap.xml', (req, res) => {
    const posts = db.prepare('SELECT slug, publishedAt FROM posts WHERE status = ?').all('PUBLISHED') as any[];
    const urls = posts.map(post => `
      <url>
        <loc>https://twojadomena.pl/blog/${post.slug}</loc>
        <lastmod>${new Date(post.publishedAt || Date.now()).toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
      </url>
    `).join('');
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url><loc>https://twojadomena.pl/</loc><priority>1.0</priority></url>
      <url><loc>https://twojadomena.pl/blog</loc><priority>0.9</priority></url>
      ${urls}
    </urlset>`;
    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Basic static serving for production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false })); // Disable default index.html serving to handle custom SEO

    app.get('*all', (req, res) => {
      let html = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
      
      // Inject SEO based on route
      if (req.path.startsWith('/blog/')) {
        const slug = req.path.split('/').pop();
        const post = db.prepare('SELECT * FROM posts WHERE slug = ?').get(slug) as any;
        
        if (post) {
          const title = post.metaTitle || post.title;
          const description = post.metaDescription || '';
          const schema = {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": title,
            "description": description,
            "datePublished": post.publishedAt,
            "locationCreated": post.geoCity ? {
              "@type": "Place",
              "name": post.geoCity,
              "address": {
                 "@type": "PostalAddress",
                 "addressLocality": post.geoCity,
                 "addressRegion": post.geoRegion
              }
            } : undefined
          };

          const ogTags = `
            <title>${title}</title>
            <meta name="description" content="${description}">
            <meta property="og:title" content="${title}">
            <meta property="og:description" content="${description}">
            <script type="application/ld+json">${JSON.stringify(schema)}</script>
          `;
          html = html.replace('<title>Krainy Wyobraźni – Animacje dla dzieci | Warszawa i okolice</title>', ogTags);
        }
      }

      res.send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
