export interface SocialLink {
  name: string;
  href: string;
  icon: string; // SVG path data
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/golfbuggyguy',
    icon: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/golfbuggyguy',
    icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z',
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@golfbuggyguy',
    icon: 'M9 3v11.5a3.5 3.5 0 11-2.73-3.41V8.02A6.5 6.5 0 1012 14.5V8.14a7.44 7.44 0 004 1.36V6.5A4.5 4.5 0 0112 2H9z',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@golfbuggyguy',
    icon: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/golfbuggyguy',
    icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2V9zm2-5a2 2 0 110 4 2 2 0 010-4z',
  },
];
