"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@medusajs/framework/utils");
const landing_page_1 = __importDefault(require("./models/landing-page"));
const slug_alias_1 = __importDefault(require("./models/slug-alias"));
class SeoLandingModuleService extends (0, utils_1.MedusaService)({
    LandingPage: landing_page_1.default,
    SlugAlias: slug_alias_1.default,
}) {
    /** Поиск страницы по slug (таблица slugs — источник истины для роутинга). */
    async findLandingBySlug(slug) {
        const [landing] = await this.listLandingPages({ slug }, { take: 1 });
        return landing ?? null;
    }
    async findAliasBySlug(slug) {
        const [alias] = await this.listSlugAliases({ slug }, { take: 1 });
        return alias ?? null;
    }
    /**
     * Создаёт или обновляет автогенерённую страницу.
     * Ручные правки (auto_generated=false) не перетираются.
     */
    async upsertGeneratedLanding(input) {
        const existing = await this.findLandingBySlug(input.slug);
        if (existing) {
            if (!existing.auto_generated) {
                return { landing: existing, created: false };
            }
            const status = existing.status === "archived"
                ? existing.status
                : existing.status === "draft"
                    ? "draft"
                    : input.product_count > 0
                        ? "published"
                        : "empty";
            const landing = await this.updateLandingPages({
                id: existing.id,
                title: input.title,
                filters: input.filters,
                source_id: input.source_id ?? null,
                source_handle: input.source_handle ?? null,
                product_count: input.product_count,
                status,
                checked_at: new Date(),
            });
            return { landing, created: false };
        }
        const landing = await this.createLandingPages({
            slug: input.slug,
            title: input.title,
            template: input.template,
            source_type: input.source_type,
            source_id: input.source_id ?? null,
            source_handle: input.source_handle ?? null,
            filters: input.filters,
            seo: input.seo ?? {},
            product_count: input.product_count,
            status: input.product_count > 0 ? "published" : "empty",
            auto_generated: true,
            checked_at: new Date(),
        });
        return { landing, created: true };
    }
}
exports.default = SeoLandingModuleService;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3Nlby1sYW5kaW5nL3NlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSxxREFBeUQ7QUFDekQseUVBQStDO0FBQy9DLHFFQUEyQztBQUkzQyxNQUFNLHVCQUF3QixTQUFRLElBQUEscUJBQWEsRUFBQztJQUNsRCxXQUFXLEVBQVgsc0JBQVc7SUFDWCxTQUFTLEVBQVQsb0JBQVM7Q0FDVixDQUFDO0lBQ0EsNkVBQTZFO0lBQzdFLEtBQUssQ0FBQyxpQkFBaUIsQ0FBQyxJQUFZO1FBQ2xDLE1BQU0sQ0FBQyxPQUFPLENBQUMsR0FBRyxNQUFNLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUE7UUFDcEUsT0FBTyxPQUFPLElBQUksSUFBSSxDQUFBO0lBQ3hCLENBQUM7SUFFRCxLQUFLLENBQUMsZUFBZSxDQUFDLElBQVk7UUFDaEMsTUFBTSxDQUFDLEtBQUssQ0FBQyxHQUFHLE1BQU0sSUFBSSxDQUFDLGVBQWUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUE7UUFDakUsT0FBTyxLQUFLLElBQUksSUFBSSxDQUFBO0lBQ3RCLENBQUM7SUFFRDs7O09BR0c7SUFDSCxLQUFLLENBQUMsc0JBQXNCLENBQUMsS0FVNUI7UUFDQyxNQUFNLFFBQVEsR0FBRyxNQUFNLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLENBQUE7UUFFekQsSUFBSSxRQUFRLEVBQUUsQ0FBQztZQUNiLElBQUksQ0FBQyxRQUFRLENBQUMsY0FBYyxFQUFFLENBQUM7Z0JBQzdCLE9BQU8sRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsQ0FBQTtZQUM5QyxDQUFDO1lBRUQsTUFBTSxNQUFNLEdBQ1YsUUFBUSxDQUFDLE1BQU0sS0FBSyxVQUFVO2dCQUM1QixDQUFDLENBQUMsUUFBUSxDQUFDLE1BQU07Z0JBQ2pCLENBQUMsQ0FBQyxRQUFRLENBQUMsTUFBTSxLQUFLLE9BQU87b0JBQzNCLENBQUMsQ0FBQyxPQUFPO29CQUNULENBQUMsQ0FBQyxLQUFLLENBQUMsYUFBYSxHQUFHLENBQUM7d0JBQ3ZCLENBQUMsQ0FBQyxXQUFXO3dCQUNiLENBQUMsQ0FBQyxPQUFPLENBQUE7WUFFakIsTUFBTSxPQUFPLEdBQUcsTUFBTSxJQUFJLENBQUMsa0JBQWtCLENBQUM7Z0JBQzVDLEVBQUUsRUFBRSxRQUFRLENBQUMsRUFBRTtnQkFDZixLQUFLLEVBQUUsS0FBSyxDQUFDLEtBQUs7Z0JBQ2xCLE9BQU8sRUFBRSxLQUFLLENBQUMsT0FBTztnQkFDdEIsU0FBUyxFQUFFLEtBQUssQ0FBQyxTQUFTLElBQUksSUFBSTtnQkFDbEMsYUFBYSxFQUFFLEtBQUssQ0FBQyxhQUFhLElBQUksSUFBSTtnQkFDMUMsYUFBYSxFQUFFLEtBQUssQ0FBQyxhQUFhO2dCQUNsQyxNQUFNO2dCQUNOLFVBQVUsRUFBRSxJQUFJLElBQUksRUFBRTthQUN2QixDQUFDLENBQUE7WUFFRixPQUFPLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsQ0FBQTtRQUNwQyxDQUFDO1FBRUQsTUFBTSxPQUFPLEdBQUcsTUFBTSxJQUFJLENBQUMsa0JBQWtCLENBQUM7WUFDNUMsSUFBSSxFQUFFLEtBQUssQ0FBQyxJQUFJO1lBQ2hCLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztZQUNsQixRQUFRLEVBQUUsS0FBSyxDQUFDLFFBQVE7WUFDeEIsV0FBVyxFQUFFLEtBQUssQ0FBQyxXQUFXO1lBQzlCLFNBQVMsRUFBRSxLQUFLLENBQUMsU0FBUyxJQUFJLElBQUk7WUFDbEMsYUFBYSxFQUFFLEtBQUssQ0FBQyxhQUFhLElBQUksSUFBSTtZQUMxQyxPQUFPLEVBQUUsS0FBSyxDQUFDLE9BQU87WUFDdEIsR0FBRyxFQUFFLEtBQUssQ0FBQyxHQUFHLElBQUksRUFBRTtZQUNwQixhQUFhLEVBQUUsS0FBSyxDQUFDLGFBQWE7WUFDbEMsTUFBTSxFQUFFLEtBQUssQ0FBQyxhQUFhLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDLE9BQU87WUFDdkQsY0FBYyxFQUFFLElBQUk7WUFDcEIsVUFBVSxFQUFFLElBQUksSUFBSSxFQUFFO1NBQ2hCLENBQUMsQ0FBQTtRQUVULE9BQU8sRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxDQUFBO0lBQ25DLENBQUM7Q0FDRjtBQUVELGtCQUFlLHVCQUF1QixDQUFBIn0=