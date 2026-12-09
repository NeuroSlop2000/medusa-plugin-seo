import type { SitemapEntry, SitemapSource } from "./sitemap"

/** Базовый домен витрины: нужен для абсолютных <loc> в XML. */
export function sitemapBaseUrl(): string {
  return (
    process.env.SEO_SITE_URL ??
    process.env.STORE_URL ??
    "http://localhost:5173"
  ).replace(/\/$/, "")
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function absolute(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${sitemapBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`
}

export function renderUrlset(entries: SitemapEntry[]): string {
  const body = entries
    .map((entry) => {
      const parts = [`    <loc>${escapeXml(absolute(entry.path))}</loc>`]
      if (entry.last_modified) {
        parts.push(`    <lastmod>${entry.last_modified.slice(0, 10)}</lastmod>`)
      }
      parts.push(`    <changefreq>${entry.changefreq}</changefreq>`)
      parts.push(`    <priority>${entry.priority}</priority>`)
      return `  <url>\n${parts.join("\n")}\n  </url>`
    })
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`
}

export function renderSitemapIndex(locations: string[]): string {
  const body = locations
    .map((loc) => `  <sitemap>\n    <loc>${escapeXml(absolute(loc))}</loc>\n  </sitemap>`)
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</sitemapindex>`
}

/** Имена файлов источника: без номера при одной части, с номерами — при нескольких. */
export function sitemapFileNames(prefix: string, chunks: number): string[] {
  if (chunks <= 0) return []
  if (chunks === 1) return [`/sitemap-${prefix}.xml`]
  return Array.from({ length: chunks }, (_, index) => `/sitemap-${prefix}-${index + 1}.xml`)
}

/** Публичное имя файла для источника плагина. */
export function sitemapPrefix(source: SitemapSource): string {
  return source === "search" ? "search-pages" : source
}
