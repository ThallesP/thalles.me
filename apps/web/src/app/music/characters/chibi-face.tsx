import { useId } from "react";

export type ChibiMood = "stern" | "bright" | "calm";

const moodShapes: Record<ChibiMood, { lids: string; mouth: string }> = {
	stern: {
		lids: "M36.2 71 A11.5 11.5 0 0 1 57.1 74 Z M62.9 74 A11.5 11.5 0 0 1 83.8 71 Z",
		mouth: "M56 96.5 C58 97.2 62 97.2 64 96.5",
	},
	bright: {
		lids: "",
		mouth: "M55 95 C58 99 62 99 65 95",
	},
	calm: {
		lids: "M35.6 72 A11.5 11.5 0 0 1 56.4 72 Z M63.6 72 A11.5 11.5 0 0 1 84.4 72 Z",
		mouth: "M56 96.5 C58 97.6 62 97.6 64 96.5",
	},
};

export type ChibiFaceProps = {
	mood: ChibiMood;
};

export function ChibiFace({ mood }: ChibiFaceProps) {
	const id = useId();
	const blushId = `${id}-blush`;
	const faceClipId = `${id}-face`;
	const { lids, mouth } = moodShapes[mood];

	return (
		<>
			<filter id={blushId}>
				<feGaussianBlur stdDeviation="2.2" />
			</filter>
			<clipPath id={faceClipId}>
				<path d="M30 60 C29 88 43 104 60 104 C77 104 91 88 90 60 C88 44 32 44 30 60 Z" />
			</clipPath>
			<path fill="#f9e0d6" d="M54 100 L54 112 L66 112 L66 100 Z" />
			<path
				fill="#f9e0d6"
				d="M30 60 C29 88 43 104 60 104 C77 104 91 88 90 60 C88 44 32 44 30 60 Z"
			/>
			<g
				fill="#f49a9c"
				stroke="none"
				opacity=".7"
				filter={`url(#${blushId})`}
				clipPath={`url(#${faceClipId})`}
			>
				<ellipse cx="41" cy="91" rx="8" ry="4.5" />
				<ellipse cx="79" cy="91" rx="8" ry="4.5" />
			</g>
			<g fill="#fff" stroke="#141016" strokeWidth="5">
				<circle cx="46" cy="77" r="11.5" />
				<circle cx="74" cy="77" r="11.5" />
			</g>
			<g data-pupils fill="#2b1418" stroke="none">
				<circle cx="46" cy="78" r="3" />
				<circle cx="74" cy="78" r="3" />
			</g>
			{lids && <path fill="#141016" stroke="none" d={lids} />}
			<path stroke="#9a5058" strokeWidth="1.6" d={mouth} />
		</>
	);
}
