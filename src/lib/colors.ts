const MAP: Record<string, string> = {
  Ecru: "#e8e0d0", Black: "#151515", Charcoal: "#3a3a3a", Navy: "#1f2a44",
  Stone: "#bdb5a6", Camel: "#b48a5a", Olive: "#5b5e3c", White: "#f4f1ea",
  Sage: "#9aa58c", Rust: "#9a4a2b", Oat: "#d8ccb5", Burgundy: "#5a1f2b",
  Sand: "#d9ccb4", Grey: "#8c8c8c", Tan: "#a47c52", Indigo: "#2c3a5e",
};
export const colorHex = (name: string) => MAP[name] ?? "#bdb5a6";
