import mysql, { type Pool, type PoolOptions } from "mysql2/promise";

// MySQL connection. Everything host-specific comes from environment variables, so the same code
// runs on Hostinger today and on a VPS later: only the .env values change.
//
//   DATABASE_URL=mysql://user:password@host:3306/dbname      (simplest: one variable)
//   or DB_HOST / DB_PORT / DB_USER / DB_PASSWORD / DB_NAME   (separate variables)

function options(): PoolOptions {
  const common: PoolOptions = {
    connectionLimit: 6,
    charset: "utf8mb4",
    timezone: "Z", // DATETIME columns hold UTC
    namedPlaceholders: false,
    supportBigNumbers: true,
  };
  const url = process.env.DATABASE_URL;
  if (url) return { ...common, uri: url };
  return {
    ...common,
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "blanket_blog",
  };
}

const g = globalThis as unknown as { __blanketPool?: Pool; __blanketSchema?: Promise<void> };

export function pool(): Pool {
  if (!g.__blanketPool) g.__blanketPool = mysql.createPool(options());
  return g.__blanketPool;
}

// Plain CREATE TABLE IF NOT EXISTS statements: portable across MySQL 5.7+, MySQL 8 and MariaDB 10.3+.
// To change the schema later, only ADD columns or tables, so older code keeps working after a rollback.
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS admins (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    session_version INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_admins_email (email)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS media (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    mime VARCHAR(60) NOT NULL,
    width INT UNSIGNED NOT NULL,
    height INT UNSIGNED NOT NULL,
    storage VARCHAR(10) NOT NULL DEFAULT 'db',
    data MEDIUMBLOB NOT NULL,
    thumb MEDIUMBLOB NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS posts (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(160) NOT NULL,
    category VARCHAR(60) NOT NULL,
    excerpt VARCHAR(500) NOT NULL,
    body MEDIUMTEXT NOT NULL,
    cover_id INT UNSIGNED NULL,
    cover_alt VARCHAR(255) NOT NULL DEFAULT '',
    status VARCHAR(10) NOT NULL DEFAULT 'draft',
    published_at DATETIME NULL,
    seo_title VARCHAR(200) NOT NULL DEFAULT '',
    seo_description VARCHAR(320) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_posts_slug (slug),
    KEY idx_posts_public (status, published_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS bookings (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    source VARCHAR(10) NOT NULL,
    status VARCHAR(12) NOT NULL DEFAULT 'new',
    stay VARCHAR(60) NOT NULL DEFAULT 'all',
    guest_name VARCHAR(120) NOT NULL DEFAULT '',
    email VARCHAR(190) NOT NULL DEFAULT '',
    phone VARCHAR(40) NOT NULL DEFAULT '',
    check_in DATE NULL,
    check_out DATE NULL,
    guests VARCHAR(40) NOT NULL DEFAULT '',
    notes TEXT NOT NULL,
    page VARCHAR(200) NOT NULL DEFAULT '',
    token CHAR(32) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_bookings_created (created_at),
    KEY idx_bookings_source (source, status)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS click_events (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    kind VARCHAR(12) NOT NULL,
    page VARCHAR(200) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_clicks_created (created_at, kind)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  // Categories added by staff in the post editor (the built-in ones live in code).
  `CREATE TABLE IF NOT EXISTS categories (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(40) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_categories_name (name)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  // Built-in categories that staff have deleted (they stay in code, so this just hides them).
  `CREATE TABLE IF NOT EXISTS hidden_categories (
    name VARCHAR(40) NOT NULL PRIMARY KEY
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
];

// Columns added after the first release. Each is added only if missing, so this is safe on every start
// and brings a database created by an older version up to date.
const ADDED_COLUMNS: { table: string; column: string; definition: string }[] = [
  { table: "admins", column: "session_version", definition: "INT NOT NULL DEFAULT 0" },
  { table: "media", column: "storage", definition: "VARCHAR(10) NOT NULL DEFAULT 'db'" },
];

async function addMissingColumns() {
  for (const { table, column, definition } of ADDED_COLUMNS) {
    const [rows] = await pool().query(`SHOW COLUMNS FROM \`${table}\` LIKE ?`, [column]);
    if (!(rows as unknown[]).length) await pool().query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
  }
}

// Creates any missing tables and columns the first time the database is used. Safe to run on every start.
export function ensureSchema(): Promise<void> {
  if (!g.__blanketSchema) {
    g.__blanketSchema = (async () => {
      for (const sql of SCHEMA) await pool().query(sql);
      await addMissingColumns();
    })().catch((err) => {
      g.__blanketSchema = undefined; // try again on the next request instead of caching the failure
      throw err;
    });
  }
  return g.__blanketSchema;
}

export async function query<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T[]> {
  await ensureSchema();
  const [rows] = await pool().query(sql, params);
  return rows as T[];
}

export async function execute(sql: string, params: unknown[] = []): Promise<{ insertId: number; affectedRows: number }> {
  await ensureSchema();
  const [res] = await pool().query(sql, params);
  const r = res as { insertId: number; affectedRows: number };
  return { insertId: r.insertId, affectedRows: r.affectedRows };
}
