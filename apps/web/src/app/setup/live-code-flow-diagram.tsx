import { connection } from "next/server";

import { getHomeLabSnapshot } from "@/lib/home-lab-store";

import { CodeFlowDiagram } from "./code-flow-diagram";

export async function LiveCodeFlowDiagram() {
	await connection();

	return <CodeFlowDiagram snapshot={getHomeLabSnapshot()} nowMs={Date.now()} />;
}
