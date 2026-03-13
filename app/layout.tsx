import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Phoenix Peak HVAC - Fast & Reliable AC Repair Phoenix',
  description: 'Phoenix\'s trusted HVAC experts. 24/7 emergency AC repair, installation, and maintenance. Local, honest, and fast service.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="antialiased bg-navy" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
