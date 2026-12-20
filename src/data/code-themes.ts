import { themes as prismThemes, type PrismTheme, type PrismThemeEntry } from 'prism-react-renderer';

/** A code theme with every token style passed through `fix`. */
function restyle(theme: PrismTheme, fix: (style: PrismThemeEntry) => PrismThemeEntry): PrismTheme {
  return { ...theme, styles: theme.styles.map((s) => ({ ...s, style: fix(s.style) })) };
}

// The code themes, with every token colour that fell under WCAG AA on its own code background darkened
// within its hue to 4.6:1 or more (contrast sweep, 2026-10-31). Light, GitHub on #f6f8fa: comments
// 2.71:1, strings 4.32:1, numbers and properties 2.58:1, at-rules and attribute names 2.69:1,
// functions 4.30:1, and namespaces dimmed to 0.7 opacity 4.48:1. Dark, Dracula on #282a36: comments
// 3.03:1; its other colours pass.
const LIGHT_CODE_COLOURS: Record<string, string> = {
  '#999988': '#717161',
  '#e3116c': '#da1067',
  '#36acaa': '#277b7a',
  '#00a4db': '#0078a0',
  '#d73a49': '#d42d3d',
};
export const lightCodeTheme = restyle(prismThemes.github, (style) => ({
  ...style,
  ...(style.color && LIGHT_CODE_COLOURS[style.color]
    ? { color: LIGHT_CODE_COLOURS[style.color] }
    : {}),
  ...(style.opacity === 0.7 ? { opacity: 0.8 } : {}),
}));
export const darkCodeTheme = restyle(prismThemes.dracula, (style) =>
  style.color === 'rgb(98, 114, 164)' ? { ...style, color: '#8b9ac9' } : style
);
