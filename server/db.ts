import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'blog.db');
const db = new Database(dbPath);

// Initialization
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    email TEXT UNIQUE,
    role TEXT DEFAULT 'ADMIN', -- ADMIN / EDITOR
    status TEXT DEFAULT 'ACTIVE' -- ACTIVE / PENDING
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL,
    status TEXT DEFAULT 'DRAFT', -- 'DRAFT' or 'PUBLISHED'
    publishedAt DATETIME,
    author TEXT DEFAULT 'Wiktoria Dziewulska',
    
    -- SEO / Meta tags
    metaTitle TEXT,
    metaDescription TEXT,
    
    -- GEO
    geoCity TEXT,
    geoRegion TEXT,
    
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

try { db.exec("ALTER TABLE posts ADD COLUMN author TEXT DEFAULT 'Wiktoria Dziewulska'"); } catch(e) {}
try { db.exec("ALTER TABLE posts ADD COLUMN bannerImage TEXT"); } catch(e) {}

try { db.exec("ALTER TABLE users ADD COLUMN email TEXT UNIQUE"); } catch(e) {}
try { db.exec("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'ADMIN'"); } catch(e) {}
try { db.exec("ALTER TABLE users ADD COLUMN status TEXT DEFAULT 'ACTIVE'"); } catch(e) {}
try { db.exec("ALTER TABLE users ADD COLUMN permissions TEXT DEFAULT '[]'"); } catch(e) {}

export default db;
