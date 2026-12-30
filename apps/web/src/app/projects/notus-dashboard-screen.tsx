import { cn } from "@thalles-me/ui/lib/utils";
import {
	BarChart3,
	BookOpenText,
	ChevronDown,
	ChevronsUpDown,
	Coins,
	Moon,
	Wallet,
	Wand,
} from "lucide-react";
import Image from "next/image";

const switchers = ["Thalles Organization", "ThallesPay"];

const projectTabs = [
	"Analytics",
	"Wallets",
	"Webhooks",
	"API Key",
	"Whitelist",
	"Settings",
];

const ranges = ["7 days", "30 days", "90 days", "365 days"];

const stats = [
	{ title: "Total Swaps", value: "23,521", Icon: Wallet },
	{ title: "Total Swap Volume", value: "$10,382,019.68", Icon: BarChart3 },
	{ title: "Total Collected Swap Fee", value: "$50,431.38", Icon: Coins },
];

const chains = [
	{ name: "Base", className: "bg-[#0052ff]" },
	{ name: "Polygon", className: "bg-[#8247e5]" },
	{ name: "Avalanche", className: "bg-[#e84142]" },
	{ name: "Arbitrum", className: "bg-[#28a0f0]" },
	{ name: "Ethereum", className: "bg-[#627eea]" },
	{ name: "BNB Chain", className: "bg-[#f3ba2f]" },
];

const days = [
	{
		label: "Nov 1, 2025",
		swaps: [64, 1114, 514, 396, 193, 204],
		volume: [25e3, 439e3, 202e3, 156e3, 80e3, 53e3],
		fees: [118, 2143, 969, 766, 394, 246],
	},
	{
		label: "Nov 2, 2025",
		swaps: [54, 1339, 600, 429, 171, 225],
		volume: [22e3, 538e3, 241e3, 133e3, 95e3, 64e3],
		fees: [102, 2703, 1143, 629, 485, 310],
	},
	{
		label: "Nov 3, 2025",
		swaps: [54, 1189, 557, 429, 171, 204],
		volume: [26e3, 564e3, 264e3, 148e3, 106e3, 74e3],
		fees: [131, 2735, 1301, 694, 522, 373],
	},
	{
		label: "Nov 4, 2025",
		swaps: [54, 1232, 589, 461, 161, 225],
		volume: [26e3, 603e3, 288e3, 159e3, 117e3, 85e3],
		fees: [127, 3001, 1424, 739, 583, 417],
	},
	{
		label: "Nov 5, 2025",
		swaps: [54, 1168, 536, 407, 193, 225],
		volume: [26e3, 557e3, 255e3, 143e3, 95e3, 74e3],
		fees: [124, 2580, 1285, 693, 472, 373],
	},
	{
		label: "Nov 6, 2025",
		swaps: [64, 1232, 546, 418, 171, 236],
		volume: [29e3, 550e3, 244e3, 138e3, 101e3, 80e3],
		fees: [144, 2786, 1173, 691, 488, 406],
	},
	{
		label: "Nov 7, 2025",
		swaps: [64, 1146, 568, 418, 182, 171],
		volume: [32e3, 578e3, 286e3, 154e3, 106e3, 80e3],
		fees: [161, 2696, 1339, 727, 539, 386],
	},
	{
		label: "Nov 8, 2025",
		swaps: [54, 986, 471, 375, 161, 182],
		volume: [39e3, 709e3, 202e3, 164e3, 111e3, 80e3],
		fees: [192, 3377, 982, 788, 531, 392],
	},
	{
		label: "Nov 9, 2025",
		swaps: [0, 696, 321, 246, 107, 96],
		volume: [0, 393e3, 181e3, 139e3, 60e3, 58e3],
		fees: [0, 1987, 896, 705, 302, 296],
	},
];

const card = "rounded-lg border border-[#27272a] bg-[#09090b] shadow-sm";

const outlineButton =
	"flex h-10 items-center rounded-md border border-[#27272a] bg-[#09090b] font-medium text-sm";

const tabList =
	"inline-flex h-10 items-center rounded-md bg-[#27272a] p-1 text-[#a1a1aa]";

const tabTrigger =
	"inline-flex items-center rounded-sm px-3 py-1.5 font-medium text-sm";

const activeTab = "bg-[#09090b] text-[#fafafa] shadow-sm";

type StackedBarChartProps = {
	title: string;
	subtitle: string;
	series: "swaps" | "volume" | "fees";
	maxValue: number;
	ticks: string[];
};

