import { cn } from "@thalles-me/ui/lib/utils";
import {
	Award,
	Boxes,
	ChevronDown,
	House,
	Mail,
	Map as MapIcon,
	PenLine,
	Phone,
	Search,
	TreePalm,
} from "lucide-react";
import { Figtree } from "next/font/google";
import Image from "next/image";

const figtree = Figtree({
	variable: "--font-figtree",
	subsets: ["latin"],
	weight: ["300", "600"],
});

const assetsPath = "/projects/work/rede-de-planejamento";

const navItems = [
	{ label: "Rede de Planejamento", className: "bg-[#e8f7fc1a] text-[#21ade4]" },
	{ label: "Espaços Públicos", className: "bg-[#e8f7f01a] text-[#44c182]" },
	{ label: "Mobilidade", className: "bg-[#fdeeed1a] text-[#ec6d64]" },
	{
		label: "Equipamentos Comunitários",
		className: "bg-[#fef1e71a] text-[#f5841f]",
	},
	{ label: "Plano Diretor", className: "bg-[#e8f7fc1a] text-[#21ade4]" },
	{ label: "Gestão Territorial", className: "bg-[#f5f0fa1a] text-[#c2a3e0]" },
	{
		label: "Participação e Gestão",
		className: "bg-[#fffae61a] text-[#fed110]",
	},
	{ label: "Meio Ambiente", className: "bg-[#f9fbee1a] text-[#7f9220]" },
];

const services = [
	{
		title: "Floripa Para Todos",
		description: "Programa de Desenvolvimento Urbano de Florianópolis",
		Icon: House,
	},
	{
		title: "Floripa Regular",
		description: "Programa de Regularização Fundiária de Florianópolis",
		Icon: House,
	},
	{
		title: "Consulta de Viabilidade para Instalação",
		description:
			"GeoPortal - Consulta de Viabilidade para Instalação Automatizada",
		Icon: MapIcon,
	},
	{
		title: "Consulta para Fins de Construção",
		description: "GeoPortal - Consulta Automatizada para Fins de Construção",
		Icon: MapIcon,
	},
	{
		title: "Consulta Ambiental",
		description: "GeoPortal - Consulta Ambiental Automatizada",
		Icon: MapIcon,
	},
	{
		title: "Floripa em Números Indicadores",
		description:
			"Acompanhe o desempenho das principais políticas públicas de Florianópolis",
		Icon: Award,
	},
	{
		title: "Certidão de Endereço",
		description: "GeoPortal - Certidão de Endereço",
		Icon: MapIcon,
	},
	{
		title: "Certidão de Confrontantes",
		description: "GeoPortal - Certidão de Confrontantes",
		Icon: MapIcon,
	},
	{
		title: "Guia de Desenho Urbano",
		description: "Conjunto de guias e orientações de desenho urbano",
		Icon: PenLine,
	},
	{
		title: "Repositório",
		description: "Repositório de documentos da REPLAN",
		Icon: Boxes,
	},
	{
		title: "INs - FLORAM",
		description: "Instruções Normativas da Fundação Municipal do Meio Ambiente",
		Icon: TreePalm,
	},
];

const footerLogos = [
	{ name: "Prefeitura de Florianópolis", file: "prefeitura-logo", width: 174 },
	{
		name: "Rede de Espaços Públicos",
		file: "rede-espacos-publicos-logo",
		width: 108,
	},
	{ name: "Rede de Mobilidade", file: "rede-mobilidade-logo", width: 109 },
	{
		name: "Rede de Equipamentos Comunitários",
		file: "rede-equipamentos-comunitarios-logo",
		width: 151,
	},
];

const socials = ["instagram", "twitter", "youtube"];

type Booklet = {
	title: string;
	summary: string;
	imageFile: string;
};

type SpotlightProps = {
	badgeLogo: { file: string; width: number };
	badgeLabel: string;
	title: string;
	description: string;
	tabs: string[];
	booklets: Booklet[];
	panelClassName: string;
	badgeClassName: string;
	arrowClassName: string;
	titleClassName: string;
	descriptionClassName: string;
	children?: React.ReactNode;
};

