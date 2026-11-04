import { cn } from "@thalles-me/ui/lib/utils";

export type GripHandProps = {
	className: string;
};

export function GripHand({ className }: GripHandProps) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 20 22"
			className={cn(
				"pointer-events-none absolute left-[-6px] z-20 hidden w-3.5 drop-shadow-[0_0_1px_rgb(255_255_255/0.9)] lg:block",
				className,
			)}
			fill="#f9e0d6"
			stroke="#2a2026"
			strokeWidth="1.4"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M4 3 C8 1 12 1 15 2.5 C18.5 4 18.5 7.5 15.5 8.2 C18.5 9 18.5 12.6 15.5 13.4 C18.5 14.4 18 18.4 14.5 18.8 C10 20 6 20 3.5 18.5 C1.5 13 1.5 8 4 3 Z" />
		</svg>
	);
}
