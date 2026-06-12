import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import db from './db';
import slugify from 'slugify';
import sanitizeHtml from 'sanitize-html';
import { OAuth2Client } from 'google-auth-library';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-local-key';
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Upgrade old admin to MAIN_ADMIN
db.prepare("UPDATE users SET role = 'MAIN_ADMIN' WHERE role = 'ADMIN' AND id = 1").run();

// Init default admin user if count is 0
const adminCount = db.prepare('SELECT count(*) as count FROM users WHERE role = ?').get('MAIN_ADMIN') as { count: number };
if (adminCount.count === 0) {
  try {
    const hash = bcrypt.hashSync('admin123!', 10);
    db.prepare("INSERT INTO users (username, password_hash, role, status) VALUES (?, ?, 'MAIN_ADMIN', 'ACTIVE')").run('admin', hash);
    console.log('Default admin created: admin / admin123!');
  } catch (e) {
    console.error('Failed to create default admin', e);
  }
}

// Validation schemas
const LoginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1)
});

const PostSchema = z.object({
  title: z.string().min(1, 'Tytuł wpisu jest wymagany'),
  content: z.string().min(1, 'Treść jest wymagana'), // Markdown or HTML
  status: z.enum(['DRAFT', 'PUBLISHED']),
  metaTitle: z.string().max(60).optional().or(z.literal('')),
  metaDescription: z.string().max(160).optional().or(z.literal('')),
  geoCity: z.string().optional().or(z.literal('')),
  geoRegion: z.string().optional().or(z.literal('')),
  bannerImage: z.string().optional().nullable(),
  publishedAt: z.string().optional().nullable()
});

// Auth Middleware
function requireAuth(req: any, res: any, next: any) {
  const token = req.cookies.auth_token;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Routes - Auth
router.post('/login', (req, res) => {
  try {
    const { username, password } = LoginSchema.parse(req.body);
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username) as any;
    
    if (!user || !user.password_hash || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Błędny login lub hasło' });
    }

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    
    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: isHttps ? 'none' : 'lax', // 'none' is only allowed with secure: true, 'lax' is perfect for non-HTTPS or same-site
      maxAge: 8 * 60 * 60 * 1000
    });
    console.log('Login successful, token cookie set.');
    res.json({ message: 'Logged in' });
  } catch (e: any) {
    console.error('Login error:', e);
    res.status(400).json({ error: e.errors || 'Bad request' });
  }
});

router.post('/login/google', async (req, res) => {
  try {
    console.log('Google login attempt...');
    const { credential } = req.body;
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();
    if (!payload?.email) return res.status(400).json({ error: 'Nieprawidłowy token Google' });

    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(payload.email) as any;
    
    if (!user) {
      console.log('Google user not found in DB:', payload.email);
      const currentCount = db.prepare('SELECT count(*) as count FROM users WHERE role = ?').get('MAIN_ADMIN') as { count: number };
      if (currentCount.count === 0) {
        // If DB is empty, this user becomes first ADMIN
        db.prepare("INSERT INTO users (username, email, role, status) VALUES (?, ?, 'MAIN_ADMIN', 'ACTIVE')").run(payload.name || payload.email, payload.email);
        user = db.prepare('SELECT * FROM users WHERE email = ?').get(payload.email) as any;
      } else {
        return res.status(403).json({ error: 'Nie masz uprawnień. Główny administrator musi najpierw dodać Twój adres e-mail.' });
      }
    }

    if (user.status === 'PENDING') {
      console.log('Activating PENDING user:', user.email);
      db.prepare("UPDATE users SET status = 'ACTIVE', username = ? WHERE id = ?").run(payload.name || payload.email, user.id);
      user.role = 'GUEST';
    }

    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    
    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: isHttps ? 'none' : 'lax',
      maxAge: 8 * 60 * 60 * 1000
    });
    console.log('Google login successful, cookie set.');
    res.json({ message: 'Logged in with Google' });
  } catch (e) {
    res.status(400).json({ error: 'Autoryzacja Google się nie powiodła. Sprawdź konfigurację GOOGLE_CLIENT_ID.' });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('auth_token');
  res.json({ message: 'Logged out' });
});

router.get('/me', requireAuth, (req: any, res) => {
  const fullUser = db.prepare('SELECT id, username, email, role, status, permissions FROM users WHERE id = ?').get(req.user.id) as any;
  if(fullUser && fullUser.permissions) {
     try { fullUser.permissions = JSON.parse(fullUser.permissions); } catch(e) {}
  }
  res.json({ user: fullUser });
});

router.post('/me/password', requireAuth, (req: any, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) return res.status(400).json({ error: 'Hasło musi mieć min. 6 znaków.' });
    
    const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id) as any;
    if (user.password_hash) {
       if (!bcrypt.compareSync(oldPassword, user.password_hash)) {
         return res.status(400).json({ error: 'Nieprawidłowe dotychczasowe hasło.' });
       }
    }
    
    const hash = bcrypt.hashSync(newPassword, 10);
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, req.user.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Wystąpił błąd serwera.' });
  }
});

