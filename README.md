# medusa-plugin-seo

SEO-плагин для Medusa v2: таблица slugs, автоматические посадочные страницы,
фильтр пустышек, готовые sitemap-файлы и JSON-LD товаров. В комплекте —
раздел «SEO» в админке Medusa.

## Возможности

- Модуль `seoLanding`: таблица slugs (`seo_landing_page`) и alias'ы/301
  (`seo_slug_alias`), сервис, миграции.
- Автогенерация страниц из категорий, коллекций и тегов.
- Поисковые подборки по запросам: проверка «запрос = целое слово в товаре»,
  минимальная длина и минимальное число товаров.
- Фильтр пустышек: страница с 0 товаров скрывается и выпадает из sitemap.
- Sitemap: индекс + части pages/products/search-pages, готовый XML.
- JSON-LD Product: плагин отдаёт структурированные данные, фронтенд вставляет их.
- Админ-раздел: «SEO Landings» (таблица slugs, генерация, удаление) и
  «SEO JSON-LD» (превью структурированных данных товаров).

## Установка

    npm install medusa-plugin-seo
    npx medusa db:migrate

Или

    npm install github:NeuroSlop2000/medusa-plugn-seo

`medusa-config.ts`:

    plugins: [
      { resolve: "medusa-plugin-seo", options: {} },
    ],

Переменные окружения:

    SEO_SITE_URL                 домен витрины для абсолютных URL (обязательно)
    SEO_SITE_NAME                имя продавца в offers.seller (необязательно)
    SEO_SEARCH_MIN_QUERY_LENGTH  минимум символов в запросе (3)
    SEO_SEARCH_MIN_PRODUCTS      минимум товаров для страницы (3)
    SEO_SITEMAP_MAX_URLS         строк на файл (10000)
    SEO_SITEMAP_MAX_BYTES        лимит веса файла (20 МБ)
    MEDUSA_URL                   URL на котором расположена Medusa и новые эндпоинты

## API

Store (нужен `x-publishable-api-key`):

    GET  /store/seo-landings
    GET  /store/seo-landings/:slug
    POST /store/seo-landings/search              { q }
    GET  /store/seo-landings/sitemap             метаданные
    GET  /store/seo-landings/sitemap/pages       ?offset&limit
    GET  /store/seo-landings/sitemap/products    ?offset&limit
    GET  /store/seo-landings/sitemap/search      ?offset&limit
    GET  /store/seo/jsonld/product/:handle       готовый JSON-LD Product

Sitemap XML (для проксирования витриной):

    GET /seo/sitemap.xml
    GET /seo/sitemaps/:source?chunk=N            pages | products | search

Admin:

    GET/POST         /admin/seo-landings
    GET/POST/DELETE  /admin/seo-landings/:id
    POST             /admin/seo-landings/generate   { include?, statsOnly? }
    GET              /admin/seo/jsonld/products     ?limit

## Что остаётся витрине

- Прокси sitemap-маршрутов на свой домен.
- `/sitemap-pages.xml`: статика + страницы CMS + посадочные (CMS плагину
  неизвестна).
- Вставка JSON-LD в `<script type="application/ld+json">` и остальные
  метатеги (og/twitter/canonical) — это представление.

## Разработка

    npm install
    npm run build      # medusa plugin:build -> .medusa/server + admin bundle
    npm run dev        # medusa plugin:develop (yalc + watch)

Структура:

    src/modules/seo-landing      модели, сервис, миграции
    src/api/store, src/api/admin маршруты
    src/api/seo                  XML sitemap
    src/admin/routes             страницы админки
    src/utils                    slugify, фильтры, sitemap, jsonld
    src/jobs, src/subscribers    пересчёт и синхронизация
