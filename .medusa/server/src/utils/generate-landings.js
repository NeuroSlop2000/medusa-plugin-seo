"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countProducts = countProducts;
exports.generateLandings = generateLandings;
exports.countWordMatchedProducts = countWordMatchedProducts;
exports.trackSearchQuery = trackSearchQuery;
exports.refreshAllStats = refreshAllStats;
const utils_1 = require("@medusajs/framework/utils");
const seo_landing_1 = require("../modules/seo-landing");
const slugify_1 = require("./slugify");
/** Фильтр посадочной страницы (Store API) -> фильтр Product Module. */
function toModuleFilters(filters) {
    const moduleFilters = { status: "published" };
    for (const [key, value] of Object.entries(filters)) {
        if (value === undefined || value === null)
            continue;
        const values = Array.isArray(value) ? value : [value];
        if (key === "category_id") {
            moduleFilters.categories = { id: values };
        }
        else if (key === "tag_id") {
            moduleFilters.tags = { id: values };
        }
        else if (key === "collection_id") {
            moduleFilters.collection_id = values;
        }
        else if (key === "q") {
            moduleFilters.q = values[0];
        }
    }
    return moduleFilters;
}
/** Считает опубликованные товары, попадающие в фильтр посадочной страницы. */
async function countProducts(container, filters) {
    const productService = container.resolve(utils_1.Modules.PRODUCT);
    const [, count] = await productService.listAndCountProducts(toModuleFilters(filters), { select: ["id"], take: 1 });
    return count;
}
function seoFor(title, listLabel, template) {
    const metaTitle = `${title} — купить в интернет-магазине`;
    const description = `${title}: подборка товаров в наличии. Доставка по России, удобная оплата.`;
    return {
        title: metaTitle,
        description,
        h1: `${listLabel}: ${title}`,
        intro: `Актуальная подборка «${title}» — только товары в наличии. Цены и характеристики обновляются автоматически.`,
        noindex: false,
    };
}
/**
 * Автоматическая генерация посадочных страниц из каталога:
 * категория / коллекция / тег -> slug -> шаблон + фильтр.
 * Пустые списки получают статус "empty" и не попадают в sitemap.
 */
async function generateLandings(container, options = {}) {
    const include = options.include ?? ["category", "collection", "tag"];
    const productService = container.resolve(utils_1.Modules.PRODUCT);
    const seoService = container.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const seeds = [];
    if (include.includes("category")) {
        const [categories] = await productService.listAndCountProductCategories({}, { take: 1000 });
        for (const category of categories) {
            const slug = (0, slugify_1.slugify)(category.handle || category.name);
            seeds.push({
                slug,
                title: category.name,
                template: "category",
                source_type: "category",
                source_id: category.id,
                source_handle: category.handle ?? null,
                filters: { category_id: [category.id] },
                seo: seoFor(category.name, "Категория", "category"),
            });
        }
    }
    if (include.includes("collection")) {
        const [collections] = await productService.listAndCountProductCollections({}, { take: 1000 });
        for (const collection of collections) {
            const slug = (0, slugify_1.slugify)(collection.handle || collection.title);
            seeds.push({
                slug,
                title: collection.title,
                template: "collection",
                source_type: "collection",
                source_id: collection.id,
                source_handle: collection.handle ?? null,
                filters: { collection_id: [collection.id] },
                seo: seoFor(collection.title, "Коллекция", "collection"),
            });
        }
    }
    if (include.includes("tag")) {
        const [tags] = await productService.listAndCountProductTags({}, { take: 1000 });
        for (const tag of tags) {
            const slug = (0, slugify_1.slugify)(tag.value);
            seeds.push({
                slug,
                title: tag.value,
                template: "tag",
                source_type: "tag",
                source_id: tag.id,
                source_handle: tag.value,
                filters: { tag_id: [tag.id] },
                seo: seoFor(tag.value, "Подборка", "tag"),
            });
        }
    }
    let created = 0;
    let updated = 0;
    let skipped = 0;
    for (const seed of seeds) {
        if (!seed.slug) {
            skipped++;
            continue;
        }
        const count = await countProducts(container, seed.filters);
        const { created: wasCreated } = await seoService.upsertGeneratedLanding({
            ...seed,
            product_count: count,
        });
        if (wasCreated) {
            created++;
        }
        else {
            updated++;
        }
    }
    return { created, updated, skipped, total: seeds.length };
}
/** Экранирование регулярного выражения. */
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
/**
 * Считает товары, где запрос встречается как отдельное слово в названии
 * или описании. Это отсекает незавершённый ввод («med», «medu») и опечатки
 * вроде кириллической «медузы», которые Meilisearch находит по толерантности.
 */
async function countWordMatchedProducts(container, rawQuery) {
    const query = String(rawQuery ?? "").replace(/\s+/g, " ").trim();
    if (!query)
        return 0;
    const productService = container.resolve(utils_1.Modules.PRODUCT);
    const products = await productService.listProducts({ q: query, status: "published" }, { take: 200, select: ["id", "title", "description"] });
    const body = escapeRegex(query).replace(/\s+/g, "\\s+");
    const pattern = new RegExp(`(^|[^a-zа-яё0-9])${body}([^a-zа-яё0-9]|$)`, "i");
    return products.filter((product) => pattern.test(product.title ?? "") || pattern.test(product.description ?? "")).length;
}
/**
 * Поисковый запрос с достаточным числом товаров превращается в посадочную
 * страницу: появляется в таблице slugs, отдаётся витриной и попадает в sitemap.
 */
