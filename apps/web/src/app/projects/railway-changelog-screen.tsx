import { ArrowLeft, ChevronDown } from "lucide-react";
import { IBM_Plex_Serif } from "next/font/google";
import Image from "next/image";

const ibmPlexSerif = IBM_Plex_Serif({
	subsets: ["latin"],
	weight: "500",
});

const assetsPath = "/projects/work/railway-cli";

const navItems = ["Product", "Developers", "Enterprise", "Company"];

export function RailwayChangelogScreen() {
	return (
		<div className="bg-[#13111c] pb-16 text-white">
			<header className="flex h-[72px] items-center px-14">
				<Image
					src={`${assetsPath}/railway-logo.svg`}
					alt="Railway"
					width={112}
					height={24}
				/>
				<nav className="ml-[172px] flex items-center gap-10 text-[15px]">
					{navItems.map((item) => (
						<span key={item} className="flex items-center gap-1.5">
							{item}
							<ChevronDown aria-hidden className="size-3.5 text-white/60" />
						</span>
					))}
					<span>Pricing</span>
				</nav>
				<span className="ml-auto flex gap-10 text-[15px]">
					<span>Sign in</span>
					<span>Book a demo</span>
				</span>
			</header>
			<p className="mt-6 flex items-center gap-1.5 px-14 text-[#9d9cab] text-[16px]">
				<ArrowLeft aria-hidden className="size-3.5" />
				All Updates
			</p>
			<div className="mt-12 flex flex-col items-center">
				<span className="rounded-md border border-white/15 px-2.5 py-1 text-[#b3b2bf] text-[12px] tracking-[0.1em]">
					CHANGELOG
				</span>
				<h1
					className={`${ibmPlexSerif.className} mt-7 text-[48px] leading-[56px] tracking-[-0.96px]`}
				>
					Changelog #0292
				</h1>
				<p className="mt-9 flex gap-4 text-[#b3b2bf] text-[14px]">
					<span className="underline">Follow us on X</span>
					<span className="text-white/30">·</span>
					<span className="underline">RSS</span>
				</p>
				<p className="mt-[72px] text-[#9d9cab] text-[14px] tracking-[0.04em]">
					2026-05-29
				</p>
			</div>
			<article className="mx-auto mt-8 w-[704px] text-[#dcdce0] text-[18px] leading-[27px]">
				<p>
					This week, working with files and shells on Railway gets a lot more
					powerful. Volumes get full file management from the CLI with an
					interactive TUI browser for navigating, editing, and transferring
					files over SFTP. A volume browser has been{" "}
					<span className="text-[#a98fce] underline">
						one of the most requested features
					</span>{" "}
					on Central Station, and it's possible thanks to our{" "}
					<span className="text-[#a98fce] underline">
						recent move to standard SSH
					</span>{" "}
					(the browser uses SFTP under the hood).
				</p>
				<p className="mt-4">Let's get into it! 🚄</p>
				<h2 className="mt-16 font-medium text-[32px] text-white tracking-[-0.64px]">
					Manage volumes from the CLI
				</h2>
				<Image
					src={`${assetsPath}/volume-browse.webp`}
					alt="railway volume browse listing a Postgres volume"
					width={1600}
					height={900}
					className="mt-8 w-full rounded-xl"
				/>
				<p className="mt-4 text-center text-[#9d9cab] text-[14px]">
					Browse, edit, and transfer volume files from the terminal
				</p>
				<p className="mt-8">
					<Code>railway volume files</Code> brings full file management to
					volumes from the command line, with operations for listing, uploading,
					downloading, deleting, and renaming remote files and directories.
					Recursive directory transfers come with progress reporting and
					configurable concurrency, and every command supports{" "}
					<Code>--json</Code> output for use in scripts and agent workflows.
				</p>
				<p className="mt-4">
					Run <Code>railway volume browse</Code> to open an interactive TUI for
					navigating volume contents. The browser caches directories, prefetches
					in the background, preserves your cursor between hops, shows file
					sizes, confirms before destructive operations, and lets you open a
					file in your editor and save changes back without leaving the
					terminal.
				</p>
				<p className="mt-4">
					Massive thanks to community member{" "}
					<span className="text-[#a98fce] underline">Thalles Passos</span> for
					contributing this work. Update your CLI with{" "}
					<Code>railway update</Code> and let us know what you think on Central
					Station.
				</p>
			</article>
		</div>
	);
}

function Code({ children }: { children: React.ReactNode }) {
	return (
		<code className="rounded-md border border-[#a98fce]/20 bg-[#a98fce]/10 px-1.5 py-0.5 font-mono text-[#c4a5f0] text-[16px]">
			{children}
		</code>
	);
}
