import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { ThemeProvider } from '@/components/ThemeProvider';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://lens.minianon.in'),
  title: 'HireLens | AI-assisted Resume Screening & Candidate Review',
  description: 'Review candidate resumes against job descriptions with AI-assisted scoring, strengths and gaps. HireLens supports human recruiters in organizing candidate comparisons.',
  authors: [{ name: 'Tushar Bhardwaj', url: 'https://minianon.in/' }],
  openGraph: { title: 'HireLens | AI-assisted Resume Screening & Candidate Review', description: 'Review candidate resumes against job descriptions with AI-assisted scoring, strengths and gaps. HireLens supports human recruiters in organizing candidate comparisons.', url: 'https://lens.minianon.in/', type: 'website' },
  twitter: { card: 'summary', title: 'HireLens | AI-assisted Resume Screening & Candidate Review', description: 'Review candidate resumes against job descriptions with AI-assisted scoring, strengths and gaps. HireLens supports human recruiters in organizing candidate comparisons.', creator: '@minianondev' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      appearance={{
        variables: { colorPrimary: '#5c52ff' },
      }}
    >
      <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {children}
            </div>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
