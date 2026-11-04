export type ChibiHeadProps = {
	className: string;
	children: React.ReactNode;
};

export function ChibiHead({ className, children }: ChibiHeadProps) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 120 120"
			className={className}
			fill="none"
			stroke="#2a2026"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<g
				data-head
				style={{ transformOrigin: "60px 110px", transformBox: "view-box" }}
			>
				{children}
			</g>
		</svg>
	);
}
