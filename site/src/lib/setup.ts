import type { Locale } from "@/i18n/generated";

/** O que eu uso pra codar e não escrevi. As minhas skills vêm de `skills/` (ver `skills.ts`). */
export type Tool = {
	name: string;
	text: Record<Locale, string>;
	/** Quem fez. */
	by: string;
	/** Sem `url` = repositório privado: aparece só o nome e o que faz. */
	url?: string;
};

const github = "https://github.com";

export const daily: { label: Record<Locale, string>; tools: Tool[] }[] = [
	{
		label: { pt: "antes de codar", en: "before coding" },
		tools: [
			{
				name: "grill me",
				by: "mattpocock",
				url: `${github}/mattpocock/skills/tree/main/skills/productivity/grill-me`,
				text: {
					pt: "Me entrevista sobre o plano até não sobrar decisão em aberto.",
					en: "Interviews me about the plan until no decision is left open.",
				},
			},
			{
				name: "using-superpowers",
				by: "obra",
				url: `${github}/obra/superpowers`,
				text: {
					pt: "Faz o agente procurar a skill certa antes de responder qualquer coisa.",
					en: "Makes the agent look for the right skill before it answers anything.",
				},
			},
		],
	},
	{
		label: { pt: "contexto do projeto", en: "project context" },
		tools: [
			{
				name: "dox",
				by: "agent0ai",
				url: `${github}/agent0ai/dox`,
				text: {
					pt: "Uma árvore de `AGENTS.md`. O agente lê as regras da pasta antes de mexer nela e atualiza depois.",
					en: "A tree of `AGENTS.md` files. The agent reads a folder's rules before touching it and updates them after.",
				},
			},
			{
				name: "graphify",
				by: "Graphify-Labs",
				url: `${github}/Graphify-Labs/graphify`,
				text: {
					pt: "Transforma o projeto num grafo que o agente consulta pra achar como as partes se ligam.",
					en: "Turns the project into a graph the agent queries to find how the parts connect.",
				},
			},
		],
	},
	{
		label: { pt: "gastar menos token", en: "fewer tokens" },
		tools: [
			{
				name: "caveman",
				by: "JuliusBrussee",
				url: `${github}/JuliusBrussee/caveman`,
				text: {
					pt: "O agente responde curto e sem enrolação. Código e mensagem de erro continuam exatos.",
					en: "The agent answers short, with no filler. Code and error messages stay exact.",
				},
			},
			{
				name: "rtk",
				by: "rtk-ai",
				url: `${github}/rtk-ai/rtk`,
				text: {
					pt: "Um proxy de linha de comando que enxuga a saída dos comandos antes de ela chegar no agente.",
					en: "A command-line proxy that trims command output before it reaches the agent.",
				},
			},
		],
	},
	{
		label: { pt: "revisão", en: "review" },
		tools: [
			{
				name: "ponytail-review",
				by: "DietrichGebert",
				url: `${github}/DietrichGebert/ponytail/tree/main/skills/ponytail-review`,
				text: {
					pt: "Revisa a mudança como quem vai ser chamado quando ela quebrar. Primeiro se está certa e segura, só depois se está enxuta.",
					en: "Reviews a change like whoever gets paged when it breaks. Correct and safe come first, lean comes last.",
				},
			},
		],
	},
	{
		label: {
			pt: "começando agora, na altoogo",
			en: "starting now, at altoogo",
		},
		tools: [
			{
				name: "implementar",
				by: "Altoogo",
				text: {
					pt: "Leva uma mudança do pedido até a entrega, com revisão e teste de ponta a ponta.",
					en: "Takes a change from request to delivery, with a review and an end-to-end test.",
				},
			},
			{
				name: "revisar-e-testar",
				by: "Altoogo",
				text: {
					pt: "Chama o ponytail-review e testa cada rodada com o app aberto.",
					en: "Calls ponytail-review and tests every round with the app running.",
				},
			},
			{
				name: "gravar-video",
				by: "Altoogo",
				text: {
					pt: "Grava demonstração de sistema a 60 fps, com zoom, cursor e legenda.",
					en: "Records product demos at 60 fps, with zoom, cursor and captions.",
				},
			},
		],
	},
];

export const sometimes: Tool[] = [
	{
		name: "impeccable",
		by: "pbakaus",
		url: `${github}/pbakaus/impeccable`,
		text: {
			pt: "Desenhar, criticar e polir interface.",
			en: "Design, critique and polish an interface.",
		},
	},
	{
		name: "emil-design-eng",
		by: "emilkowalski",
		url: `${github}/emilkowalski/skills/tree/main/skills/emil-design-eng`,
		text: {
			pt: "Acabamento de componente e decisão de animação.",
			en: "Component polish and animation decisions.",
		},
	},
	{
		name: "apple-design",
		by: "emilkowalski",
		url: `${github}/emilkowalski/skills/tree/main/skills/apple-design`,
		text: {
			pt: "Gesto, mola e movimento no estilo da Apple.",
			en: "Gestures, springs and motion the Apple way.",
		},
	},
	{
		name: "animate",
		by: "emilkowalski",
		url: `${github}/emilkowalski/skills/tree/main/skills/animate`,
		text: {
			pt: "Criar uma animação do zero.",
			en: "Build an animation from scratch.",
		},
	},
	{
		name: "mobbin",
		by: "Mobbin",
		url: "https://docs.mobbin.com/mcp/introduction",
		text: {
			pt: "Buscar referência de tela em app de verdade.",
			en: "Find screen references from real apps.",
		},
	},
	{
		name: "coss",
		by: "cosscom",
		url: "https://coss.com/ui",
		text: {
			pt: "Usar os componentes do coss ui do jeito certo.",
			en: "Use coss ui components the right way.",
		},
	},
	{
		name: "better-writing",
		by: "jakubkrehel",
		url: `${github}/jakubkrehel/skills/tree/main/skills/better-writing`,
		text: {
			pt: "Revisar texto de botão, erro e tela vazia.",
			en: "Review button, error and empty state copy.",
		},
	},
	{
		name: "deslop",
		by: "cursor",
		url: `${github}/cursor/plugins/tree/main/cursor-team-kit/skills/deslop`,
		text: {
			pt: "Limpar do código o que tem cara de IA.",
			en: "Clean AI slop out of the code.",
		},
	},
	{
		name: "systematic-debugging",
		by: "obra",
		url: `${github}/obra/superpowers/tree/main/skills/systematic-debugging`,
		text: {
			pt: "Achar a causa do bug antes de corrigir.",
			en: "Find the cause of a bug before fixing it.",
		},
	},
	{
		name: "context7",
		by: "upstash",
		url: `${github}/upstash/context7`,
		text: {
			pt: "Ler a documentação atual de uma biblioteca.",
			en: "Read a library's current docs.",
		},
	},
];
