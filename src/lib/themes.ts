export const themes = [
  { id: "light", label: "Day" },
  { id: "sepia", label: "Paper" },
  { id: "dark", label: "Night" },
  { id: "rose-pine-dawn", label: "Rosé Pine Dawn" },
  { id: "rose-pine", label: "Rosé Pine" },
] as const;

export type Theme = (typeof themes)[number]["id"];
