// Categories are a UI layer: the realm stores only the title, so the app
// infers the category from it. Any shared fix runs through the same contract.

export type Category = {
  key: string;
  label: string;
  example: string;
  blurb: string;
  words: string[];
};

export const categories: Category[] = [
  {
    key: "power",
    label: "Power",
    example: "New transformer for Ekpan Close",
    blurb: "Transformers, cables, poles and meters for a street or estate.",
    words: ["transformer", "power", "electric", "cable", "pole", "meter", "nepa", "kva"],
  },
  {
    key: "water",
    label: "Water",
    example: "Borehole and tank for Okumagba Layout",
    blurb: "Boreholes, pumps, tanks and pipes residents share.",
    words: ["borehole", "water", "pump", "tank", "well", "pipe"],
  },
  {
    key: "roads",
    label: "Roads",
    example: "Fix the drainage on Airport Road junction",
    blurb: "Potholes, drainage, culverts and street repairs.",
    words: ["road", "drain", "pothole", "culvert", "bridge", "street repair", "tarring"],
  },
  {
    key: "access",
    label: "Accessibility",
    example: "Wheelchair ramp for Ekpan Health Centre",
    blurb: "Ramps, rails and accessible toilets so disabled residents can get in.",
    words: ["ramp", "wheelchair", "accessib", "disab", "handrail", "rail", "lift", "elevator", "braille"],
  },
  {
    key: "security",
    label: "Security",
    example: "Solar street lights for Jakpa Road",
    blurb: "Gates, street lights and guard posts.",
    words: ["security", "gate", "street light", "solar light", "cctv", "guard"],
  },
];

const other: Category = { key: "other", label: "Shared fix", example: "", blurb: "", words: [] };

export function categoryOf(title: string): Category {
  const t = title.toLowerCase();
  // Accessibility first: "ramp for the clinic road" is about access, not roads.
  const order = ["access", "power", "water", "security", "roads"];
  for (const k of order) {
    const c = categories.find((x) => x.key === k)!;
    if (c.words.some((w) => t.includes(w))) return c;
  }
  return other;
}

export const categoryStyle: Record<string, string> = {
  power: "bg-amber-50 text-amber-800 ring-amber-200",
  water: "bg-sky-50 text-sky-800 ring-sky-200",
  roads: "bg-stone-100 text-stone-700 ring-stone-200",
  access: "bg-violet-50 text-violet-800 ring-violet-200",
  security: "bg-indigo-50 text-indigo-800 ring-indigo-200",
  other: "bg-neutral-50 text-neutral-700 ring-neutral-200",
};

export function CategoryIcon({ k, className = "h-4 w-4" }: { k: string; className?: string }) {
  const p = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (k) {
    case "power":
      return <svg {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>;
    case "water":
      return <svg {...p}><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /></svg>;
    case "roads":
      return <svg {...p}><path d="M5 21 9 3M19 21 15 3M12 6v2M12 11v2M12 16v2" /></svg>;
    case "access":
      return <svg {...p}><circle cx="11" cy="4" r="2" /><path d="M11 7v6h5l2 6M11 10h4" /><path d="M8 11a6 6 0 1 0 7.5 7.5" /></svg>;
    case "security":
      return <svg {...p}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /></svg>;
    default:
      return <svg {...p}><path d="M12 3v18M5 8l7-5 7 5M6 21h12" /></svg>;
  }
}
