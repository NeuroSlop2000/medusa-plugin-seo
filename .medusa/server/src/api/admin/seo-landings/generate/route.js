"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POST = POST;
const generate_landings_1 = require("../../../../utils/generate-landings");
/**
 * POST /admin/seo-landings/generate
 * Генерирует посадочные страницы из категорий, коллекций и тегов.
 * Body: { include?: ("category"|"collection"|"tag")[], statsOnly?: boolean }
 */
async function POST(req, res) {
    const body = (req.body ?? {});
    if (body.statsOnly) {
        const stats = await (0, generate_landings_1.refreshAllStats)(req.scope);
        res.json(stats);
        return;
    }
    const include = Array.isArray(body.include) && body.include.length
        ? body.include
        : undefined;
    const result = await (0, generate_landings_1.generateLandings)(req.scope, { include });
    res.json(result);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL3Nlby1sYW5kaW5ncy9nZW5lcmF0ZS9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQVFBLG9CQWVDO0FBdEJELDJFQUF1RjtBQUV2Rjs7OztHQUlHO0FBQ0ksS0FBSyxVQUFVLElBQUksQ0FBQyxHQUFrQixFQUFFLEdBQW1CO0lBQ2hFLE1BQU0sSUFBSSxHQUFHLENBQUMsR0FBRyxDQUFDLElBQUksSUFBSSxFQUFFLENBQVEsQ0FBQTtJQUVwQyxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztRQUNuQixNQUFNLEtBQUssR0FBRyxNQUFNLElBQUEsbUNBQWUsRUFBQyxHQUFHLENBQUMsS0FBSyxDQUFDLENBQUE7UUFDOUMsR0FBRyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQTtRQUNmLE9BQU07SUFDUixDQUFDO0lBRUQsTUFBTSxPQUFPLEdBQUcsS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLElBQUksSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNO1FBQ2hFLENBQUMsQ0FBQyxJQUFJLENBQUMsT0FBTztRQUNkLENBQUMsQ0FBQyxTQUFTLENBQUE7SUFFYixNQUFNLE1BQU0sR0FBRyxNQUFNLElBQUEsb0NBQWdCLEVBQUMsR0FBRyxDQUFDLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxDQUFDLENBQUE7SUFDN0QsR0FBRyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQTtBQUNsQixDQUFDIn0=