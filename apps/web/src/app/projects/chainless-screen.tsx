import { cn } from "@thalles-me/ui/lib/utils";
import { IBM_Plex_Sans } from "next/font/google";
import Image from "next/image";

const ibmPlexSans = IBM_Plex_Sans({
	weight: ["400", "700"],
	subsets: ["latin"],
});

const assets = "/projects/work/chainless";

const balances = [
	{
		name: "Dólar (USDC)",
		logoSrc: `${assets}/dolar-usdc.svg`,
		amount: "$412,50",
	},
	{
		name: "Real (BRZ)",
		logoSrc: `${assets}/real-brz.svg`,
		amount: "R$3.200,10",
	},
];

const actions = [
	{ label: "Pix", iconSrc: `${assets}/pix.svg`, iconClassName: "" },
	{ label: "Receber", iconSrc: `${assets}/arrow-down.svg`, iconClassName: "" },
	{
		label: "Enviar",
		iconSrc: `${assets}/arrow-down.svg`,
		iconClassName: "rotate-[225deg]",
	},
	{
		label: "Converter",
		iconSrc: `${assets}/exchange.svg`,
		iconClassName: "rotate-90",
	},
	{
		label: "Pools",
		iconSrc: `${assets}/liquidity-pool.svg`,
		iconClassName: "",
	},
];

const marketSorts = [
	{ label: "Market Cap", isActive: true },
	{ label: "Melhor desempenho (24h)", isActive: false },
	{ label: "Pior desempenho (24h)", isActive: false },
];

const markets = [
	{
		name: "Bitcoin",
		symbol: "BTC",
		logoSrc: `${assets}/bitcoin.webp`,
		price: "R$438.929,00",
		change: "+2,79%",
		isUp: true,
	},
	{
		name: "Ethereum",
		symbol: "ETH",
		logoSrc: `${assets}/ethereum.webp`,
		price: "R$13.239,75",
		change: "+5,36%",
		isUp: true,
	},
	{
		name: "Tether",
		symbol: "USDT",
		logoSrc: `${assets}/tether.webp`,
		price: "R$5,46",
		change: "-0,50%",
		isUp: false,
	},
	{
		name: "BNB",
		symbol: "BNB",
		logoSrc: `${assets}/bnb.webp`,
		price: "R$3.924,97",
		change: "+2,09%",
		isUp: true,
	},
	{
		name: "XRP",
		symbol: "XRP",
		logoSrc: `${assets}/ripple.webp`,
		price: "R$7,14",
		change: "+1,63%",
		isUp: true,
	},
];

const tabs = [
	{ label: "Início", iconSrc: `${assets}/tab-home.png`, isActive: true },
	{
		label: "Portfólio",
		iconSrc: `${assets}/tab-portfolio.png`,
		isActive: false,
	},
	{ label: "Explorar", iconSrc: `${assets}/tab-explore.png`, isActive: false },
	{ label: "Pools", iconSrc: `${assets}/tab-pools.png`, isActive: false },
];

const noScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