function StackedBarChart({
	title,
	subtitle,
	series,
	maxValue,
	ticks,
}: StackedBarChartProps) {
	const yAxisWidthPx = Math.ceil(ticks[0].length * 6.4) + 4;
	const plotLeftPx = yAxisWidthPx + 5;
	const plotWidthPx = 1169 - plotLeftPx;
	const bandWidthPx = plotWidthPx / days.length;

	return (
		<section className="flex flex-col gap-4 border border-[#27272a] px-6 py-4">
			<div className="flex flex-col gap-1">
				<h3 className="font-semibold text-lg/[30px]">{title}</h3>
				<p className="text-[#a1a1aa] text-sm">{subtitle}</p>
			</div>
			<div className="relative mt-4 h-[300px] text-xs">
				<svg aria-hidden className="absolute inset-0 size-full fill-[#a1a1aa]">
					{ticks.map((tick, index) => (
						<g key={tick}>
							<line
								x1={plotLeftPx}
								x2={plotLeftPx + plotWidthPx}
								y1={5 + index * 65}
								y2={5 + index * 65}
								className="stroke-[#27272a]/50"
							/>
							<text
								x={plotLeftPx - 8}
								y={5 + index * 65}
								dy="0.355em"
								textAnchor="end"
							>
								{tick}
							</text>
						</g>
					))}
					{days.map((day, index) => (
						<text
							key={day.label}
							x={plotLeftPx + bandWidthPx * (index + 0.5)}
							y={273}
							dy="0.71em"
							textAnchor="middle"
						>
							{day.label}
						</text>
					))}
				</svg>
				<div
					className="absolute top-[5px] flex h-[260px]"
					style={{ left: plotLeftPx, width: plotWidthPx }}
				>
					{days.map((day) => (
						<div key={day.label} className="flex-1">
							<div className="mx-auto flex h-full w-4/5 flex-col-reverse">
								{day[series].map((value, index) => (
									<i
										key={chains[index].name}
										className={chains[index].className}
										style={{ height: `${(value / maxValue) * 100}%` }}
									/>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export function NotusDashboardScreen() {
	return (
		<div className="bg-[#09090b] font-[family-name:var(--font-inter)] text-[#fafafa] text-base subpixel-antialiased">
			<header className="flex justify-between border-[#27272a] border-b px-7 py-2">
				<div className="flex items-center">
					<Image
						src="/projects/work/notus-dashboard/notus-logo.svg"
						alt=""
						width={32}
						height={32}
					/>
					<div className="ml-4 flex items-center gap-2">
						{switchers.map((switcher) => (
							<div key={switcher} className="flex items-center gap-2">
								<span className="text-[#6a7282]">/</span>
								<span className="flex h-10 w-[200px] items-center justify-between px-4 font-medium text-sm">
									<span className="truncate">{switcher}</span>
									<ChevronsUpDown
										aria-hidden
										className="ml-2 size-4 shrink-0 opacity-50"
									/>
								</span>
							</div>
						))}
					</div>
				</div>
				<div className="flex items-center gap-2">
					<span className={cn(outlineButton, "w-10 justify-center")}>
						<Moon aria-hidden className="size-[1.2rem]" />
					</span>
					<span className={cn(outlineButton, "gap-2 px-4")}>
						Documentation
						<BookOpenText aria-hidden className="size-[1.2rem]" />
					</span>
					<span className="py-1">
						<span className="grid size-10 place-items-center rounded-full bg-[#33691c] font-light text-[22px] text-white">
							T
						</span>
					</span>
				</div>
			</header>
			<nav className="border-[#27272a] border-b px-7 py-2">
				<div className={tabList}>
					{projectTabs.map((tab, index) => (
						<span
							key={tab}
							className={cn(tabTrigger, index === 0 && activeTab)}
						>
							{tab}
						</span>
					))}
				</div>
			</nav>
			<main className="flex flex-col gap-6 px-7 pt-8 pb-10">
				<div>
					<h3 className="font-semibold text-2xl/8">Project Analytics</h3>
					<sub className="text-[#a1a1aa] text-sm/5">
						View transaction and wallet data
					</sub>
				</div>
				<div className="flex flex-col">
					<div className="flex items-center justify-between">
						<span className="flex h-10 w-[240px] items-center justify-between rounded-md border border-[#27272a] px-3 py-2 text-sm">
							Transactions
							<ChevronDown aria-hidden className="size-4 opacity-50" />
						</span>
						<div className="flex items-center gap-2">
							<div className="py-2">
								<div className={tabList}>
									{ranges.map((range, index) => (
										<span
											key={range}
											className={cn(tabTrigger, index === 0 && activeTab)}
										>
											{range}
										</span>
									))}
								</div>
							</div>
							<span className={cn(outlineButton, "px-4")}>
								<Wand aria-hidden className="mr-2 size-4" />
								<span className="text-xs">AI assistant</span>
							</span>
						</div>
					</div>
					<div className="grid gap-4">
						<div className="grid grid-cols-3 gap-4">
							{stats.map(({ title, value, Icon }) => (
								<div
									key={title}
									className={cn(card, "flex flex-col gap-4 px-6 py-4")}
								>
									<div className="flex gap-2 text-[#a1a1aa]">
										<Icon aria-hidden />
										<p className="font-semibold">{title}</p>
									</div>
									<h3 className="truncate font-bold text-2xl/9">{value}</h3>
								</div>
							))}
						</div>
						<StackedBarChart
							title="Swaps"
							subtitle="Amount of swaps made over a period of time"
							series="swaps"
							maxValue={3000}
							ticks={["3,000.00", "2,250.00", "1,500.00", "750.00", "0.00"]}
						/>
						<StackedBarChart
							title="Swaps Volume"
							subtitle="Volume of swaps made over a period of time"
							series="volume"
							maxValue={1_400_000}
							ticks={[
								"1,400,000.00",
								"1,050,000.00",
								"700,000.00",
								"350,000.00",
								"0.00",
							]}
						/>
						<StackedBarChart
							title="Collected Swap Fees"
							subtitle="Fees volume collected over a period of time"
							series="fees"
							maxValue={8000}
							ticks={["8,000.00", "6,000.00", "4,000.00", "2,000.00", "0.00"]}
						/>
					</div>
				</div>
			</main>
		</div>
	);
}
