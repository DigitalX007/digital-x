/**
 * Resolves src/data/tools.ts into renderable icons. Build-time only (used by prerendered
 * Astro components), so simple-icons never reaches the browser or the Worker.
 */
import * as simpleIcons from 'simple-icons';
import { toolGroups, toolsSection, type Tool } from '@/data/tools';

type SimpleIcon = { title: string; slug: string; hex: string; path: string };

/** How the logo is colored so it stays visible on both themes. */
export type ToolTone =
  | 'brand' // logo in its brand color on a neutral badge
  | 'mono' // near-black brand color: logo uses the theme text color instead
  | 'filled'; // very light brand color: brand-colored badge with a dark logo

export interface ResolvedTool extends Tool {
  slug: string;
  path: string;
  /** Brand color from simple-icons (data, not a theme color) */
  color: string;
  tone: ToolTone;
  group: string;
}

function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function resolve(tool: Tool, group: string): ResolvedTool {
  const icon = (simpleIcons as unknown as Record<string, SimpleIcon | undefined>)[tool.icon];
  if (!icon) throw new Error(`src/data/tools.ts: "${tool.icon}" (${tool.name}) is not a simple-icons export`);
  const lum = luminance(icon.hex);
  return {
    ...tool,
    slug: icon.slug,
    path: icon.path,
    color: `#${icon.hex}`,
    tone: lum < 0.06 ? 'mono' : lum > 0.55 ? 'filled' : 'brand',
    group,
  };
}

export const resolvedGroups = toolGroups.map((g) => ({ ...g, tools: g.tools.map((t) => resolve(t, g.title)) }));

/** Every tool once (first occurrence wins), in data order. */
export const allTools: ResolvedTool[] = [
  ...new Map(resolvedGroups.flatMap((g) => g.tools).map((t) => [t.slug, t])).values(),
];

/** The marquee rows from `toolsSection.rows`: each row's groups in order, every tool once. */
export const marqueeRows = toolsSection.rows.map((row) => ({
  label: row.label,
  tools: [
    ...new Map(
      resolvedGroups
        .filter((g) => row.groups.includes(g.id))
        .flatMap((g) => g.tools)
        .map((t) => [t.slug, t]),
    ).values(),
  ],
}));
