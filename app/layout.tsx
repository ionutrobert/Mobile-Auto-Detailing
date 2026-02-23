import type {Metadata} from 'next';
import { Outfit } from 'next/font/google';
import './globals.css'; // Global styles

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Mobile Auto Detailing | Premium Car Care at Your Location',
  description: 'Professional mobile auto detailing services. Ceramic coatings, paint correction, paint protection film, and interior detailing. We bring the showroom to your driveway.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={outfit.variable}>{children}</body>
    </html>
  );
}
