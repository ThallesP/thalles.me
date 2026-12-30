import { HoverNote } from "@/components/hover-note/hover-note";

export type TermTooltipProps = {
	label: string;
	title: string;
	definition: string;
};

export function TermTooltip({ label, title, definition }: TermTooltipProps) {
	return (
		<HoverNote label={label} description={definition}>
			<span className="block px-3.5 py-3">
				<b className="mb-0.75 block font-semibold text-[13px] text-muted-foreground">
					{title}
				</b>
				{definition}
			</span>
		</HoverNote>
	);
}
