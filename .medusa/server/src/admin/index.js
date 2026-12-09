let _medusajs_admin_sdk = require("@medusajs/admin-sdk");
let _medusajs_icons = require("@medusajs/icons");
let _medusajs_ui = require("@medusajs/ui");
let react = require("react");
let react_jsx_runtime = require("react/jsx-runtime");
// src/admin/routes/seo/page.tsx
var statusColor = {
	published: "green",
	empty: "orange",
	draft: "grey",
	archived: "red"
};
function SeoLandingsPage() {
	const [landings, setLandings] = (0, react.useState)([]);
	const [count, setCount] = (0, react.useState)(0);
	const [loading, setLoading] = (0, react.useState)(true);
	const [busy, setBusy] = (0, react.useState)(false);
	const load = (0, react.useCallback)(async () => {
		setLoading(true);
		try {
			const res = await fetch("/admin/seo-landings?limit=100", { credentials: "include" });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const data = await res.json();
			setLandings(data.landings ?? []);
			setCount(data.count ?? 0);
		} catch (error) {
			_medusajs_ui.toast.error("Не удалось загрузить страницы: " + String(error));
		} finally {
			setLoading(false);
		}
	}, []);
	(0, react.useEffect)(() => {
		load();
	}, [load]);
	const generate = async () => {
		setBusy(true);
		try {
			const result = await (await fetch("/admin/seo-landings/generate", {
				method: "POST",
				credentials: "include",
				headers: { "Content-Type": "application/json" },
				body: "{}"
			})).json();
			_medusajs_ui.toast.success(`Готово: создано ${result.created}, обновлено ${result.updated}`);
			await load();
		} catch (error) {
			_medusajs_ui.toast.error("Ошибка генерации: " + String(error));
		} finally {
			setBusy(false);
		}
	};
	const remove = async (id) => {
		if (!confirm("Удалить посадочную страницу?")) return;
		try {
			const res = await fetch(`/admin/seo-landings/${id}`, {
				method: "DELETE",
				credentials: "include"
			});
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			_medusajs_ui.toast.success("Страница удалена");
			await load();
		} catch (error) {
			_medusajs_ui.toast.error("Не удалось удалить: " + String(error));
		}
	};
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Container, {
		className: "p-0",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-6 py-4",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Heading, {
					level: "h1",
					children: "SEO Landings"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Text, {
					size: "small",
					className: "text-ui-fg-subtle",
					children: [count, " страниц в таблице slugs"]
				})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
					variant: "secondary",
					onClick: generate,
					isLoading: busy,
					children: "Сгенерировать из каталога"
				})]
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Table, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Header, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Table.Row, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.HeaderCell, { children: "Slug" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.HeaderCell, { children: "Заголовок" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.HeaderCell, { children: "Шаблон" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.HeaderCell, { children: "Статус" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.HeaderCell, { children: "Товаров" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.HeaderCell, {})
			] }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Body, { children: loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Row, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, {
				colSpan: 6,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
					size: "small",
					className: "text-ui-fg-subtle",
					children: "Загрузка…"
				})
			}) }) : landings.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Row, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, {
				colSpan: 6,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
					size: "small",
					className: "text-ui-fg-subtle",
					children: "Пока нет страниц. Нажмите «Сгенерировать из каталога»."
				})
			}) }) : landings.map((landing) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Table.Row, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Text, {
					size: "small",
					weight: "plus",
					children: ["/", landing.slug]
				}) }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, { children: landing.title }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Badge, {
					size: "2xsmall",
					children: landing.template
				}) }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Badge, {
					size: "2xsmall",
					color: statusColor[landing.status] ?? "grey",
					children: landing.status
				}) }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, { children: landing.product_count }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Table.Cell, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
					size: "small",
					variant: "transparent",
					onClick: () => remove(landing.id),
					children: "Удалить"
				}) })
			] }, landing.id)) })] }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Toaster, {})
		]
	});
}
var config$1 = (0, _medusajs_admin_sdk.defineRouteConfig)({
	label: "SEO Landings",
	icon: _medusajs_icons.Globe
});
// src/admin/routes/seo-jsonld/page.tsx
/** Страница плагина: JSON-LD, который получают карточки товаров. */
function SeoJsonLdPage() {
	const [products, setProducts] = (0, react.useState)([]);
	const [loading, setLoading] = (0, react.useState)(true);
	const [error, setError] = (0, react.useState)(null);
	(0, react.useEffect)(() => {
		let active = true;
		fetch("/admin/seo/jsonld/products?limit=20", { credentials: "include" }).then(async (res) => {
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			return await res.json();
		}).then((data) => {
			if (active) setProducts(data.products ?? []);
		}).catch((err) => {
			if (active) setError(String(err));
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Container, {
		className: "p-0",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "px-6 py-4",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Heading, {
				level: "h1",
				children: "SEO JSON-LD"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
				size: "small",
				className: "text-ui-fg-subtle",
				children: "Структурированные данные Product, которые плагин отдаёт витрине"
			})]
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "px-6 pb-8 space-y-4",
			children: [
				loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
					size: "small",
					children: "Загрузка…"
				}),
				error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Text, {
					size: "small",
					children: ["Ошибка: ", error]
				}),
				!loading && !error && products.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
					size: "small",
					children: "Нет опубликованных товаров."
				}),
				products.map((product) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-ui-border-base p-4",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "mb-2",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
							weight: "plus",
							children: product.title
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Text, {
							size: "small",
							className: "text-ui-fg-subtle",
							children: ["/products/", product.handle]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
						className: "overflow-x-auto rounded bg-ui-bg-subtle p-3 text-xs",
						children: product.jsonld ? JSON.stringify(product.jsonld, null, 2) : `JSON-LD не сгенерирован${product.error ? `: ${product.error}` : ""}`
					})]
				}, product.id))
			]
		})]
	});
}
var config = (0, _medusajs_admin_sdk.defineRouteConfig)({
	label: "SEO JSON-LD",
	icon: _medusajs_icons.Code
});
// node_modules/@medusajs/admin-shared/dist/index.mjs
var PRODUCT_CUSTOM_FIELD_MODEL = "product";
var PRODUCT_CUSTOM_FIELD_FORM_ZONES = [
	"create",
	"edit",
	"organize",
	"attributes"
];
var PRODUCT_CUSTOM_FIELD_CREATE_FORM_TABS = ["general", "organize"];
var PRODUCT_CUSTOM_FIELD_FORM_TABS = [...PRODUCT_CUSTOM_FIELD_CREATE_FORM_TABS];
var PRODUCT_CUSTOM_FIELD_DISPLAY_ZONES = [
	"general",
	"organize",
	"attributes"
];
var PRODUCT_CUSTOM_FIELD_LINK_PATHS = [`${PRODUCT_CUSTOM_FIELD_MODEL}.$link`];
var PRODUCT_CUSTOM_FIELD_FORM_CONFIG_PATHS = [...PRODUCT_CUSTOM_FIELD_FORM_ZONES.map((form) => `${PRODUCT_CUSTOM_FIELD_MODEL}.${form}.$config`)];
var PRODUCT_CUSTOM_FIELD_FORM_FIELD_PATHS = [...PRODUCT_CUSTOM_FIELD_FORM_ZONES.flatMap((form) => {
	return form === "create" ? PRODUCT_CUSTOM_FIELD_CREATE_FORM_TABS.map((tab) => `${PRODUCT_CUSTOM_FIELD_MODEL}.${form}.${tab}.$field`) : [`${PRODUCT_CUSTOM_FIELD_MODEL}.${form}.$field`];
})];
var PRODUCT_CUSTOM_FIELD_DISPLAY_PATHS = [...PRODUCT_CUSTOM_FIELD_DISPLAY_ZONES.map((id) => `${PRODUCT_CUSTOM_FIELD_MODEL}.${id}.$display`)];
[...PRODUCT_CUSTOM_FIELD_DISPLAY_ZONES];
[...PRODUCT_CUSTOM_FIELD_FORM_ZONES];
[...PRODUCT_CUSTOM_FIELD_FORM_TABS];
[...PRODUCT_CUSTOM_FIELD_FORM_CONFIG_PATHS];
[...PRODUCT_CUSTOM_FIELD_FORM_FIELD_PATHS];
[...PRODUCT_CUSTOM_FIELD_DISPLAY_PATHS];
[...PRODUCT_CUSTOM_FIELD_LINK_PATHS];
var LEGACY_ORDER_INJECTION_ZONES = [
	"order.details.before",
	"order.details.after",
	"order.details.side.before",
	"order.details.side.after",
	"order.list.before",
	"order.list.after"
];
var ORDER_INJECTION_ZONES = [
	"order.details",
	"order.details.side",
	"order.list"
];
var LEGACY_CUSTOMER_INJECTION_ZONES = [
	"customer.details.before",
	"customer.details.after",
	"customer.details.side.before",
	"customer.details.side.after",
	"customer.list.before",
	"customer.list.after"
];
var CUSTOMER_INJECTION_ZONES = [
	"customer.details",
	"customer.details.side",
	"customer.list"
];
var LEGACY_CUSTOMER_GROUP_INJECTION_ZONES = [
	"customer_group.details.before",
	"customer_group.details.after",
	"customer_group.list.before",
	"customer_group.list.after"
];
var CUSTOMER_GROUP_INJECTION_ZONES = ["customer_group.details", "customer_group.list"];
var LEGACY_PRODUCT_INJECTION_ZONES = [
	"product.details.before",
	"product.details.after",
	"product.list.before",
	"product.list.after",
	"product.details.side.before",
	"product.details.side.after"
];
var PRODUCT_INJECTION_ZONES = [
	"product.details",
	"product.list",
	"product.details.side"
];
var LEGACY_PRODUCT_VARIANT_INJECTION_ZONES = [
	"product_variant.details.before",
	"product_variant.details.after",
	"product_variant.details.side.before",
	"product_variant.details.side.after"
];
var PRODUCT_VARIANT_INJECTION_ZONES = ["product_variant.details", "product_variant.details.side"];
var LEGACY_PRODUCT_COLLECTION_INJECTION_ZONES = [
	"product_collection.details.before",
	"product_collection.details.after",
	"product_collection.list.before",
	"product_collection.list.after"
];
var PRODUCT_COLLECTION_INJECTION_ZONES = ["product_collection.details", "product_collection.list"];
var LEGACY_PRODUCT_CATEGORY_INJECTION_ZONES = [
	"product_category.details.before",
	"product_category.details.after",
	"product_category.details.side.before",
	"product_category.details.side.after",
	"product_category.list.before",
	"product_category.list.after"
];
var PRODUCT_CATEGORY_INJECTION_ZONES = [
	"product_category.details",
	"product_category.details.side",
	"product_category.list"
];
var LEGACY_PRODUCT_OPTION_INJECTION_ZONES = [
	"product_option.details.before",
	"product_option.details.after",
	"product_option.details.side.before",
	"product_option.details.side.after",
	"product_option.list.before",
	"product_option.list.after"
];
var PRODUCT_OPTION_INJECTION_ZONES = ["product_option.details", "product_option.list"];
var LEGACY_PRODUCT_OPTION_VALUE_INJECTION_ZONES = ["product_option_value.details.before", "product_option_value.details.after"];
var PRODUCT_OPTION_VALUE_INJECTION_ZONES = ["product_option_value.details"];
var LEGACY_SHIPPING_OPTION_TYPE_INJECTION_ZONES = [
	"shipping_option_type.details.before",
	"shipping_option_type.details.after",
	"shipping_option_type.list.before",
	"shipping_option_type.list.after"
];
var SHIPPING_OPTION_TYPE_INJECTION_ZONES = ["shipping_option_type.details", "shipping_option_type.list"];
var LEGACY_PRODUCT_TYPE_INJECTION_ZONES = [
	"product_type.details.before",
	"product_type.details.after",
	"product_type.list.before",
	"product_type.list.after"
];
var PRODUCT_TYPE_INJECTION_ZONES = ["product_type.details", "product_type.list"];
var LEGACY_PRODUCT_TAG_INJECTION_ZONES = [
	"product_tag.details.before",
	"product_tag.details.after",
	"product_tag.list.before",
	"product_tag.list.after"
];
var PRODUCT_TAG_INJECTION_ZONES = ["product_tag.details", "product_tag.list"];
var LEGACY_PRICE_LIST_INJECTION_ZONES = [
	"price_list.details.before",
	"price_list.details.after",
	"price_list.details.side.before",
	"price_list.details.side.after",
	"price_list.list.before",
	"price_list.list.after"
];
var PRICE_LIST_INJECTION_ZONES = [
	"price_list.details",
	"price_list.details.side",
	"price_list.list"
];
var LEGACY_PROMOTION_INJECTION_ZONES = [
	"promotion.details.before",
	"promotion.details.after",
	"promotion.details.side.before",
	"promotion.details.side.after",
	"promotion.list.before",
	"promotion.list.after"
];
var PROMOTION_INJECTION_ZONES = [
	"promotion.details",
	"promotion.details.side",
	"promotion.list"
];
var LEGACY_CAMPAIGN_INJECTION_ZONES = [
	"campaign.details.before",
	"campaign.details.after",
	"campaign.details.side.before",
	"campaign.details.side.after",
	"campaign.list.before",
	"campaign.list.after"
];
var CAMPAIGN_INJECTION_ZONES = [
	"campaign.details",
	"campaign.details.side",
	"campaign.list"
];
var LEGACY_USER_INJECTION_ZONES = [
	"user.details.before",
	"user.details.after",
	"user.list.before",
	"user.list.after"
];
var USER_INJECTION_ZONES = ["user.details", "user.list"];
var LEGACY_STORE_INJECTION_ZONES = ["store.details.before", "store.details.after"];
var STORE_INJECTION_ZONES = ["store.details"];
var LEGACY_PROFILE_INJECTION_ZONES = ["profile.details.before", "profile.details.after"];
var PROFILE_INJECTION_ZONES = ["profile.details"];
var LEGACY_REGION_INJECTION_ZONES = [
	"region.details.before",
	"region.details.after",
	"region.list.before",
	"region.list.after"
];
var REGION_INJECTION_ZONES = ["region.details", "region.list"];
var LEGACY_SHIPPING_PROFILE_INJECTION_ZONES = [
	"shipping_profile.details.before",
	"shipping_profile.details.after",
	"shipping_profile.list.before",
	"shipping_profile.list.after"
];
var SHIPPING_PROFILE_INJECTION_ZONES = ["shipping_profile.details", "shipping_profile.list"];
var LEGACY_LOCATION_INJECTION_ZONES = [
	"location.details.before",
	"location.details.after",
	"location.details.side.before",
	"location.details.side.after",
	"location.list.before",
	"location.list.after",
	"location.list.side.before",
	"location.list.side.after"
];
var LOCATION_INJECTION_ZONES = [
	"location.details",
	"location.details.side",
	"location.list",
	"location.list.side"
];
var LOGIN_INJECTION_ZONES = ["login.before", "login.after"];
var LEGACY_SALES_CHANNEL_INJECTION_ZONES = [
	"sales_channel.details.before",
	"sales_channel.details.after",
	"sales_channel.list.before",
	"sales_channel.list.after"
];
var SALES_CHANNEL_INJECTION_ZONES = ["sales_channel.details", "sales_channel.list"];
var LEGACY_RESERVATION_INJECTION_ZONES = [
	"reservation.details.before",
	"reservation.details.after",
	"reservation.details.side.before",
	"reservation.details.side.after",
	"reservation.list.before",
	"reservation.list.after"
];
var RESERVATION_INJECTION_ZONES = [
	"reservation.details",
	"reservation.details.side",
	"reservation.list"
];
var LEGACY_API_KEY_INJECTION_ZONES = [
	"api_key.details.before",
	"api_key.details.after",
	"api_key.list.before",
	"api_key.list.after"
];
var API_KEY_INJECTION_ZONES = ["api_key.details", "api_key.list"];
var LEGACY_WORKFLOW_INJECTION_ZONES = [
	"workflow.details.before",
	"workflow.details.after",
	"workflow.list.before",
	"workflow.list.after"
];
var WORKFLOW_INJECTION_ZONES = ["workflow.details", "workflow.list"];
var SEARCH_INJECTION_ZONES = ["search.list"];
var LEGACY_TAX_INJECTION_ZONES = [
	"tax.details.before",
	"tax.details.after",
	"tax.list.before",
	"tax.list.after"
];
var TAX_INJECTION_ZONES = ["tax.details", "tax.list"];
var LEGACY_RETURN_REASON_INJECTION_ZONES = ["return_reason.list.before", "return_reason.list.after"];
var RETURN_REASON_INJECTION_ZONES = ["return_reason.list"];
var LEGACY_REFUND_REASON_INJECTION_ZONES = ["refund_reason.list.before", "refund_reason.list.after"];
var REFUND_REASON_INJECTION_ZONES = ["refund_reason.list"];
var LEGACY_INVENTORY_ITEM_INJECTION_ZONES = [
	"inventory_item.details.before",
	"inventory_item.details.after",
	"inventory_item.details.side.before",
	"inventory_item.details.side.after",
	"inventory_item.list.before",
	"inventory_item.list.after"
];
var INVENTORY_ITEM_INJECTION_ZONES = [
	"inventory_item.details",
	"inventory_item.details.side",
	"inventory_item.list"
];
var LEGACY_ROLE_INJECTION_ZONES = [
	"role.details.before",
	"role.details.after",
	"role.list.before",
	"role.list.after"
];
var ROLE_INJECTION_ZONES = ["role.details", "role.list"];
var LEGACY_POLICY_INJECTION_ZONES = [
	"policy.details.before",
	"policy.details.after",
	"policy.list.before",
	"policy.list.after"
];
var POLICY_INJECTION_ZONES = ["policy.details", "policy.list"];
var AUDIT_LOG_INJECTION_ZONES = ["audit_log.details", "audit_log.list"];
var LEGACY_DRAFT_ORDER_INJECTION_ZONES = [
	"draft_order.details.before",
	"draft_order.details.after",
	"draft_order.details.side.before",
	"draft_order.details.side.after",
	"draft_order.list.before",
	"draft_order.list.after"
];
var DRAFT_ORDER_INJECTION_ZONES = [
	"draft_order.details",
	"draft_order.details.side",
	"draft_order.list"
];
var LEGACY_STORE_CREDIT_ACCOUNT_INJECTION_ZONES = [
	"store_credit_account.details.before",
	"store_credit_account.details.after",
	"store_credit_account.details.side.before",
	"store_credit_account.details.side.after",
	"store_credit_account.list.before",
	"store_credit_account.list.after"
];
var STORE_CREDIT_ACCOUNT_INJECTION_ZONES = [
	"store_credit_account.details",
	"store_credit_account.details.side",
	"store_credit_account.list"
];
var LEGACY_GIFT_CARD_INJECTION_ZONES = [
	"gift_card.details.before",
	"gift_card.details.after",
	"gift_card.details.side.before",
	"gift_card.details.side.after",
	"gift_card.list.before",
	"gift_card.list.after",
	"gift_card.list.side.before",
	"gift_card.list.side.after"
];
var GIFT_CARD_INJECTION_ZONES = [
	"gift_card.details",
	"gift_card.details.side",
	"gift_card.list",
	"gift_card.list.side"
];
var LEGACY_GIFT_CARD_PRODUCT_INJECTION_ZONES = [
	"gift_card_product.details.before",
	"gift_card_product.details.after",
	"gift_card_product.details.side.before",
	"gift_card_product.details.side.after",
	"gift_card_product.list.before",
	"gift_card_product.list.after"
];
var GIFT_CARD_PRODUCT_INJECTION_ZONES = [
	"gift_card_product.details",
	"gift_card_product.details.side",
	"gift_card_product.list"
];
var PROPERTY_LABEL_INJECTION_ZONES = ["property_label.list"];
var TOPBAR_INJECTION_ZONES = ["topbar"];
var SIDEBAR_INJECTION_ZONES = ["sidebar.settings.before"];
[
	...LEGACY_ORDER_INJECTION_ZONES,
	...ORDER_INJECTION_ZONES,
	...LEGACY_CUSTOMER_INJECTION_ZONES,
	...CUSTOMER_INJECTION_ZONES,
	...LEGACY_CUSTOMER_GROUP_INJECTION_ZONES,
	...CUSTOMER_GROUP_INJECTION_ZONES,
	...LEGACY_PRODUCT_INJECTION_ZONES,
	...PRODUCT_INJECTION_ZONES,
	...LEGACY_PRODUCT_VARIANT_INJECTION_ZONES,
	...PRODUCT_VARIANT_INJECTION_ZONES,
	...LEGACY_PRODUCT_COLLECTION_INJECTION_ZONES,
	...PRODUCT_COLLECTION_INJECTION_ZONES,
	...LEGACY_PRODUCT_CATEGORY_INJECTION_ZONES,
	...PRODUCT_CATEGORY_INJECTION_ZONES,
	...LEGACY_PRODUCT_TYPE_INJECTION_ZONES,
	...PRODUCT_TYPE_INJECTION_ZONES,
	...LEGACY_PRODUCT_OPTION_INJECTION_ZONES,
	...PRODUCT_OPTION_INJECTION_ZONES,
	...LEGACY_PRODUCT_OPTION_VALUE_INJECTION_ZONES,
	...PRODUCT_OPTION_VALUE_INJECTION_ZONES,
	...LEGACY_SHIPPING_OPTION_TYPE_INJECTION_ZONES,
	...SHIPPING_OPTION_TYPE_INJECTION_ZONES,
	...LEGACY_PRODUCT_TAG_INJECTION_ZONES,
	...PRODUCT_TAG_INJECTION_ZONES,
	...LEGACY_PRICE_LIST_INJECTION_ZONES,
	...PRICE_LIST_INJECTION_ZONES,
	...LEGACY_PROMOTION_INJECTION_ZONES,
	...PROMOTION_INJECTION_ZONES,
	...LEGACY_USER_INJECTION_ZONES,
	...USER_INJECTION_ZONES,
	...LEGACY_STORE_INJECTION_ZONES,
	...STORE_INJECTION_ZONES,
	...LEGACY_PROFILE_INJECTION_ZONES,
	...PROFILE_INJECTION_ZONES,
	...LEGACY_REGION_INJECTION_ZONES,
	...REGION_INJECTION_ZONES,
	...LEGACY_SHIPPING_PROFILE_INJECTION_ZONES,
	...SHIPPING_PROFILE_INJECTION_ZONES,
	...LEGACY_LOCATION_INJECTION_ZONES,
	...LOCATION_INJECTION_ZONES,
	...LOGIN_INJECTION_ZONES,
	...LEGACY_SALES_CHANNEL_INJECTION_ZONES,
	...SALES_CHANNEL_INJECTION_ZONES,
	...LEGACY_RESERVATION_INJECTION_ZONES,
	...RESERVATION_INJECTION_ZONES,
	...LEGACY_API_KEY_INJECTION_ZONES,
	...API_KEY_INJECTION_ZONES,
	...LEGACY_WORKFLOW_INJECTION_ZONES,
	...WORKFLOW_INJECTION_ZONES,
	...SEARCH_INJECTION_ZONES,
	...LEGACY_CAMPAIGN_INJECTION_ZONES,
	...CAMPAIGN_INJECTION_ZONES,
	...LEGACY_TAX_INJECTION_ZONES,
	...TAX_INJECTION_ZONES,
	...LEGACY_RETURN_REASON_INJECTION_ZONES,
	...RETURN_REASON_INJECTION_ZONES,
	...LEGACY_REFUND_REASON_INJECTION_ZONES,
	...REFUND_REASON_INJECTION_ZONES,
	...LEGACY_INVENTORY_ITEM_INJECTION_ZONES,
	...INVENTORY_ITEM_INJECTION_ZONES,
	...LEGACY_ROLE_INJECTION_ZONES,
	...ROLE_INJECTION_ZONES,
	...LEGACY_POLICY_INJECTION_ZONES,
	...POLICY_INJECTION_ZONES,
	...AUDIT_LOG_INJECTION_ZONES,
	...LEGACY_DRAFT_ORDER_INJECTION_ZONES,
	...DRAFT_ORDER_INJECTION_ZONES,
	...LEGACY_STORE_CREDIT_ACCOUNT_INJECTION_ZONES,
	...STORE_CREDIT_ACCOUNT_INJECTION_ZONES,
	...LEGACY_GIFT_CARD_INJECTION_ZONES,
	...GIFT_CARD_INJECTION_ZONES,
	...LEGACY_GIFT_CARD_PRODUCT_INJECTION_ZONES,
	...GIFT_CARD_PRODUCT_INJECTION_ZONES,
	...TOPBAR_INJECTION_ZONES,
	...SIDEBAR_INJECTION_ZONES,
	...PROPERTY_LABEL_INJECTION_ZONES
];
var plugin = {
	widgetModule: { widgets: [] },
	routeModule: { routes: [{
		Component: SeoLandingsPage,
		path: "/seo",
		handle: {
			label: config$1.label,
			translationNs: config$1.translationNs,
			permissions: config$1.permissions
		}
	}, {
		Component: SeoJsonLdPage,
		path: "/seo-jsonld",
		handle: {
			label: config.label,
			translationNs: config.translationNs,
			permissions: config.permissions
		}
	}] },
	menuItemModule: { menuItems: [{
		label: config$1.label,
		icon: config$1.icon,
		path: "/seo",
		nested: void 0,
		rank: void 0,
		translationNs: void 0,
		permissions: void 0
	}, {
		label: config.label,
		icon: config.icon,
		path: "/seo-jsonld",
		nested: void 0,
		rank: void 0,
		translationNs: void 0,
		permissions: void 0
	}] },
	formModule: { customFields: {} },
	displayModule: { displays: {} },
	i18nModule: { resources: {} },
	cellRendererModule: {},
	layoutModule: { layouts: [] },
	searchEntityModule: {}
};
module.exports = plugin;
