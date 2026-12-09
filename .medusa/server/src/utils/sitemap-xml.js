"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sitemapBaseUrl = sitemapBaseUrl;
exports.renderUrlset = renderUrlset;
exports.renderSitemapIndex = renderSitemapIndex;
exports.sitemapFileNames = sitemapFileNames;
exports.sitemapPrefix = sitemapPrefix;
/** Базовый домен витрины: нужен для абсолютных <loc> в XML. */
function sitemapBaseUrl() {
    return (process.env.SEO_SITE_URL ??
        process.env.STORE_URL ??
        "http://localhost:5173").replace(/\/$/, "");
}
function escapeXml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}
function absolute(path) {
    if (/^https?:\/\//i.test(path))
        return path;
    return `${sitemapBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
function renderUrlset(entries) {
    const body = entries
        .map((entry) => {
        const parts = [`    <loc>${escapeXml(absolute(entry.path))}</loc>`];
        if (entry.last_modified) {
            parts.push(`    <lastmod>${entry.last_modified.slice(0, 10)}</lastmod>`);
        }
        parts.push(`    <changefreq>${entry.changefreq}</changefreq>`);
        parts.push(`    <priority>${entry.priority}</priority>`);
        return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}
function renderSitemapIndex(locations) {
    const body = locations
        .map((loc) => `  <sitemap>\n    <loc>${escapeXml(absolute(loc))}</loc>\n  </sitemap>`)
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</sitemapindex>`;
}
/** Имена файлов источника: без номера при одной части, с номерами — при нескольких. */
function sitemapFileNames(prefix, chunks) {
    if (chunks <= 0)
        return [];
    if (chunks === 1)
        return [`/sitemap-${prefix}.xml`];
    return Array.from({ length: chunks }, (_, index) => `/sitemap-${prefix}-${index + 1}.xml`);
}
/** Публичное имя файла для источника плагина. */
function sitemapPrefix(source) {
    return source === "search" ? "search-pages" : source;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2l0ZW1hcC14bWwuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvdXRpbHMvc2l0ZW1hcC14bWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFHQSx3Q0FNQztBQWdCRCxvQ0FpQkM7QUFFRCxnREFTQztBQUdELDRDQUlDO0FBR0Qsc0NBRUM7QUEvREQsK0RBQStEO0FBQy9ELFNBQWdCLGNBQWM7SUFDNUIsT0FBTyxDQUNMLE9BQU8sQ0FBQyxHQUFHLENBQUMsWUFBWTtRQUN4QixPQUFPLENBQUMsR0FBRyxDQUFDLFNBQVM7UUFDckIsdUJBQXVCLENBQ3hCLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQTtBQUN0QixDQUFDO0FBRUQsU0FBUyxTQUFTLENBQUMsS0FBYTtJQUM5QixPQUFPLEtBQUs7U0FDVCxPQUFPLENBQUMsSUFBSSxFQUFFLE9BQU8sQ0FBQztTQUN0QixPQUFPLENBQUMsSUFBSSxFQUFFLE1BQU0sQ0FBQztTQUNyQixPQUFPLENBQUMsSUFBSSxFQUFFLE1BQU0sQ0FBQztTQUNyQixPQUFPLENBQUMsSUFBSSxFQUFFLFFBQVEsQ0FBQztTQUN2QixPQUFPLENBQUMsSUFBSSxFQUFFLFFBQVEsQ0FBQyxDQUFBO0FBQzVCLENBQUM7QUFFRCxTQUFTLFFBQVEsQ0FBQyxJQUFZO0lBQzVCLElBQUksZUFBZSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7UUFBRSxPQUFPLElBQUksQ0FBQTtJQUMzQyxPQUFPLEdBQUcsY0FBYyxFQUFFLEdBQUcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksRUFBRSxFQUFFLENBQUE7QUFDekUsQ0FBQztBQUVELFNBQWdCLFlBQVksQ0FBQyxPQUF1QjtJQUNsRCxNQUFNLElBQUksR0FBRyxPQUFPO1NBQ2pCLEdBQUcsQ0FBQyxDQUFDLEtBQUssRUFBRSxFQUFFO1FBQ2IsTUFBTSxLQUFLLEdBQUcsQ0FBQyxZQUFZLFNBQVMsQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsQ0FBQyxDQUFBO1FBQ25FLElBQUksS0FBSyxDQUFDLGFBQWEsRUFBRSxDQUFDO1lBQ3hCLEtBQUssQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLEtBQUssQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsWUFBWSxDQUFDLENBQUE7UUFDMUUsQ0FBQztRQUNELEtBQUssQ0FBQyxJQUFJLENBQUMsbUJBQW1CLEtBQUssQ0FBQyxVQUFVLGVBQWUsQ0FBQyxDQUFBO1FBQzlELEtBQUssQ0FBQyxJQUFJLENBQUMsaUJBQWlCLEtBQUssQ0FBQyxRQUFRLGFBQWEsQ0FBQyxDQUFBO1FBQ3hELE9BQU8sWUFBWSxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUE7SUFDakQsQ0FBQyxDQUFDO1NBQ0QsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFBO0lBRWIsT0FBTzs7RUFFUCxJQUFJO1VBQ0ksQ0FBQTtBQUNWLENBQUM7QUFFRCxTQUFnQixrQkFBa0IsQ0FBQyxTQUFtQjtJQUNwRCxNQUFNLElBQUksR0FBRyxTQUFTO1NBQ25CLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBRSxFQUFFLENBQUMseUJBQXlCLFNBQVMsQ0FBQyxRQUFRLENBQUMsR0FBRyxDQUFDLENBQUMsc0JBQXNCLENBQUM7U0FDckYsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFBO0lBRWIsT0FBTzs7RUFFUCxJQUFJO2dCQUNVLENBQUE7QUFDaEIsQ0FBQztBQUVELHVGQUF1RjtBQUN2RixTQUFnQixnQkFBZ0IsQ0FBQyxNQUFjLEVBQUUsTUFBYztJQUM3RCxJQUFJLE1BQU0sSUFBSSxDQUFDO1FBQUUsT0FBTyxFQUFFLENBQUE7SUFDMUIsSUFBSSxNQUFNLEtBQUssQ0FBQztRQUFFLE9BQU8sQ0FBQyxZQUFZLE1BQU0sTUFBTSxDQUFDLENBQUE7SUFDbkQsT0FBTyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxFQUFFLENBQUMsQ0FBQyxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsWUFBWSxNQUFNLElBQUksS0FBSyxHQUFHLENBQUMsTUFBTSxDQUFDLENBQUE7QUFDNUYsQ0FBQztBQUVELGlEQUFpRDtBQUNqRCxTQUFnQixhQUFhLENBQUMsTUFBcUI7SUFDakQsT0FBTyxNQUFNLEtBQUssUUFBUSxDQUFDLENBQUMsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQTtBQUN0RCxDQUFDIn0=