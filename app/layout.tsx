import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Queenswoodz @ Bukit Jalil | Explore Layouts & Arrange a Visit',
  description: 'Explore The Queenswoodz at Bukit Jalil: residence layouts from 807 to 1,410 sq ft, lifestyle facilities and location highlights. Request current availability and arrange a viewing.',
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