export function ChainlessScreen() {
	return (
		<div
			className={cn(
				"relative flex h-full flex-col bg-[#ffcc33] text-white",
				ibmPlexSans.className,
			)}
		>
			<header className="flex items-center gap-3 px-4 pt-[75px] pb-4">
				<Image
					src={`${assets}/avatar.svg`}
					alt=""
					width={40}
					height={40}
					className="mr-auto size-10"
				/>
				<Image src={`${assets}/eye.svg`} alt="" width={32} height={32} />
				<span className="grid size-8 place-items-center">
					<span className="grid size-6 place-items-center rounded-full border-[#070808] border-[1.5px] font-bold text-[#070808] text-[9.23px]">
						R$
					</span>
				</span>
				<Image
					src={`${assets}/help-circle.svg`}
					alt=""
					width={32}
					height={32}
				/>
			</header>
			<div
				className={cn(
					"min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none",
					noScrollbar,
				)}
			>
				<div className="flex min-h-full flex-col gap-4">
					<div className="mx-4 flex flex-col gap-4 text-[#070808]">
						<p className="font-bold text-[18px] leading-[22px]">Olá, Mariana</p>
						<div className="flex items-center justify-between">
							<div className="flex flex-col gap-1">
								<p className="font-bold text-[14px] leading-[16.8px]">
									Meu patrimônio
								</p>
								<p className="font-bold text-[32px] leading-[38.4px]">
									R$12.384,27
								</p>
								<p className="flex items-center gap-[5px] text-[14px] leading-[18px]">
									<span className="text-[#008557]">R$184,32</span>
									<span className="text-[#008557]">(+1,51%)</span>
									<span className="font-bold text-black">|</span>
									<span className="font-bold text-black">24h</span>
								</p>
							</div>
							<Image
								src={`${assets}/chevron-right-dark.svg`}
								alt=""
								width={24}
								height={25}
							/>
						</div>
					</div>
					<div className="flex flex-1 flex-col gap-8 rounded-t-2xl bg-[#070808] pt-6 pb-[161px]">
						<section className="flex flex-col gap-4">
							<h2 className="px-4 font-bold text-[18px] leading-[21.6px]">
								Saldo para investir
							</h2>
							<div className="flex flex-col gap-6">
								<div
									className={cn("flex gap-4 overflow-x-auto px-4", noScrollbar)}
								>
									{balances.map(({ name, logoSrc, amount }) => (
										<div
											key={name}
											className="flex h-[104px] w-[200px] shrink-0 flex-col justify-between rounded bg-[#1f2224] px-4 pt-2 pb-4"
										>
											<span className="flex items-center justify-between gap-2">
												<span className="flex items-center gap-2 text-[#c1c4c6] text-[14px] leading-[18px]">
													<Image src={logoSrc} alt="" width={20} height={20} />
													{name}
												</span>
												<span className="relative left-[11px] grid size-10 place-items-center">
													<Image
														src={`${assets}/info-circle.svg`}
														alt=""
														width={20}
														height={20}
													/>
												</span>
											</span>
											<span className="font-bold text-[24px] leading-[28.8px]">
												{amount}
											</span>
										</div>
									))}
								</div>
								<div
									className={cn(
										"flex min-w-full justify-between gap-4 overflow-x-auto px-4",
										noScrollbar,
									)}
								>
									{actions.map(({ label, iconSrc, iconClassName }) => (
										<button
											key={label}
											type="button"
											className="flex min-w-16 max-w-[85px] shrink-0 flex-col items-center gap-2 text-[14px] leading-[18px]"
										>
											<span className="grid size-16 place-items-center rounded-full bg-[#1f2224]">
												<Image
													src={iconSrc}
													alt=""
													width={32}
													height={32}
													className={iconClassName}
												/>
											</span>
											{label}
										</button>
									))}
								</div>
							</div>
						</section>
						<hr className="h-px border-0 bg-[#2f3133]" />
						<div className="flex h-[114px] flex-col gap-2">
							<div className="flex-1 px-4">
								<div className="flex h-full items-center rounded bg-[#1f2224] pr-3">
									<Image
										src={`${assets}/invite-banner.webp`}
										alt=""
										width={65}
										height={98}
										className="h-full w-[65px] rounded-l"
									/>
									<span className="flex flex-1 flex-col gap-1 px-4">
										<span className="font-bold text-[16px] leading-6">
											Convide seus amigos
										</span>
										<span className="text-[#c1c4c6] text-[14px] leading-[21px]">
											Ganhe 30% das taxas de cada swap que eles fizerem.
										</span>
									</span>
									<Image
										src={`${assets}/chevron-right-brand.svg`}
										alt=""
										width={32}
										height={32}
									/>
								</div>
							</div>
							<div className="flex justify-center gap-2">
								<i className="size-2 rounded-full bg-[#ffcc33]" />
								<i className="size-2 rounded-full bg-[#2f3133]" />
								<i className="size-2 rounded-full bg-[#2f3133]" />
							</div>
						</div>
						<hr className="h-px border-0 bg-[#2f3133]" />
						<section className="mx-4 flex flex-col gap-4">
							<div className="flex items-center justify-between gap-4">
								<h2 className="font-bold text-[18px] leading-[21.6px]">
									Dados do mercado
								</h2>
								<span className="text-[#ffcc33] text-[14px] leading-[18px]">
									Ver todas
								</span>
							</div>
							<div className={cn("flex gap-2 overflow-x-auto", noScrollbar)}>
								{marketSorts.map(({ label, isActive }) => (
									<button
										key={label}
										type="button"
										className={cn(
											"shrink-0 rounded bg-[#2f3133] px-4 py-2 text-[14px] leading-[18px]",
											isActive && "text-[#ffcc33]",
										)}
									>
										{label}
									</button>
								))}
							</div>
							<ul className="flex flex-col gap-0.5">
								{markets.map(
									({ name, symbol, logoSrc, price, change, isUp }) => (
										<li
											key={symbol}
											className="flex items-center justify-between bg-[#1f2224] p-4 first:rounded-t last:rounded-b"
										>
											<span className="flex gap-3">
												<Image
													src={logoSrc}
													alt=""
													width={40}
													height={40}
													className="size-10 rounded-full bg-white"
												/>
												<span className="flex flex-col gap-2">
													<span className="font-bold text-[14px] leading-[18px]">
														{name}
													</span>
													<span className="text-[#c1c4c6] text-[12px] leading-4">
														{symbol}
													</span>
												</span>
											</span>
											<span className="flex flex-col items-end gap-2">
												<span className="font-bold text-[14px] leading-[18px]">
													{price}
												</span>
												<span className="flex gap-1 text-[12px] leading-4">
													<span
														className={cn(
															"font-bold",
															isUp ? "text-[#51c285]" : "text-[#ff9175]",
														)}
													>
														{change}
													</span>
													<span className="text-[#c1c4c6]">24h</span>
												</span>
											</span>
										</li>
									),
								)}
							</ul>
						</section>
					</div>
				</div>
			</div>
			<nav className="absolute inset-x-0 bottom-0 flex gap-1 border-[#2f3133] border-t bg-black/70 px-4 pt-2 pb-[42px] backdrop-blur-xl">
				{tabs.map(({ label, iconSrc, isActive }) => (
					<button
						key={label}
						type="button"
						className={cn(
							"flex flex-1 flex-col items-center gap-1 py-2 text-[12px] leading-[15.6px]",
							isActive ? "font-bold text-[#ffcc33]" : "text-[#c1c4c6]",
						)}
					>
						<Image src={iconSrc} alt="" width={24} height={24} />
						{label}
					</button>
				))}
			</nav>
		</div>
	);
}
