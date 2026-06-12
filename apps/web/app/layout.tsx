import type { Metadata } from 'next';
import { Geist_Mono } from 'next/font/google';
import './globals.css';

const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'HCSiG — Hacking Code Simulation Game',
  description: '해킹 코드 시뮬레이션 게임',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${mono.variable} h-full`}>
      <body className="min-h-full bg-black text-green-400 font-mono flex flex-col">
        {children}
      </body>
    </html>
  );
}
