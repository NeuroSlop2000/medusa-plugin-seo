"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@medusajs/framework/utils");
/**
 * Дополнительные slug'и: канонический alias для страницы или 301-редирект
 * со старого адреса. Таблица нужна, чтобы при смене slug'а не терять трафик.
 */
const SlugAlias = utils_1.model.define("seo_slug_alias", {
    id: utils_1.model.id().primaryKey(),
    slug: utils_1.model.text().unique(),
    /** ID посадочной страницы, если alias указывает на неё. */
    landing_id: utils_1.model.text().nullable(),
    /** Внутренний путь для редиректа, если alias не привязан к странице. */
    target_path: utils_1.model.text().nullable(),
    status_code: utils_1.model.number().default(301),
    is_canonical: utils_1.model.boolean().default(false),
}).indexes([
    {
        on: ["landing_id"],
        name: "IDX_seo_slug_alias_landing",
    },
]);
exports.default = SlugAlias;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2x1Zy1hbGlhcy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3Nlby1sYW5kaW5nL21vZGVscy9zbHVnLWFsaWFzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEscURBQWlEO0FBRWpEOzs7R0FHRztBQUNILE1BQU0sU0FBUyxHQUFHLGFBQUssQ0FBQyxNQUFNLENBQUMsZ0JBQWdCLEVBQUU7SUFDL0MsRUFBRSxFQUFFLGFBQUssQ0FBQyxFQUFFLEVBQUUsQ0FBQyxVQUFVLEVBQUU7SUFDM0IsSUFBSSxFQUFFLGFBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQyxNQUFNLEVBQUU7SUFDM0IsMkRBQTJEO0lBQzNELFVBQVUsRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsUUFBUSxFQUFFO0lBQ25DLHdFQUF3RTtJQUN4RSxXQUFXLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNwQyxXQUFXLEVBQUUsYUFBSyxDQUFDLE1BQU0sRUFBRSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUM7SUFDeEMsWUFBWSxFQUFFLGFBQUssQ0FBQyxPQUFPLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSyxDQUFDO0NBQzdDLENBQUMsQ0FBQyxPQUFPLENBQUM7SUFDVDtRQUNFLEVBQUUsRUFBRSxDQUFDLFlBQVksQ0FBQztRQUNsQixJQUFJLEVBQUUsNEJBQTRCO0tBQ25DO0NBQ0YsQ0FBQyxDQUFBO0FBRUYsa0JBQWUsU0FBUyxDQUFBIn0=