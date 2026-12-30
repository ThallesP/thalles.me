import Image from "next/image";

import { GroupedList } from "@/components/grouped-list/grouped-list";
import { HoverNote } from "@/components/hover-note/hover-note";

export function BoxSpecs() {
	return (
		<GroupedList>
			<dl className="px-5">
				<SpecRow label="Processor">
					AMD Ryzen 5 5600G, 6 cores and 12 threads.
				</SpecRow>
				<SpecRow label="Memory">
					72 GB of DDR4, in{" "}
					<HoverNote
						label="four sticks that don't match"
						description="This is fine."
					>
						<Image
							src="/setup/this-is-fine.webp"
							alt="This is fine."
							width={480}
							height={270}
							unoptimized
							className="block h-auto w-full rounded-[14px]"
						/>
					</HoverNote>
					.
				</SpecRow>
				<SpecRow label="Storage">
					Three NVMe drives and a 2 TB hard drive.
				</SpecRow>
				<SpecRow label="Dev VM">
					Ubuntu, with 10 of the 12 threads and 40 GB of RAM.
				</SpecRow>
			</dl>
		</GroupedList>
	);
}

type SpecRowProps = {
	label: string;
	children: React.ReactNode;
};

function SpecRow({ label, children }: SpecRowProps) {
	return (
		<div className="flex flex-col gap-0.5 border-border border-b-[0.5px] py-3.5 last:border-b-0 sm:flex-row sm:gap-5">
			<dt className="shrink-0 font-medium text-[15px] text-muted-foreground sm:w-[108px]">
				{label}
			</dt>
			<dd className="text-[15px] leading-snug">{children}</dd>
		</div>
	);
}