router.post('/me/email', requireAuth, (req: any, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes('@')) return res.status(400).json({ error: 'Podaj poprawny adres email.' });
    
    db.prepare('UPDATE users SET email = ? WHERE id = ?').run(email, req.user.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Wystąpił błąd serwera lub email jest już zajęty.' });
  }
});

// Users management (ADMIN only)
router.get('/users', requireAuth, (req: any, res) => {
  if (req.user.role !== 'MAIN_ADMIN' && req.user.role !== 'FULL_ADMIN') return res.status(403).json({ error: 'Brak uprawnień.' });
  const users = db.prepare('SELECT id, username, email, role, status, permissions FROM users').all();
  res.json(users);
});

router.post('/users/invite', requireAuth, (req: any, res) => {
  if (req.user.role !== 'MAIN_ADMIN') return res.status(403).json({ error: 'Brak uprawnień.' });
  const { email } = req.body;
  if (!email || !email.includes('@')) return res.status(400).json({ error: 'Podaj poprawny adres email.' });
  
  try {
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) return res.status(400).json({ error: 'Konto o tym adresie email już istnieje.' });

    db.prepare("INSERT INTO users (username, email, role, status, permissions) VALUES (?, ?, 'GUEST', 'PENDING', '[]')").run(email.split('@')[0], email);
    res.json({ success: true, message: 'Dodano współpracownika.' });
  } catch(e) {
    res.status(400).json({ error: 'Wystąpił błąd podczas dodawania.' });
  }
});

router.post('/users/:id/permissions', requireAuth, (req: any, res) => {
  if (req.user.role !== 'MAIN_ADMIN') return res.status(403).json({ error: 'Brak uprawnień.' });
  const { role, permissions } = req.body;
  if (!['FULL_ADMIN', 'PARTIAL_ADMIN', 'GUEST'].includes(role)) return res.status(400).json({ error: 'Nieprawidłowa rola.' });
  
  try {
    const user = db.prepare('SELECT id, role FROM users WHERE id = ?').get(req.params.id) as any;
    if (!user) return res.status(404).json({ error: 'Nie znaleziono konta.' });
    if (user.role === 'MAIN_ADMIN') return res.status(400).json({ error: 'Nie można zmienić uprawnień Głównego Administratora.' });
    
    db.prepare('UPDATE users SET role = ?, permissions = ? WHERE id = ?').run(role, JSON.stringify(permissions || []), req.params.id);
    res.json({ success: true });
  } catch(e) {
    res.status(500).json({ error: 'Błąd serwera.' });
  }
});

