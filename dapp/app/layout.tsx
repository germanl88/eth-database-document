import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { WalletProvider } from '../context/WalletContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Document Registry | Secure Blockchain Verification',
  description: 'Sign and verify documents on the Ethereum blockchain.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <ThemeProvider>
          <WalletProvider>
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 md:ml-64 flex flex-col min-h-screen relative">
                <Header />
                <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                  <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
                    {children}
                  </div>
                </main>
              </div>
            </div>
          </WalletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
