import './globals.css';
import { THEME_SCRIPT } from '@/components/site/themeScript';
import { LanguageProvider } from '@/components/site/Language';
import type { Metadata, Viewport } from 'next';
import { Baloo_Tammudu_2, Baloo_Thambi_2, Noto_Serif_Tamil, Noto_Serif_Telugu, Nunito, Young_Serif } from 'next/font/google';

// Headings: a picture-book serif, with matching serifs for Telugu and Tamil.
const serif = Young_Serif({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--f-serif', display: 'swap', adjustFontFallback: false });
const serifTe = Noto_Serif_Telugu({ weight: '700', subsets: ['telugu'], variable: '--f-serif-te', display: 'swap', preload: false, adjustFontFallback: false });
const serifTa = Noto_Serif_Tamil({ weight: '700', subsets: ['tamil'], variable: '--f-serif-ta', display: 'swap', preload: false, adjustFontFallback: false });
// Reading text, subtitles and buttons: rounded and easy to read.
const telugu = Baloo_Tammudu_2({ subsets: ['telugu'], variable: '--f-telugu', display: 'swap', preload: false, adjustFontFallback: false });
const tamil = Baloo_Thambi_2({ subsets: ['tamil'], variable: '--f-tamil', display: 'swap', preload: false, adjustFontFallback: false });
const nunito = Nunito({ subsets: ['latin', 'latin-ext'], variable: '--f-nunito', display: 'swap', adjustFontFallback: false });

export const metadata: Metadata = {
  title: 'Bible JS — The Bible in JavaScript',
  description: 'Ancient stories, nothing to install. Animated Bible stories for everyone, from Creation to the Cross. Each story is about 3 minutes, with narration and subtitles.',
};

export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#8cc2e2' }, { media: '(prefers-color-scheme: dark)', color: '#0f1638' }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${serifTe.variable} ${serifTa.variable} ${telugu.variable} ${tamil.variable} ${nunito.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
