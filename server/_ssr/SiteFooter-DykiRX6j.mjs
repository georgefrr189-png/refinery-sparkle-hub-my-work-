import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Menu, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteFooter-DykiRX6j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VPLogo({ className = "", size = 40 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 100 100",
		width: size,
		height: size,
		className,
		role: "img",
		"aria-label": "Volga Petroleum B.V.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M50 6\n           C 74 6, 94 26, 94 50\n           C 94 74, 74 94, 50 94\n           C 34 94, 20 84, 14 70\n           C 26 82, 46 84, 60 74\n           C 74 64, 78 46, 68 32\n           C 60 20, 44 16, 30 22\n           C 40 12, 44 6, 50 6 Z",
			fill: "#1e56d6"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 60\n           C 42 70, 60 68, 68 56\n           C 74 46, 72 34, 62 28\n           C 74 30, 82 42, 78 56\n           C 74 70, 58 78, 44 74\n           C 38 72, 34 66, 32 60 Z",
			fill: "#ffffff",
			opacity: "0.35"
		})]
	});
}
var navItems = [
	{
		to: "/",
		label: "Home",
		exact: true
	},
	{
		to: "/products",
		label: "Products"
	},
	{
		to: "/capabilities",
		label: "Capabilities"
	},
	{
		to: "/process",
		label: "Process"
	},
	{
		to: "/about",
		label: "About"
	}
];
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const linkClass = "text-muted-foreground hover:text-foreground transition data-[status=active]:text-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:flex md:justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex min-w-0 items-center gap-2 sm:gap-3",
					onClick: () => setOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VPLogo, { size: 36 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "leading-tight min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-base sm:text-xl tracking-wide truncate",
							children: "VOLGA PETROLEUM"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase tracking-[0.3em] text-accent",
							children: "B.V."
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden md:flex items-center gap-6 lg:gap-8 text-sm",
					children: navItems.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: i.to,
						className: linkClass,
						activeOptions: i.exact ? { exact: true } : void 0,
						children: i.label
					}, i.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "btn-ember hidden md:inline-flex items-center px-4 py-2 rounded-md text-sm font-medium shrink-0",
					children: "Request a quote"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": open ? "Close menu" : "Open menu",
					"aria-expanded": open,
					onClick: () => setOpen((v) => !v),
					className: "md:hidden shrink-0 p-2 -mr-2 rounded-md border border-border text-foreground",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 20 })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden border-t border-border bg-background/95 backdrop-blur-md",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "px-4 py-4 flex flex-col gap-1 text-sm",
				children: [navItems.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: i.to,
					onClick: () => setOpen(false),
					className: `${linkClass} py-3 border-b border-border/60`,
					activeOptions: i.exact ? { exact: true } : void 0,
					children: i.label
				}, i.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					onClick: () => setOpen(false),
					className: "btn-ember mt-4 w-full inline-flex items-center justify-center px-4 py-3 rounded-md font-medium",
					children: "Request a quote"
				})]
			})
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-4 gap-8 text-sm text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VPLogo, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg",
								children: "Volga Petroleum B.V."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs max-w-sm leading-relaxed",
							children: "Netherlands-based petroleum trading house. Fuels, crude derivatives and petrochemicals — delivered worldwide since 2012."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 text-xs",
							children: [
								"© ",
								(/* @__PURE__ */ new Date()).getFullYear(),
								" Volga Petroleum B.V. · KVK 54830168"
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-widest text-foreground mb-3",
					children: "Explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products",
							className: "hover:text-primary",
							children: "Products"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/capabilities",
							className: "hover:text-primary",
							children: "Capabilities"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/process",
							className: "hover:text-primary",
							children: "Process"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "hover:text-primary",
							children: "About"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "hover:text-primary",
							children: "Contact"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-widest text-foreground mb-3",
					children: "Contact"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Zekeringstraat 17 A" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1014 BM, The Netherlands" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:info@volgapetroleum.com",
							className: "hover:text-primary",
							children: "info@volgapetroleum.com"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "tel:+31687266642",
							className: "hover:text-primary",
							children: "+31 6 87266642"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.volgapetroleum.com",
							className: "hover:text-primary",
							children: "www.volgapetroleum.com"
						}) })
					]
				})] })
			]
		})
	});
}
//#endregion
export { SiteHeader as n, SiteFooter as t };
