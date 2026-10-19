import { SeverityNumber } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
	BatchLogRecordProcessor,
	LoggerProvider,
} from "@opentelemetry/sdk-logs";

import { ENV } from "@/env.server";

export const posthogLogProvider = new LoggerProvider({
	resource: resourceFromAttributes({ "service.name": "web" }),
	processors: [
		new BatchLogRecordProcessor({
			exporter: new OTLPLogExporter({
				url: `${ENV.NEXT_PUBLIC_POSTHOG_HOST}/i/v1/logs`,
				headers: {
					Authorization: `Bearer ${ENV.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN}`,
					"Content-Type": "application/json",
				},
			}),
		}),
	],
});

export const musicMatchLogger = posthogLogProvider.getLogger(
	"posthog-music-match",
);

export { SeverityNumber };
