import { IMG } from './images';

export interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  imageClassName?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: 'Professional Sound Systems',
    title: 'Professional Sound.\nPowerful Performance.',
    subtitle:
      'Explore authentic SS Audio mixers and SS Audio & SHUPU stage microphones — engineered for live events, studios, and commercial installations.',
    image: IMG.heroStage,
    href: '/products'
  },
  {
    id: 2,
    eyebrow: 'SS Audio NZ Series Mixers',
    title: 'Control Every\nDetail Of Your Sound.',
    subtitle:
      '12-channel and 18-channel Dual 24-bit 199 DSP mixing consoles with Big Display, 7-band EQ, Bluetooth, and Dual Type-C OTG streaming.',
    image: IMG.heroMixer,
    href: '/category/mixers'
  },
  {
    id: 3,
    eyebrow: 'SS Audio Wired Microphones',
    title: 'Crystal Clear Vocals.\nBuilt For The Stage.',
    subtitle:
      'Cardioid unidirectional dynamic microphones — SS 706, SS 600, and SS 313 — engineered for high sensitivity, punch, and road durability.',
    image: IMG.heroMicsSS,
    href: '/category/microphones'
  },
  {
    id: 4,
    eyebrow: 'SHUPU Stage Microphones',
    title: 'Tour-Tested Clarity.\nEvery Single Performance.',
    subtitle:
      'Precision SHUPU SM 9.4S, SM-59ND, SM-8000, and SM-999 cardioid dynamic microphones crafted for live vocals, speech, and instruments.',
    image: IMG.heroMicsShupu,
    href: '/category/microphones'
  }
];
