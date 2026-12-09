"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.default = productCatalogChangedHandler;
const generate_landings_1 = require("../utils/generate-landings");
/**
 * Каталог изменился — пересчитываем наполненность посадочных страниц.
 * Так «фильтр пустышек» работает и без ночного джоба.
 */
async function productCatalogChangedHandler({ event, container, }) {
    try {
        await (0, generate_landings_1.refreshAllStats)(container);
    }
    catch (error) {
        console.error(`[seo-landing] не удалось обновить статистику после ${event?.name}:`, error);
    }
}
exports.config = {
    event: ["product.created", "product.updated", "product.deleted"],
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZHVjdC1jYXRhbG9nLWNoYW5nZWQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvc3Vic2NyaWJlcnMvcHJvZHVjdC1jYXRhbG9nLWNoYW5nZWQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBT0EsK0NBWUM7QUFsQkQsa0VBQTREO0FBRTVEOzs7R0FHRztBQUNZLEtBQUssVUFBVSw0QkFBNEIsQ0FBQyxFQUN6RCxLQUFLLEVBQ0wsU0FBUyxHQUNzQjtJQUMvQixJQUFJLENBQUM7UUFDSCxNQUFNLElBQUEsbUNBQWUsRUFBQyxTQUFTLENBQUMsQ0FBQTtJQUNsQyxDQUFDO0lBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQztRQUNmLE9BQU8sQ0FBQyxLQUFLLENBQ1gsc0RBQXNELEtBQUssRUFBRSxJQUFJLEdBQUcsRUFDcEUsS0FBSyxDQUNOLENBQUE7SUFDSCxDQUFDO0FBQ0gsQ0FBQztBQUVZLFFBQUEsTUFBTSxHQUFxQjtJQUN0QyxLQUFLLEVBQUUsQ0FBQyxpQkFBaUIsRUFBRSxpQkFBaUIsRUFBRSxpQkFBaUIsQ0FBQztDQUNqRSxDQUFBIn0=