"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20251209100000 = void 0;
const migrations_1 = require("@medusajs/framework/mikro-orm/migrations");
/** Добавляет шаблон "search" (посадочные страницы по поисковым запросам). */
class Migration20251209100000 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "seo_landing_page" drop constraint if exists "seo_landing_page_template_check";`);
        this.addSql(`alter table "seo_landing_page" add constraint "seo_landing_page_template_check" check ("template" in ('category', 'collection', 'tag', 'search', 'manual'));`);
        this.addSql(`alter table "seo_landing_page" drop constraint if exists "seo_landing_page_source_type_check";`);
        this.addSql(`alter table "seo_landing_page" add constraint "seo_landing_page_source_type_check" check ("source_type" in ('category', 'collection', 'tag', 'search', 'manual'));`);
    }
    async down() {
        this.addSql(`delete from "seo_landing_page" where "template" = 'search' or "source_type" = 'search';`);
        this.addSql(`alter table "seo_landing_page" drop constraint if exists "seo_landing_page_template_check";`);
        this.addSql(`alter table "seo_landing_page" add constraint "seo_landing_page_template_check" check ("template" in ('category', 'collection', 'tag', 'manual'));`);
        this.addSql(`alter table "seo_landing_page" drop constraint if exists "seo_landing_page_source_type_check";`);
        this.addSql(`alter table "seo_landing_page" add constraint "seo_landing_page_source_type_check" check ("source_type" in ('category', 'collection', 'tag', 'manual'));`);
    }
}
exports.Migration20251209100000 = Migration20251209100000;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTEyMDkxMDAwMDAuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9zZW8tbGFuZGluZy9taWdyYXRpb25zL01pZ3JhdGlvbjIwMjUxMjA5MTAwMDAwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLHlFQUFvRTtBQUVwRSw2RUFBNkU7QUFDN0UsTUFBYSx1QkFBd0IsU0FBUSxzQkFBUztJQUNwRCxLQUFLLENBQUMsRUFBRTtRQUNOLElBQUksQ0FBQyxNQUFNLENBQ1QsNkZBQTZGLENBQzlGLENBQUE7UUFDRCxJQUFJLENBQUMsTUFBTSxDQUNULDhKQUE4SixDQUMvSixDQUFBO1FBQ0QsSUFBSSxDQUFDLE1BQU0sQ0FDVCxnR0FBZ0csQ0FDakcsQ0FBQTtRQUNELElBQUksQ0FBQyxNQUFNLENBQ1Qsb0tBQW9LLENBQ3JLLENBQUE7SUFDSCxDQUFDO0lBRUQsS0FBSyxDQUFDLElBQUk7UUFDUixJQUFJLENBQUMsTUFBTSxDQUNULHlGQUF5RixDQUMxRixDQUFBO1FBQ0QsSUFBSSxDQUFDLE1BQU0sQ0FDVCw2RkFBNkYsQ0FDOUYsQ0FBQTtRQUNELElBQUksQ0FBQyxNQUFNLENBQ1Qsb0pBQW9KLENBQ3JKLENBQUE7UUFDRCxJQUFJLENBQUMsTUFBTSxDQUNULGdHQUFnRyxDQUNqRyxDQUFBO1FBQ0QsSUFBSSxDQUFDLE1BQU0sQ0FDVCwwSkFBMEosQ0FDM0osQ0FBQTtJQUNILENBQUM7Q0FDRjtBQWpDRCwwREFpQ0MifQ==