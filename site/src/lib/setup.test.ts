import { expect, test } from "bun:test";
import { daily, sometimes } from "./setup";

const all = [...daily.flatMap(({ tools }) => tools), ...sometimes];

test("cada ferramenta aparece uma vez só", () => {
	const names = all.map(({ name }) => name);
	expect(new Set(names).size).toBe(names.length);
});

test("só as da Altoogo ficam sem link", () => {
	for (const { by, url } of all) {
		if (by === "Altoogo") expect(url).toBeUndefined();
		else expect(url).toStartWith("https://");
	}
});
