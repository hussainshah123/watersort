// Central design tokens for the whole game. Keeping every size / color here
// is what makes the UI feel consistent ("pixel perfect") across screens.

// ---- Liquid palette ----
// Deep, saturated jewel tones that sit well on a near-black backdrop. The 12
// hues are spread out on purpose (no two neighbouring greens or blues) so the
// later, crowded levels stay readable. Each entry is {main, shade, light} so a
// segment can be drawn with a subtle top highlight + bottom shade.
export const LIQUIDS = [
  { main: '#D81E3F', light: '#F0566F', shade: '#A11330' }, // crimson
  { main: '#F26A1B', light: '#FF9350', shade: '#B94C0E' }, // orange
  { main: '#F2B705', light: '#FFD34D', shade: '#B88A00' }, // amber
  { main: '#8DBF1F', light: '#B2DD55', shade: '#678F12' }, // lime
  { main: '#0B7A45', light: '#2FA36A', shade: '#075831' }, // deep green
  { main: '#35D6A8', light: '#7CEBCB', shade: '#1FA07C' }, // mint
  { main: '#1FB4E6', light: '#66D0F3', shade: '#1287B0' }, // cyan
  { main: '#1D4FD8', light: '#5580EC', shade: '#1338A3' }, // royal blue
  { main: '#C9D2E6', light: '#EEF2FA', shade: '#98A2BA' }, // silver
  { main: '#8B2FD0', light: '#B068E6', shade: '#661E9E' }, // violet
  { main: '#F0468C', light: '#FF7DB0', shade: '#BC2C68' }, // pink
  { main: '#8A5636', light: '#B07E5E', shade: '#643B22' }, // brown
];

export const COLORS = {
  bgTop: '#0A0C1A',
  bgBottom: '#03040A',
  glowA: 'rgba(86,72,210,0.22)',
  glowB: 'rgba(20,150,200,0.12)',
  glass: 'rgba(255,255,255,0.07)',
  glassBorder: 'rgba(255,255,255,0.30)',
  glassHi: 'rgba(255,255,255,0.20)',
  text: '#F2F4FF',
  textDim: 'rgba(226,230,255,0.55)',
  accent: '#3DD6F5',
  accent2: '#6C5CE7',
  gold: '#FFC83D',
  card: 'rgba(255,255,255,0.055)',
  cardBorder: 'rgba(255,255,255,0.10)',
};

// ---- Bottle geometry (single source of truth for logic + rendering) ----
export const CAPACITY = 4;
export const SEG_H = 36; // height of one liquid unit
export const TUBE_W = 52; // inner tube width
export const HEADSPACE = 12; // empty gap above liquid inside the tube
export const TUBE_H = CAPACITY * SEG_H + HEADSPACE;
export const RADIUS_BOTTOM = 24;
export const RADIUS_TOP = 10;

export const SPACING = 8;
