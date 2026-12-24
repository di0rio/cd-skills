import { ArrowUpRightIcon, LockIcon } from "lucide-react";
import type { Locale } from "@/i18n/generated";
import type { Tool } from "@/lib/setup";
import { cn } from "@/lib/utils";
import { Rich } from "./rich";

/** Uma ferramenta do setup. Com link, a linha inteira é clicável; a privada mostra só o cadeado. */
export function ToolRow({
	tool: { name, by, url, text },
	locale,
	privateLabel,
	compact = false,
}: {
	tool: Tool;
	locale: Locale;
	privateLabel: string;
	compact?: boolean;
}) {
	// Na lista de todo dia o grupo já é h3; na de vez em quando não há grupo.
	const Name = compact ? "h3" : "h4";
	return (
		<li
			className={cn(
				"relative border-b outline-offset-[-2px] outline-ring has-[a:focus-visible]:outline-2",
				url && "row",
				compact ? "border-r p-5" : "py-6 last:border-b-0",
			)}
		>
			{url && (
				<span
					aria-hidden="true"
					className="row-line absolute inset-x-0 -top-px h-px bg-brand"
				/>
			)}
			<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
				<Name
					className={cn(
						"font-bold font-mono tracking-[-0.03em] [overflow-wrap:anywhere]",
						compact ? "text-lg" : "text-xl sm:text-2xl",
					)}
				>
					{url ? (
						<a className="outline-none after:absolute after:inset-0" href={url}>
							{name}
						</a>
					) : (
						name
					)}
				</Name>
				<p className="flex items-center gap-1.5 font-mono text-muted-foreground text-xs">
					{url ? by : privateLabel}
					{url ? (
						<ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
					) : (
						<LockIcon aria-hidden="true" className="size-3" />
					)}
				</p>
			</div>
			<p
				className={cn(
					"mt-2 text-muted-foreground",
					!compact && "max-w-[56ch] sm:text-lg",
				)}
			>
				<Rich text={text[locale]} />
			</p>
		</li>
	);
}
