import { varlockNextConfigPlugin } from "@varlock/nextjs-integration/plugin";
import type { NextConfig } from "next";

const withVarlock = varlockNextConfigPlugin();

const nextConfig: NextConfig = {
	typedRoutes: true,
	reactCompiler: true,
	cacheComponents: true,
	partialPrefetching: true,
	skipTrailingSlashRedirect: true,
	async rewrites() {
		return [
			{
				source: "/relay/static/:path*",
				destination: "https://us-assets.i.posthog.com/static/:path*",
			},
			{
				source: "/relay/array/:path*",
				destination: "https://us-assets.i.posthog.com/array/:path*",
			},
			{
				source: "/relay/:path*",
				destination: "https://us.i.posthog.com/:path*",
			},
		];
	},
	async redirects() {
		return [
			{
				source: "/:path*",
				has: [{ type: "host", value: "www.thalles.me" }],
				destination: "https://thalles.me/:path*",
				permanent: true,
			},
		];
	},
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "avatars.githubusercontent.com" },
			{ protocol: "https", hostname: "*.mzstatic.com" },
			{ protocol: "https", hostname: "lastfm.freetls.fastly.net" },
			{ protocol: "https", hostname: "lastfm-img.freetls.fastly.net" },
		],
	},
};

export default withVarlock(nextConfig);
