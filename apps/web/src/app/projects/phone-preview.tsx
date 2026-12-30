import { cn } from "@thalles-me/ui/lib/utils";

import type { PhoneWorkProject } from "@/content/projects-work";

const statusBarTone: Record<PhoneWorkProject["statusBarStyle"], string> = {
	dark: "text-black",
	light: "text-white",
};

export type PhonePreviewProps = {
	project: PhoneWorkProject;
	children: React.ReactNode;
};

export function PhonePreview({ project, children }: PhonePreviewProps) {
	return (
		<div className="h-[556px] w-[264px] rounded-[46px] bg-[#0a0a0b] p-[7px] shadow-[inset_0_0_0_1.5px_#3a3a3c,0_0_0_0.5px_rgb(255_255_255/0.08),0_30px_80px_rgb(0_0_0/0.7),0_6px_18px_rgb(0_0_0/0.5)]">
			<div className="relative size-full overflow-hidden rounded-[39px] bg-black">
				<div
					className="relative h-[852px] w-[393px] origin-top-left"
					style={{ transform: `scale(${250 / 393})` }}
				>
					<section
						aria-label={`${project.name} iPhone app`}
						className="absolute inset-0"
					>
						{children}
					</section>
					<div
						aria-hidden
						className={cn(
							"pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[54px] items-center justify-between pt-1.5 [font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif]",
							statusBarTone[project.statusBarStyle],
						)}
					>
						<span className="w-[133px] text-center font-semibold text-[17px] tracking-[-0.4px]">
							9:41
						</span>
						<span className="flex w-[133px] items-center justify-center gap-[7px]">
							<svg
								aria-hidden
								width="19"
								height="12"
								viewBox="0 0 19 12"
								fill="currentColor"
							>
								<rect x="0" y="7.5" width="3.2" height="4.5" rx="0.8" />
								<rect x="5.1" y="5" width="3.2" height="7" rx="0.8" />
								<rect x="10.2" y="2.5" width="3.2" height="9.5" rx="0.8" />
								<rect x="15.3" y="0" width="3.2" height="12" rx="0.8" />
							</svg>
							<svg
								aria-hidden
								width="17"
								height="12"
								viewBox="0 0 17 12"
								fill="currentColor"
							>
								<path d="M8.5 2.3c2.5 0 4.8 1 6.5 2.6l1.2-1.2A11 11 0 0 0 8.5.6 11 11 0 0 0 .8 3.7L2 4.9a9.3 9.3 0 0 1 6.5-2.6Zm0 3.4c1.5 0 2.9.6 3.9 1.6l1.2-1.2a7.3 7.3 0 0 0-10.2 0l1.2 1.2c1-1 2.4-1.6 3.9-1.6Zm0 3.4c.6 0 1.1.2 1.5.6L8.5 11.2 7 9.7c.4-.4.9-.6 1.5-.6Z" />
							</svg>
							<svg
								aria-hidden
								width="27"
								height="13"
								viewBox="0 0 27 13"
								fill="none"
							>
								<rect
									x="0.5"
									y="0.5"
									width="23"
									height="12"
									rx="3.8"
									stroke="currentColor"
									strokeOpacity="0.35"
								/>
								<rect
									x="2"
									y="2"
									width="20"
									height="9"
									rx="2.5"
									fill="currentColor"
								/>
								<path
									d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z"
									fill="currentColor"
									fillOpacity="0.4"
								/>
							</svg>
						</span>
					</div>
					<div
						aria-hidden
						className="absolute top-[11px] left-1/2 z-10 h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black"
					/>
					<div
						aria-hidden
						className="pointer-events-none absolute bottom-2 left-1/2 z-10 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white"
					/>
				</div>
			</div>
		</div>
	);
}
