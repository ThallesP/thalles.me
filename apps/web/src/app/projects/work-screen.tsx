"use client";

import { cn } from "@thalles-me/ui/lib/utils";
import dynamic from "next/dynamic";

import type { WorkProject } from "@/content/projects-work";

import { ScaledScreen } from "./scaled-screen";

type ScreenEntry =
	| { kind: "phone"; Screen: React.ComponentType }
	| {
			kind: "browser";
			Screen: React.ComponentType;
			designWidthPx: number;
			surfaceClassName: string;
	  };

const screens: Record<WorkProject["screen"], ScreenEntry> = {
	chainless: {
		kind: "phone",
		Screen: dynamic(
			() => import("./chainless-screen").then((mod) => mod.ChainlessScreen),
			{ ssr: false },
		),
	},
	"notus-dashboard": {
		kind: "browser",
		Screen: dynamic(
			() =>
				import("./notus-dashboard-screen").then(
					(mod) => mod.NotusDashboardScreen,
				),
			{ ssr: false },
		),
		designWidthPx: 1280,
		surfaceClassName: "bg-[#09090b]",
	},
	"rede-de-planejamento": {
		kind: "browser",
		Screen: dynamic(
			() =>
				import("./rede-de-planejamento-screen").then(
					(mod) => mod.RedeDePlanejamentoScreen,
				),
			{ ssr: false },
		),
		designWidthPx: 1280,
		surfaceClassName: "bg-[#00092a]",
	},
	"railway-changelog": {
		kind: "browser",
		Screen: dynamic(
			() =>
				import("./railway-changelog-screen").then(
					(mod) => mod.RailwayChangelogScreen,
				),
			{ ssr: false },
		),
		designWidthPx: 1280,
		surfaceClassName: "bg-[#13111c]",
	},
};

export type WorkScreenProps = {
	screen: WorkProject["screen"];
};

export function WorkScreen({ screen }: WorkScreenProps) {
	const entry = screens[screen];
	if (entry.kind === "phone") return <entry.Screen />;

	const { Screen, designWidthPx, surfaceClassName } = entry;

	return (
		<div className={cn("min-h-full", surfaceClassName)}>
			<ScaledScreen designWidthPx={designWidthPx}>
				<Screen />
			</ScaledScreen>
		</div>
	);
}
