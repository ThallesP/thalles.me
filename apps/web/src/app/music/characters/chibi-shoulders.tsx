import { useId } from "react";

export function ChibiShoulders() {
	const fadeId = useId();

	return (
		<>
			<linearGradient id={`${fadeId}-gradient`} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0.45" stopColor="#fff" />
				<stop offset="1" stopColor="#fff" stopOpacity="0" />
			</linearGradient>
			<mask
				id={fadeId}
				maskUnits="userSpaceOnUse"
				x="0"
				y="100"
				width="200"
				height="50"
			>
				<rect
					x="0"
					y="100"
					width="200"
					height="50"
					fill={`url(#${fadeId}-gradient)`}
				/>
			</mask>
			<g mask={`url(#${fadeId})`}>
				<path
					fill="#1f1b24"
					d="M60 104 C46 106 34 111 26 120 C20 127 18 136 18 148 L190 148 L190 112 C150 108 104 104 60 104 Z"
				/>
				<path
					stroke="#c4162a"
					strokeWidth="3"
					d="M44 110 C50 118 70 118 78 110"
				/>
				<path
					stroke="#3a3542"
					strokeWidth="1.4"
					d="M34 122 C36 130 37 138 38 146"
				/>
			</g>
		</>
	);
}
