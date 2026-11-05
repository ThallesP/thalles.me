"use client";

import { useState } from "react";

export type ScaledScreenProps = {
	designWidthPx: number;
	children: React.ReactNode;
};

export function ScaledScreen({ designWidthPx, children }: ScaledScreenProps) {
	const [scale, setScale] = useState(0);
	const [contentHeightPx, setContentHeightPx] = useState(0);
	const isMeasured = scale > 0;

	function observeWidth(node: HTMLDivElement) {
		const observer = new ResizeObserver(() =>
			setScale(node.clientWidth / designWidthPx),
		);
		observer.observe(node);
		return () => observer.disconnect();
	}

	function observeHeight(node: HTMLDivElement) {
		const observer = new ResizeObserver(() =>
			setContentHeightPx(node.offsetHeight),
		);
		observer.observe(node);
		return () => observer.disconnect();
	}

	return (
		<div
			ref={observeWidth}
			className="relative w-full overflow-clip"
			style={{ height: contentHeightPx * scale }}
		>
			{isMeasured && (
				<div
					ref={observeHeight}
					className="absolute top-0 left-0 origin-top-left"
					style={{ width: designWidthPx, transform: `scale(${scale})` }}
				>
					{children}
				</div>
			)}
		</div>
	);
}
