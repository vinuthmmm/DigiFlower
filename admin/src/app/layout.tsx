import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DigiBouquet Florist Console — Administration & Analytics',
  description: 'Secured administrative console for DigiBouquet. Monitor platform metrics, manage database records, seed templates, and view floral design analytics.',
  keywords: 'admin dashboard, management console, flower bouquet metrics, floriography database',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans antialiased text-slate-800 bg-[#FCFBF9] selection:bg-rose-100/50">
        {children}
      </body>
    </html>
  );
}
