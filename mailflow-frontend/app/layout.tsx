import "./globals.css";
import { Press_Start_2P, VT323 } from 'next/font/google';

// 1. Configure the fonts
const pressStart = Press_Start_2P({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-pixel-header' 
});

const vt323 = VT323({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-pixel-body'  
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* 2. Inject the variables into the body */}
      <body className={`${pressStart.variable} ${vt323.variable} min-h-screen bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}