async function trackSearchQuery(container, rawQuery, options = {}) {
    const query = String(rawQuery ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80);
    const minQueryLength = Number(process.env.SEO_SEARCH_MIN_QUERY_LENGTH ?? 3);
    if (!query || query.length < minQueryLength) {
        return { created: false, slug: null, product_count: 0 };
    }
    const minProducts = options.minProducts ?? Number(process.env.SEO_SEARCH_MIN_PRODUCTS ?? 3);
    const product_count = await countWordMatchedProducts(container, query);
    if (product_count < minProducts) {
        return { created: false, slug: null, product_count };
    }
    const seoService = container.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const slug = `search-${(0, slugify_1.slugify)(query) || "query"}`;
    const { landing, created } = await seoService.upsertGeneratedLanding({
        slug,
        title: `Поиск: ${query}`,
        template: "search",
        source_type: "search",
        source_id: null,
        source_handle: query,
        filters: { q: query },
        seo: {
            title: `Найдено ${product_count} товаров по запросу «${query}»`,
            h1: `Найдено ${product_count} товаров по запросу «${query}»`,
            description: `Товары по запросу «${query}» в каталоге магазина.`,
        },
        product_count,
    });
    return { created, slug: landing?.slug ?? slug, product_count };
}
/** Пересчитывает product_count и статус empty у всех страниц. */
async function refreshAllStats(container) {
    const seoService = container.resolve(seo_landing_1.SEO_LANDING_MODULE);
    const landings = await seoService.listLandingPages({}, { take: 1000 });
    let checked = 0;
    let markedEmpty = 0;
    let removed = 0;
    for (const landing of landings) {
        if (landing.status === "archived") {
            continue;
        }
        let count;
        if (landing.template === "search") {
            // Поисковые страницы перепроверяем по слову: незавершённый ввод и опечатки
            // не должны висеть в индексе. Мусорные автогенерённые страницы удаляем.
            const query = landing.source_handle ?? landing.filters?.q ?? "";
            count = await countWordMatchedProducts(container, query);
            if (count === 0 && landing.auto_generated) {
                await seoService.deleteLandingPages(landing.id);
                removed++;
                continue;
            }
        }
        else {
            count = await countProducts(container, landing.filters ?? {});
        }
        const status = landing.status === "draft"
            ? "draft"
            : count > 0
                ? "published"
                : "empty";
        if (count === 0 && status === "empty" && landing.status !== "empty") {
            markedEmpty++;
        }
        if (count !== landing.product_count || status !== landing.status) {
            await seoService.updateLandingPages({
                id: landing.id,
                product_count: count,
                status,
                checked_at: new Date(),
            });
        }
        checked++;
    }
    return { checked, markedEmpty, removed };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2VuZXJhdGUtbGFuZGluZ3MuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvdXRpbHMvZ2VuZXJhdGUtbGFuZGluZ3MudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFrREEsc0NBVUM7QUFvQkQsNENBMEZDO0FBWUQsNERBb0JDO0FBTUQsNENBMkNDO0FBR0QsMENBd0RDO0FBdFRELHFEQUFtRDtBQUVuRCx3REFBMkQ7QUFFM0QsdUNBQW1DO0FBc0JuQyx1RUFBdUU7QUFDdkUsU0FBUyxlQUFlLENBQUMsT0FBZ0M7SUFDdkQsTUFBTSxhQUFhLEdBQTRCLEVBQUUsTUFBTSxFQUFFLFdBQVcsRUFBRSxDQUFBO0lBRXRFLEtBQUssTUFBTSxDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUMsSUFBSSxNQUFNLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7UUFDbkQsSUFBSSxLQUFLLEtBQUssU0FBUyxJQUFJLEtBQUssS0FBSyxJQUFJO1lBQUUsU0FBUztRQUVwRCxNQUFNLE1BQU0sR0FBRyxLQUFLLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUE7UUFFckQsSUFBSSxHQUFHLEtBQUssYUFBYSxFQUFFLENBQUM7WUFDMUIsYUFBYSxDQUFDLFVBQVUsR0FBRyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsQ0FBQTtRQUMzQyxDQUFDO2FBQU0sSUFBSSxHQUFHLEtBQUssUUFBUSxFQUFFLENBQUM7WUFDNUIsYUFBYSxDQUFDLElBQUksR0FBRyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsQ0FBQTtRQUNyQyxDQUFDO2FBQU0sSUFBSSxHQUFHLEtBQUssZUFBZSxFQUFFLENBQUM7WUFDbkMsYUFBYSxDQUFDLGFBQWEsR0FBRyxNQUFNLENBQUE7UUFDdEMsQ0FBQzthQUFNLElBQUksR0FBRyxLQUFLLEdBQUcsRUFBRSxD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