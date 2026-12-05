import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as cn } from "./frame-nYH9jUqO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-C-3_KDeL.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-full text-center font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral disabled:cursor-not-allowed disabled:opacity-50", {
	variants: {
		variant: {
			primary: "bg-blue text-paper hover:bg-blue-deep",
			quiet: "border border-line bg-card text-blue hover:bg-mist",
			ghost: "bg-transparent text-blue hover:bg-mist",
			danger: "border border-line bg-card text-coral hover:bg-coral-soft"
		},
		size: {
			md: "min-h-11 px-5 text-base",
			lg: "min-h-12 px-6 text-lg",
			sm: "min-h-9 px-3 text-sm"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
//#endregion
export { buttonVariants as n, Button as t };