function Spotlight({
	badgeLogo,
	badgeLabel,
	title,
	description,
	tabs,
	booklets,
	panelClassName,
	badgeClassName,
	arrowClassName,
	titleClassName,
	descriptionClassName,
	children,
}: SpotlightProps) {
	return (
		<section className="relative grid h-[700px] grid-cols-2">
			<div
				className={cn(
					"flex flex-col justify-center gap-6 pr-[104px] pl-8",
					panelClassName,
				)}
			>
				<span
					className={cn(
						"relative flex h-[59px] w-max items-center gap-4 rounded-l-sm pr-1 pl-[15px]",
						badgeClassName,
					)}
				>
					<svg
						aria-hidden
						viewBox="0 0 28 59"
						className={cn(
							"absolute top-0 -right-[27px] h-[59px] w-7",
							arrowClassName,
						)}
					>
						<path d="M0 59H6.513C7.842 59 9.084 58.34 9.828 57.239L27.05 31.739C27.964 30.386 27.964 28.614 27.05 27.261L9.828 1.761C9.084 0.66 7.842 0 6.513 0L0 0V59Z" />
					</svg>
					<Image
						src={`${assetsPath}/${badgeLogo.file}`}
						alt=""
						width={badgeLogo.width}
						height={37}
						className="h-[37.42px] w-auto"
					/>
					<i className="h-5 w-px bg-white" />
					<span className="font-medium text-base text-white uppercase leading-6">
						{badgeLabel}
					</span>
				</span>
				<h2
					className={cn(
						"font-(family-name:--font-figtree) pb-2 font-semibold text-[54px] leading-12 tracking-[-0.04em]",
						titleClassName,
					)}
				>
					{title}
				</h2>
				<p className={cn("text-sm leading-6", descriptionClassName)}>
					{description}
				</p>
				{children}
			</div>
			<div className="pt-12 pr-8 pl-12">
				<div className="flex w-fit py-1">
					{tabs.map((tab, index) => (
						<span
							key={tab}
							className={cn(
								"flex h-10 items-center rounded-sm px-3 font-medium text-[#64748b] text-sm",
								index === 0 && "bg-[#f1f5f9] text-[#1e293b] shadow-xs",
							)}
						>
							{tab}
						</span>
					))}
				</div>
				<p className="mt-10 font-medium text-[#64748b] text-xs uppercase leading-5 tracking-[-0.3px]">
					Em destaque
				</p>
				<ul className="mt-4 rounded-sm border border-[#e2e8f0]">
					{booklets.map(({ title, summary, imageFile }) => (
						<li
							key={title}
							className="flex items-center gap-4 border-[#e2e8f0] border-t py-4 pr-2 pl-4 first:border-t-0"
						>
							<Image
								src={`${assetsPath}/${imageFile}.webp`}
								alt=""
								width={64}
								height={64}
								className="size-16 rounded-sm border border-[#e2e8f0] object-cover"
							/>
							<span className="flex min-w-0 flex-1 flex-col text-sm leading-6">
								<span className="font-medium text-[#1e293b] tracking-[-0.35px]">
									{title}
								</span>
								{summary && (
									<span className="truncate text-[#64748b]">{summary}</span>
								)}
							</span>
							<span className="flex h-10 items-center px-4 font-medium text-[#020817] text-sm">
								Ver caderno/cartilha
							</span>
						</li>
					))}
				</ul>
				<span className="mx-auto mt-10 flex h-10 w-fit items-center rounded-md border border-[#e2e8f0] px-4 font-medium text-[#020817] text-sm">
					Ver todos
				</span>
			</div>
		</section>
	);
}

