import { pt } from "@/content/pt";

import { formatTemplate } from "./format-template";
import { splitIntoColumns } from "./split-columns";

const total = (groups: { items: readonly unknown[] }[]) =>
  groups.reduce((sum, group) => sum + group.items.length, 0);

describe("splitIntoColumns", () => {
  it("divide as 14 tecnologias em 7 + 7 sem quebrar grupos", () => {
    const [first, second] = splitIntoColumns(pt.technologies.groups);
    expect(total(first)).toBe(7);
    expect(total(second)).toBe(7);
    expect(first.length + second.length).toBe(pt.technologies.groups.length);
  });

  it("a primeira coluna começa pelo primeiro grupo e cada coluna mantém a ordem original", () => {
    const groups = pt.technologies.groups;
    const [first, second] = splitIntoColumns(groups);
    expect(first[0]).toBe(groups[0]);
    for (const column of [first, second]) {
      const indexes = column.map((group) => groups.indexOf(group));
      expect(indexes).toEqual([...indexes].sort((a, b) => a - b));
    }
  });

  it("funciona com um único grupo", () => {
    const [first, second] = splitIntoColumns([{ items: [1, 2] }]);
    expect(first).toHaveLength(1);
    expect(second).toHaveLength(0);
  });
});

describe("formatTemplate", () => {
  it("substitui marcadores e mantém os desconhecidos", () => {
    expect(formatTemplate("{count} em {groups} ({x})", { count: 14, groups: 5 })).toBe(
      "14 em 5 ({x})",
    );
  });
});
