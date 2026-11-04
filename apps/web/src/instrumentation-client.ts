import posthog from "posthog-js";

import { ENV } from "@/env";

posthog.init(ENV.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN, {
	api_host: "/relay",
	ui_host: "https://us.posthog.com",
	defaults: "2026-01-30",
	capture_exceptions: true,
	debug: ENV.NODE_ENV === "development",
});
