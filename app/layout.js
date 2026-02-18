import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata = {
  title: 'Hire Force AI - The Smart Way to Build Your Team',
  description: 'Automated AI Candidate Screening. Save 80% of your HR time.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-white text-slate-800" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