router.delete('/users/:id', requireAuth, (req: any, res) => {
  if (req.user.role !== 'MAIN_ADMIN') return res.status(403).json({ error: 'Brak uprawnień.' });
  if (Number(req.params.id) === req.user.id) return res.status(400).json({ error: 'Nie możesz usunąć swojego własnego konta.' });
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Routes - Posts
router.get('/posts', (req, res) => {
  const isAdmin = req.cookies.auth_token; 
  let posts;
  if (isAdmin) {
    posts = db.prepare('SELECT * FROM posts ORDER BY createdAt DESC').all();
  } else {
    posts = db.prepare('SELECT * FROM posts WHERE status = ? ORDER BY publishedAt DESC').all('PUBLISHED');
  }
  res.json(posts);
});

router.get('/posts/:slug', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE slug = ?').get(req.params.slug);
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
});

router.post('/posts', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const data = PostSchema.parse(req.body);
    
    // Auto-generate unique slug
    let baseSlug = slugify(data.title, { lower: true, strict: true }) || 'wpis';
    let generatedSlug = baseSlug;
    let counter = 1;
    while (db.prepare('SELECT id FROM posts WHERE slug = ?').get(generatedSlug)) {
       generatedSlug = `${baseSlug}-${counter}`;
       counter++;
    }
    
    // XSS Protection for rich text
    const cleanContent = sanitizeHtml(data.content);

    const stmt = db.prepare(`
      INSERT INTO posts (title, slug, content, status, publishedAt, metaTitle, metaDescription, geoCity, geoRegion, author, bannerImage)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      data.title,
      generatedSlug,
      cleanContent,
      data.status,
      data.publishedAt || (data.status === 'PUBLISHED' ? new Date().toISOString() : null),
      data.metaTitle,
      data.metaDescription,
      data.geoCity,
      data.geoRegion,
      'Wiktoria Dziewulska',
      data.bannerImage || null
    );

    res.json({ id: result.lastInsertRowid, slug: generatedSlug });
  } catch (e: any) {
    res.status(400).json({ error: e.errors || e.message });
  }
});

router.put('/posts/:id', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const data = PostSchema.parse(req.body);
    const cleanContent = sanitizeHtml(data.content);
    
    const currentPost = db.prepare('SELECT status, publishedAt FROM posts WHERE id = ?').get(req.params.id) as any;
    if (!currentPost) return res.status(404).json({ error: 'Post nie znaleziony.' });

    let publishedAt = data.publishedAt || currentPost.publishedAt;
    if (data.status === 'PUBLISHED' && currentPost.status === 'DRAFT' && !data.publishedAt) {
      publishedAt = new Date().toISOString(); // Użyj dzisiejszej daty jeśli z DRAFT na PUBLISH
    }

    const stmt = db.prepare(`
      UPDATE posts 
      SET title=?, content=?, status=?, publishedAt=?, metaTitle=?, metaDescription=?, geoCity=?, geoRegion=?, author=?, bannerImage=?, updatedAt=CURRENT_TIMESTAMP
      WHERE id=?
    `);

    stmt.run(data.title, cleanContent, data.status, publishedAt, data.metaTitle, data.metaDescription, data.geoCity, data.geoRegion, 'Wiktoria Dziewulska', data.bannerImage || null, req.params.id);
    res.json({ success: true });
  } catch (e: any) {
    res.status(400).json({ error: e.errors || 'Bad request' });
  }
});

router.delete('/posts/:id', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

router.get('/settings/hidden-pages', (req, res) => {
  try {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('hidden_pages') as { value: string } | undefined;
    if (row && row.value) {
      res.json(JSON.parse(row.value));
    } else {
      res.json([]);
    }
  } catch (error) {
    res.json([]);
  }
});

router.post('/settings/hidden-pages', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const { paths } = req.body;
    if (!Array.isArray(paths)) {
      return res.status(400).json({ error: 'Dane wejściowe muszą być tablicą ścieżek' });
    }
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run('hidden_pages', JSON.stringify(paths));
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Błąd serwera' });
  }
});

router.get('/settings/page-names', (req, res) => {
  try {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('page_names') as { value: string } | undefined;
    if (row && row.value) {
      res.json(JSON.parse(row.value));
    } else {
      res.json({});
    }
  } catch (error) {
    res.json({});
  }
});

router.post('/settings/page-names', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const { names } = req.body;
    if (typeof names !== 'object' || names === null) {
      return res.status(400).json({ error: 'Dane wejściowe muszą być obiektem sformatowanym jako słownik' });
    }
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run('page_names', JSON.stringify(names));
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Błąd serwera' });
  }
});

router.get('/settings/offer-config', (req, res) => {
  try {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('offer_config') as { value: string } | undefined;
    if (row && row.value) {
      res.json(JSON.parse(row.value));
    } else {
      res.json({ prices: null, attractions: null });
    }
  } catch (error) {
    res.json({ prices: null, attractions: null });
  }
});

router.post('/settings/offer-config', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const { prices, attractions } = req.body;
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .run('offer_config', JSON.stringify({ prices, attractions }));
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Błąd serwera' });
  }
});

router.get('/settings/home-config', (req, res) => {
  try {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('home_config') as { value: string } | undefined;
    if (row && row.value) {
      res.json(JSON.parse(row.value));
    } else {
      res.json({
        sliderImages: null,
        heroTitle: null,
        heroDescription: null,
        testimonials: null,
        oferteoLogoType: null,
        oferteoLogoUrl: null,
        oferteoLogoSvg: null
      });
    }
  } catch (error) {
    res.json({
      sliderImages: null,
      heroTitle: null,
      heroDescription: null,
      testimonials: null,
      oferteoLogoType: null,
      oferteoLogoUrl: null,
      oferteoLogoSvg: null
    });
  }
});

router.post('/settings/home-config', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const { sliderImages, heroTitle, heroDescription, testimonials, oferteoLogoType, oferteoLogoUrl, oferteoLogoSvg } = req.body;
    const config = { sliderImages, heroTitle, heroDescription, testimonials, oferteoLogoType, oferteoLogoUrl, oferteoLogoSvg };
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .run('home_config', JSON.stringify(config));
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Błąd serwera' });
  }
});

router.get('/settings/gallery-config', (req, res) => {
  try {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('gallery_config') as { value: string } | undefined;
    if (row && row.value) {
      res.json(JSON.parse(row.value));
    } else {
      res.json({ items: null });
    }
  } catch (error) {
    res.json({ items: null });
  }
});

router.post('/settings/gallery-config', requireAuth, (req: any, res) => {
  if (req.user.role === 'GUEST') return res.status(403).json({ error: 'Brak uprawnień. Skontaktuj się z administratorem.' });
  try {
    const { items } = req.body;
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .run('gallery_config', JSON.stringify({ items }));
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Błąd serwera' });
  }
});

router.get('/sitemap.xml', (req, res) => {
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
    <url>
      <loc>https://twojadomena.pl/</loc>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
    </url>
    <url>
      <loc>https://twojadomena.pl/blog</loc>
      <changefreq>daily</changefreq>
      <priority>0.9</priority>
    </url>
    ${urls}
  </urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(sitemap);
});

export default router;
