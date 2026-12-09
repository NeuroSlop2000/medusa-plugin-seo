"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LANDING_STATUSES = exports.LANDING_TEMPLATES = void 0;
const utils_1 = require("@medusajs/framework/utils");
exports.LANDING_TEMPLATES = [
    "category",
    "collection",
    "tag",
    "search",
    "manual",
];
exports.LANDING_STATUSES = [
    "draft",
    "published",
    "empty",
    "archived",
];
/**
 * Строка таблицы slugs: одна посадочная страница = один уникальный slug.
 * Для каждого slug хранится шаблон SSR, фильтр товаров и SEO-мета.
 */
const LandingPage = utils_1.model.define("seo_landing_page", {
    id: utils_1.model.id().primaryKey(),
    slug: utils_1.model.text().unique(),
    title: utils_1.model.text(),
    description: utils_1.model.text().nullable(),
    /** Ключ шаблона, по которому фронтенд выбирает вёрстку (landing-template). */
    template: utils_1.model
        .enum(["category", "collection", "tag", "search", "manual"])
        .default("manual"),
    /** Сущность каталога, из которой сгенерирована страница. */
    source_type: utils_1.model
        .enum(["category", "collection", "tag", "search", "manual"])
        .default("manual"),
    source_id: utils_1.model.text().nullable(),
    source_handle: utils_1.model.text().nullable(),
    /** Фильтр товаров, совместимый с Store API /store/products. */
    filters: utils_1.model.json().default({}),
    /** SEO-мета: title, description, og_image, h1, intro, faq[]. */
    seo: utils_1.model.json().default({}),
    /** Ключ темы из Strapi (theme presets в CMS). */
    theme: utils_1.model.text().nullable(),
    /** Сколько опубликованных товаров попадает в фильтр. 0 = пустышка. */
    product_count: utils_1.model.number().default(0),
    status: utils_1.model
        .enum(["draft", "published", "empty", "archived"])
        .default("draft"),
    noindex: utils_1.model.boolean().default(false),
    priority: utils_1.model.float().default(0.6),
    /** Создана автоматически (можно перезаписывать при синхронизации). */
    auto_generated: utils_1.model.boolean().default(true),
    checked_at: utils_1.model.dateTime().nullable(),
}).indexes([
    {
        on: ["status", "template"],
        name: "IDX_seo_landing_status_template",
    },
    {
        on: ["source_type", "source_id"],
        name: "IDX_seo_landing_source",
    },
]);
exports.default = LandingPage;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFuZGluZy1wYWdlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvc2VvLWxhbmRpbmcvbW9kZWxzL2xhbmRpbmctcGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSxxREFBaUQ7QUFFcEMsUUFBQSxpQkFBaUIsR0FBRztJQUMvQixVQUFVO0lBQ1YsWUFBWTtJQUNaLEtBQUs7SUFDTCxRQUFRO0lBQ1IsUUFBUTtDQUNBLENBQUE7QUFJRyxRQUFBLGdCQUFnQixHQUFHO0lBQzlCLE9BQU87SUFDUCxXQUFXO0lBQ1gsT0FBTztJQUNQLFVBQVU7Q0FDRixDQUFBO0FBSVY7OztHQUdHO0FBQ0gsTUFBTSxXQUFXLEdBQUcsYUFBSyxDQUFDLE1BQU0sQ0FBQyxrQkFBa0IsRUFBRTtJQUNuRCxFQUFFLEVBQUUsYUFBSyxDQUFDLEVBQUUsRUFBRSxDQUFDLFVBQVUsRUFBRTtJQUMzQixJQUFJLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLE1BQU0sRUFBRTtJQUMzQixLQUFLLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRTtJQUNuQixXQUFXLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNwQyw4RUFBOEU7SUFDOUUsUUFBUSxFQUFFLGFBQUs7U0FDWixJQUFJLENBQUMsQ0FBQyxVQUFVLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsUUFBUSxDQUFDLENBQUM7U0FDM0QsT0FBTyxDQUFDLFFBQVEsQ0FBQztJQUNwQiw0REFBNEQ7SUFDNUQsV0FBVyxFQUFFLGFBQUs7U0FDZixJQUFJLENBQUMsQ0FBQyxVQUFVLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsUUFBUSxDQUFDLENBQUM7U0FDM0QsT0FBTyxDQUFDLFFBQVEsQ0FBQztJQUNwQixTQUFTLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNsQyxhQUFhLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUN0QywrREFBK0Q7SUFDL0QsT0FBTyxFQUFFLGFBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDO0lBQ2pDLGdFQUFnRTtJQUNoRSxHQUFHLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7SUFDN0IsaURBQWlEO0lBQ2pELEtBQUssRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsUUFBUSxFQUFFO0lBQzlCLHNFQUFzRTtJQUN0RSxhQUFhLEVBQUUsYUFBSyxDQUFDLE1BQU0sRUFBRSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUM7SUFDeEMsTUFBTSxFQUFFLGFBQUs7U0FDVixJQUFJLENBQUMsQ0FBQyxPQUFPLEVBQUUsV0FBVyxFQUFFLE9BQU8sRUFBRSxVQUFVLENBQUMsQ0FBQztTQUNqRCxPQUFPLENBQUMsT0FBTyxDQUFDO0lBQ25CLE9BQU8sRUFBRSxhQUFLLENBQUMsT0FBTyxFQUFFLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQztJQUN2QyxRQUFRLEVBQUUsYUFBSyxDQUFDLEtBQUssRUFBRSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUM7SUFDcEMsc0VBQXNFO0lBQ3RFLGNBQWMsRUFBRSxhQUFLLENBQUMsT0FBTyxFQUFFLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQztJQUM3QyxVQUFVLEVBQUUsYUFBSyxDQUFDLFFBQVEsRUFBRSxDQUFDLFFBQVEsRUFBRTtDQUN4QyxDQUFDLENBQUMsT0FBTyxDQUFDO0lBQ1Q7UUFDRSxFQUFFLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBVSxDQUFDO1FBQzFCLElBQUksRUFBRSxpQ0FBaUM7S0FDeEM7SUFDRDtRQUNFLEVBQUUsRUFBRSxDQUFDLGFBQWEsRUFBRSxXQUFXLENBQUM7UUFDaEMsSUFBSSxFQUFFLHdCQUF3QjtLQUMvQjtDQUNGLENBQUMsQ0FBQTtBQUVGLGtCQUFlLFdBQVcsQ0FBQSJ9