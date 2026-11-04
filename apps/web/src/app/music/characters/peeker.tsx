"use client";

import { cn } from "@thalles-me/ui/lib/utils";
import { useEffect, useRef } from "react";

export type PeekerProps = {
	label: string;
	className: string;
	children: React.ReactNode;
};

export function Peeker({ label, className, children }: PeekerProps) {
	const buttonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		function handlePointerMove(event: PointerEvent) {
			if (!buttonRef.current) return;

			const { left, top, width, height } =
				buttonRef.current.getBoundingClientRect();
			const dx = event.clientX - (left + width / 2);
			const dy = event.clientY - (top + height * 0.64);
			const distance = Math.max(Math.hypot(dx, dy), 1);
			const reach = Math.min(distance / 30, 1) * 4.5;

			for (const pupils of buttonRef.current.querySelectorAll<SVGGElement>(
				"[data-pupils]",
			)) {
				pupils.style.transform = `translate(${(dx / distance) * reach}px, ${(dy / distance) * reach}px)`;
			}
		}

		window.addEventListener("pointermove", handlePointerMove);
		return () => window.removeEventListener("pointermove", handlePointerMove);
	}, []);

	function handleHeadbang() {
		if (!buttonRef.current) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		for (const head of buttonRef.current.querySelectorAll("[data-head]")) {
			head.animate(
				[
					{ transform: "rotate(0deg)" },
					{ transform: "rotate(12deg)" },
					{ transform: "rotate(-4deg)" },
					{ transform: "rotate(12deg)" },
					{ transform: "rotate(0deg)" },
				],
				{ duration: 700, easing: "ease-in-out" },
			);
		}
	}

	return (
		<button
			ref={buttonRef}
			type="button"
			aria-label={label}
			onClick={handleHeadbang}
			className={cn(
				"absolute right-full z-0 hidden cursor-pointer outline-none drop-shadow-[0_0_1px_rgb(255_255_255/0.9)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] lg:block",
				className,
			)}
		>
			{children}
		</button>
	);
}
