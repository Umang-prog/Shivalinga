import { type ShivTheme } from '../types/shiva';

export const PRESET_THEMES: ShivTheme[] = [
  {
    id: 'kashi-jyotirlinga',
    name: 'Kashi Garbhagriha',
    sanskritName: 'काशी गर्भगृह',
    mantraMotto: 'ॐ नमः शिवाय',
    hindiMeaning: 'अनादि अनन्त निराकार ज्योति को साष्टांग नमन।',
    description: 'Deep sanctum black basalt illuminated softly by warm sacred ghee-lamp radiance and antique brass.',
    canvas: '#030407',
    surface: '#090B10',
    surfaceElevated: '#10131B',
    inkPrimary: '#F2ECE1',
    inkSecondary: '#BFB5A5',
    inkMuted: '#847B6D',
    accent: '#C99652',
    gold: '#D4B47E',
    auraGlow: '#C48A45',
    stoneFinish: 'krishnashila',
    keyLightHex: '#FFDFB8',
    rimLightHex: '#637DA8',
    fogHex: '#030407',
  },
  {
    id: 'kailasa-midnight',
    name: 'Kailasa Akasha',
    sanskritName: 'कैलास आकाश',
    mantraMotto: 'शिवोऽहम् शिवोऽहम्',
    hindiMeaning: 'मैं ही शुद्ध, शांत और अनंत शिव चेतना हूँ।',
    description: 'Infinite Himalayan night sky over glacial obsidian with serene silver-moonlight Quartz luminescence.',
    canvas: '#03060B',
    surface: '#080E16',
    surfaceElevated: '#0E1722',
    inkPrimary: '#EDF1F6',
    inkSecondary: '#AEBAC9',
    inkMuted: '#738296',
    accent: '#8FAFD6',
    gold: '#CDD8E5',
    auraGlow: '#6F95C7',
    stoneFinish: 'sphatika',
    keyLightHex: '#DCE9FA',
    rimLightHex: '#7EA5D9',
    fogHex: '#03060B',
  },
  {
    id: 'mahakal-bhasma',
    name: 'Ujjain Bhasma',
    sanskritName: 'उज्जैन भस्म',
    mantraMotto: 'ॐ महाकालाय नमः',
    hindiMeaning: 'काल से परे महाकालेश्वर की शांत महिमा को वंदन।',
    description: 'Sacred temple-ash monochrome stone touched gently with aged Panchadhatu gold patina.',
    canvas: '#050504',
    surface: '#0D0C0A',
    surfaceElevated: '#151310',
    inkPrimary: '#F3EDE4',
    inkSecondary: '#C2B7A7',
    inkMuted: '#8A8072',
    accent: '#BFA06B',
    gold: '#D9BF90',
    auraGlow: '#A3844E',
    stoneFinish: 'panchadhatu',
    keyLightHex: '#FFE4B8',
    rimLightHex: '#8C7E6A',
    fogHex: '#050504',
  },
  {
    id: 'narmada-sandhya',
    name: 'Narmada Sandhya',
    sanskritName: 'नर्मदा संध्या',
    mantraMotto: 'सत्यं शिवं सुन्दरम्',
    hindiMeaning: 'जो सत्य है, कल्याणकारी है, वही परम सुंदर है।',
    description: 'Deep river-slate dusk carrying the quiet warmth of evening sandstone and twilight incense.',
    canvas: '#060404',
    surface: '#100A09',
    surfaceElevated: '#19100F',
    inkPrimary: '#F4EAE2',
    inkSecondary: '#C4AFA4',
    inkMuted: '#8D766B',
    accent: '#C47752',
    gold: '#D9B182',
    auraGlow: '#A65D3B',
    stoneFinish: 'narmadeshwar',
    keyLightHex: '#FFCFB0',
    rimLightHex: '#946552',
    fogHex: '#060404',
  },
];

export function applyThemeToDocument(theme: ShivTheme): void {
  const root = document.documentElement;
  root.style.setProperty('--canvas', theme.canvas);
  root.style.setProperty('--surface', theme.surface);
  root.style.setProperty('--surface-elevated', theme.surfaceElevated);
  root.style.setProperty('--ink-primary', theme.inkPrimary);
  root.style.setProperty('--ink-secondary', theme.inkSecondary);
  root.style.setProperty('--ink-muted', theme.inkMuted);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--gold', theme.gold);
  root.style.setProperty('--aura-glow', theme.auraGlow);
  root.style.setProperty('--border-hairline', `${theme.gold}24`);
  root.style.setProperty('--accent-soft', `${theme.accent}1F`);
  root.style.setProperty('--gold-soft', `${theme.gold}1A`);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme.canvas);
}
