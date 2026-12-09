import { Migration } from "@medusajs/framework/mikro-orm/migrations"

/** Добавляет шаблон "search" (посадочные страницы по поисковым запросам). */
export class Migration20251209100000 extends Migration {
  async up(): Promise<void> {
    this.addSql(
      `alter table "seo_landing_page" drop constraint if exists "seo_landing_page_template_check";`
    )
    this.addSql(
      `alter table "seo_landing_page" add constraint "seo_landing_page_template_check" check ("template" in ('category', 'collection', 'tag', 'search', 'manual'));`
    )
    this.addSql(
      `alter table "seo_landing_page" drop constraint if exists "seo_landing_page_source_type_check";`
    )
    this.addSql(
      `alter table "seo_landing_page" add constraint "seo_landing_page_source_type_check" check ("source_type" in ('category', 'collection', 'tag', 'search', 'manual'));`
    )
  }

  async down(): Promise<void> {
    this.addSql(
      `delete from "seo_landing_page" where "template" = 'search' or "source_type" = 'search';`
    )
    this.addSql(
      `alter table "seo_landing_page" drop constraint if exists "seo_landing_page_template_check";`
    )
    this.addSql(
      `alter table "seo_landing_page" add constraint "seo_landing_page_template_check" check ("template" in ('category', 'collection', 'tag', 'manual'));`
    )
    this.addSql(
      `alter table "seo_landing_page" drop constraint if exists "seo_landing_page_source_type_check";`
    )
    this.addSql(
      `alter table "seo_landing_page" add constraint "seo_landing_page_source_type_check" check ("source_type" in ('category', 'collection', 'tag', 'manual'));`
    )
  }
}
