"use client";

import { cn } from "@thalles-me/ui/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logo from "./logo.svg";

const links = [
	{ href: "/", label: "Home" },
	{ href: "/projects", label: "Projects" },
	{ href: "/music", label: "Music" },
	{ href: "/setup", label: "Setup" },
	{ href: "/ai", label: "AI" },
] as const;

export type SiteNavProps = {
	children: React.ReactNode;
};

export function SiteNav({ children }: SiteNavProps) {
	const pathname = usePathname();

	return (
		<header className="sticky top-0 z-50 flex justify-center px-3 py-3.5">
			<nav className="flex items-center gap-0.5 rounded-full bg-card/90 p-1 shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.14),0_8px_24px_rgb(0_0_0/0.4)] backdrop-blur-xl backdrop-saturate-150 sm:gap-1 sm:p-1.5">
				<Link href="/" className="mr-1 shrink-0 rounded-full">
					<Image
						src={logo}
						alt="Thalles Passos"
						priority
						className="size-8 rounded-full shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.14)]"
					/>
				</Link>
				{links.map(({ href, label }) => (
					<Link
						key={href}
						href={href}
						aria-current={pathname === href ? "page" : undefined}
						className={cn(
							"rounded-full px-3 py-1.5 font-medium text-[13px] text-muted-foreground transition-colors hover:text-foreground sm:px-4 sm:text-sm",
							"aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground",
						)}
					>
						{label}
					</Link>
				))}
				{children}
			</nav>
		</header>
	);
}
