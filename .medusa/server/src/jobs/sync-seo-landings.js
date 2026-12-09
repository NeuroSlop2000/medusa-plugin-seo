"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.default = syncSeoLandingsJob;
const generate_landings_1 = require("../utils/generate-landings");
/** Страховка: раз в 30 минут пересчитываем наполненность всех страниц. */
async function syncSeoLandingsJob(container) {
    const result = await (0, generate_landings_1.refreshAllStats)(container);
    console.log(`[seo-landing] проверено ${result.checked} страниц, помечено пустыми: ${result.markedEmpty}`);
}
exports.config = {
    name: "sync-seo-landings",
    schedule: "*/30 * * * *",
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3luYy1zZW8tbGFuZGluZ3MuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvam9icy9zeW5jLXNlby1sYW5kaW5ncy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFJQSxxQ0FLQztBQVJELGtFQUE0RDtBQUU1RCwwRUFBMEU7QUFDM0QsS0FBSyxVQUFVLGtCQUFrQixDQUFDLFNBQTBCO0lBQ3pFLE1BQU0sTUFBTSxHQUFHLE1BQU0sSUFBQSxtQ0FBZSxFQUFDLFNBQVMsQ0FBQyxDQUFBO0lBQy9DLE9BQU8sQ0FBQyxHQUFHLENBQ1QsMkJBQTJCLE1BQU0sQ0FBQyxPQUFPLCtCQUErQixNQUFNLENBQUMsV0FBVyxFQUFFLENBQzdGLENBQUE7QUFDSCxDQUFDO0FBRVksUUFBQSxNQUFNLEdBQUc7SUFDcEIsSUFBSSxFQUFFLG1CQUFtQjtJQUN6QixRQUFRLEVBQUUsY0FBYztDQUN6QixDQUFBIn0=