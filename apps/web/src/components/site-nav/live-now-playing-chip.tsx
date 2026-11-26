import { connection } from "next/server";

import { getRecentTracks } from "@/http/get-recent-tracks";

import { NowPlayingChip } from "./now-playing-chip";

export async function LiveNowPlayingChip() {
	await connection();

	const listening = await getRecentTracks().catch(() => null);
	if (listening === null) return null;

	return <NowPlayingChip listening={listening} />;
}
