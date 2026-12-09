import { Migration } from "@medusajs/framework/mikro-orm/migrations"

/**
 * Таблицы плагина SEO-посадочных страниц.
 * seo_landing_page — таблица slugs (один slug = одна страница),
 * seo_slug_alias — канонические alias'ы и 301-редиректы.
 */
export class Migration20251209000000 extends Migration {
  async up(): Promise<void> {
    this.addSql(`
      create table if not exists "seo_landing_page" (
        "id" text not null,
        "slug" text not null,
        "title" text not null,
        "description" text null,
        "template" text check ("template" in ('category', 'collection', 'tag', 'manual')) not null default 'manual',
        "source_type" text check ("source_type" in ('category', 'collection', 'tag', 'manual')) not null default 'manual',
        "source_id" text null,
        "source_handle" text null,
        "filters" jsonb not null default '{}',
        "seo" jsonb not null default '{}',
        "theme" text null,
        "product_count" integer not null default 0,
        "status" text check ("status" in ('draft', 'published', 'empty', 'archived')) not null default 'draft',
        "noindex" boolean not null default false,
        "priority" real not null default 0.6,
        "auto_generated" boolean not null default true,
        "checked_at" timestamptz null,
        "created_at" timestamptz not null default now(),
        "updated_at" timestamptz not null default now(),
        "deleted_at" timestamptz null,
        constraint "seo_landing_page_pkey" primary key ("id")
      );
    `)

    this.addSql(
      `alter table "seo_landing_page" add constraint "seo_landing_page_slug_unique" unique ("slug");`
    )
    this.addSql(
      `create index if not exists "IDX_seo_landing_status_template" on "seo_landing_page" ("status", "template") where "deleted_at" is null;`
    )
    this.addSql(
      `create index if not exists "IDX_seo_landing_source" on "seo_landing_page" ("source_type", "source_id") where "deleted_at" is null;`
    )

    this.addSql(`
      create table if not exists "seo_slug_alias" (
        "id" text not null,
        "slug" text not null,
        "landing_id" text null,
        "target_path" text null,
        "status_code" integer not null default 301,
        "is_canonical" boolean not null default false,
        "created_at" timestamptz not null default now(),
        "updated_at" timestamptz not null default now(),
        "deleted_at" timestamptz null,
        constraint "seo_slug_alias_pkey" primary key ("id")
      );
    `)

    this.addSql(
      `alter table "seo_slug_alias" add constraint "seo_slug_alias_slug_unique" unique ("slug");`
    )
    this.addSql(
      `create index if not exists "IDX_seo_slug_alias_landing" on "seo_slug_alias" ("landing_id") where "deleted_at" is null;`
    )
  }

  async down(): Promise<void> {
    this.addSql(`drop table if exists "seo_slug_alias" cascade;`)
    this.addSql(`drop table if exists "seo_landing_page" cascade;`)
  }
}