export function RedeDePlanejamentoScreen() {
	return (
		<div
			className={cn(
				figtree.variable,
				"overflow-hidden bg-white font-[family-name:var(--font-inter)] text-[#020817]",
			)}
		>
			<header className="bg-[#00092a]">
				<div className="flex h-[76px] items-center justify-between pr-8 pl-8">
					<Image
						src={`${assetsPath}/prefeitura-rede-de-planejamento-logo.webp`}
						alt="Prefeitura de Florianópolis, Rede de Planejamento"
						width={358}
						height={44}
					/>
					<span className="flex h-10 w-[120px] items-center justify-between px-4 font-medium text-sm text-white">
						<Image
							src={`${assetsPath}/brazil-flag.svg`}
							alt=""
							width={19}
							height={14}
						/>
						PT-BR
						<ChevronDown aria-hidden className="size-4" strokeWidth={1} />
					</span>
				</div>
				<nav className="flex h-[68px] items-center justify-center gap-2">
					{navItems.map(({ label, className }) => (
						<span
							key={label}
							className={cn(
								"flex h-10 items-center gap-1 rounded-md px-3 font-medium text-xs leading-5 tracking-[-0.16px]",
								className,
							)}
						>
							{label}
							<ChevronDown aria-hidden className="size-4" strokeWidth={1} />
						</span>
					))}
				</nav>
			</header>
			<section className="relative h-[630px] bg-[#00092a]">
				<Image
					src={`${assetsPath}/hero.webp`}
					alt=""
					fill
					sizes="920px"
					className="object-cover opacity-40"
				/>
				<i className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-[#00092a] to-[#00092a00]" />
				<div className="relative mx-auto w-[785px] pt-[205px]">
					<h1 className="font-(family-name:--font-figtree) flex flex-col items-center text-white">
						<span className="font-light text-[32px] leading-12 tracking-[-0.384px]">
							Bem vindo a
						</span>
						<span className="font-semibold text-[60px] leading-12 tracking-[-0.04em]">
							Rede de Planejamento
						</span>
					</h1>
					<div className="relative mt-6 h-14 rounded-md bg-white/40 backdrop-blur-[10.5px]">
						<Search
							aria-hidden
							className="absolute top-4 left-[18px] size-6 text-white"
						/>
						<span className="absolute top-3.5 left-[54px] text-lg text-white leading-7">
							O que você procura?
						</span>
						<span className="absolute top-2 right-3 flex h-10 items-center rounded-md bg-white px-3 font-medium text-[#0f172a] text-sm">
							Pesquisar
						</span>
					</div>
				</div>
			</section>
			<section className="bg-[#f8fafc] px-8 py-14">
				<ul className="grid grid-cols-6 gap-8">
					{services.map(({ title, description, Icon }) => (
						<li
							key={title}
							className="flex flex-col items-center gap-2 rounded-md border border-[#f1f5f9] bg-[#f1f5f9] p-4 text-center"
						>
							<Icon aria-hidden className="size-6 text-[#1e293b]" />
							<span className="font-(family-name:--font-figtree) font-semibold text-[#1e293b] text-sm leading-6 tracking-[-0.9px]">
								{title}
							</span>
							<span className="text-[#64748b] text-sm leading-6">
								{description}
							</span>
						</li>
					))}
				</ul>
			</section>
			<Spotlight
				badgeLogo={{ file: "cadastro-habitacional-logo.webp", width: 87 }}
				badgeLabel="Cadastro Habitacional Social Online"
				title="Habitação Social"
				description="Faça parte do Cadastro Habitacional Social Online! O processo é simples e você dá  o primeiro passo para o município cadastrar a demanda por habitação popular e planejar suas habitações."
				tabs={["Cadernos/Cartilhas"]}
				booklets={[
					{
						title: "Plano Municipal de Habitação de Interesse Social",
						summary: "",
						imageFile: "habitacao-interesse-social",
					},
					{
						title: "Caderno de Soluções Habitacionais",
						summary: "Este caderno foi realizado com a...",
						imageFile: "caderno-solucoes-habitacionais",
					},
				]}
				panelClassName="bg-[#fef1f6]"
				badgeClassName="bg-[#eb4286]"
				arrowClassName="fill-[#eb4286]"
				titleClassName="text-[#eb4286]"
				descriptionClassName="text-[#cb165e]"
			/>
			<Spotlight
				badgeLogo={{ file: "plano-diretor-logo.svg", width: 76 }}
				badgeLabel="Planos"
				title="Plano Diretor"
				description="O Plano Diretor é um instrumento fundamental na gestão do desenvolvimento urbano de uma cidade ou região. Ele estabelece diretrizes e políticas para orientar o crescimento e a ocupação do espaço urbano. Além disso, o Plano Diretor visa promover a equidade social, a sustentabilidade ambiental e o bem-estar da comunidade, garantindo que o desenvolvimento seja planejado de forma a atender às necessidades atuais e futuras da população."
				tabs={["Cadernos/Cartilhas", "Serviços", "Planos", "Incentivos"]}
				booklets={[
					{
						title: "Plano Diretor - Cartilha Explicativa",
						summary:
							"Para orientar os cidadãos a navegarem pelo amplo leque de regras",
						imageFile: "cartilha-plano-diretor",
					},
					{
						title: "Cartilha de Aplicação Geral dos Incentivos",
						summary: "Esta cartilha busca elucidar os critérios de aplicação",
						imageFile: "cartilha-incentivos",
					},
					{
						title: "Cartilha de Incentivo à Habitação de Interesse Social",
						summary: "Esta cartilha busca elucidar os critérios de aplicação",
						imageFile: "cartilha-habitacao",
					},
					{
						title: "Cartilha de conservação das Igrejas",
						summary: "Cartilha de conservação das Igrejas",
						imageFile: "cartilha-igrejas",
					},
				]}
				panelClassName="bg-white"
				badgeClassName="bg-[#21ade4]"
				arrowClassName="fill-[#21ade4]"
				titleClassName="text-[#21ade4]"
				descriptionClassName="text-[#21ade4]"
			>
				<Image
					src={`${assetsPath}/plano-diretor-skyline.svg`}
					alt=""
					width={393}
					height={114}
					className="absolute bottom-0 -left-20"
				/>
			</Spotlight>
			<footer>
				<i className="block h-8 bg-[#1e3465]" />
				<div className="flex h-[123px] items-center justify-between border-[#1e3465] border-b-[3px] px-8">
					<span className="flex items-center gap-6">
						{footerLogos.map(({ name, file, width }) => (
							<Image
								key={file}
								src={`${assetsPath}/${file}.webp`}
								alt={name}
								width={width}
								height={40}
							/>
						))}
					</span>
					<span className="flex flex-col gap-2 text-[#64748b] text-sm">
						Realização:
						<Image
							src={`${assetsPath}/smartlab-logo.svg`}
							alt="smartLAB Floripa"
							width={106}
							height={38}
						/>
					</span>
				</div>
				<div className="grid grid-cols-[462px_1fr_auto] px-8 pt-[53px] pb-14 text-sm">
					<div className="flex flex-col gap-6">
						<span className="flex gap-4">
							{socials.map((social) => (
								<span
									key={social}
									className="rounded-md border border-[#e2e8f0] p-2"
								>
									<Image
										src={`${assetsPath}/${social}.svg`}
										alt=""
										width={16}
										height={16}
									/>
								</span>
							))}
						</span>
						<span className="text-[#6b7280]">
							© 2024 REPLAN - Prefeitura de Florianópolis.
						</span>
					</div>
					<div className="flex flex-col gap-3">
						<span className="font-semibold">Contato</span>
						<span className="flex items-center gap-4">
							<Phone aria-hidden className="size-6" />
							(48) 3113-1656
						</span>
						<span className="flex items-center gap-4">
							<Mail aria-hidden className="size-6" />
							redeplanejamento@floripa.sc.gov.br
						</span>
					</div>
					<div className="flex flex-col gap-1">
						<span className="mb-3 font-semibold">Endereço</span>
						<span>Prefeitura de Florianópolis</span>
						<span>Av. Osmar Cunha, 77</span>
						<span>SC - Centro, Florianópolis CEP: 88015-100</span>
					</div>
				</div>
				<div className="flex h-9 items-center gap-6 bg-[#00092a] px-8 font-medium text-[#cbd5e1] text-xs">
					<span>Preferência de Cookies</span>
					<span>Mapa do site</span>
				</div>
			</footer>
		</div>
	);
}
