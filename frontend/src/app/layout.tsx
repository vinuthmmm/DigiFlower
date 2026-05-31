import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'DigiBouquet — Everlasting Handcrafted Digital Flower Bouquets',
  description: 'Handcraft and send premium everlasting digital flower bouquets. Discover the historical language of flowers, write emotional AI-assisted greetings, and share an interactive wax-sealed reveal experience.',
  keywords: 'digital flower bouquet, digital gifting, virtual flowers, floriography, greeting cards, wax seal animation, romantic gift ideas',
  openGraph: {
    title: 'DigiBouquet — Handcraft a Beautiful Digital Flower Bouquet',
    description: 'Send an everlasting digital flower arrangement packed with historical symbolic meanings and a luxury greeting card.',
    type: 'website',
    url: 'https://digibouquet.net',
    siteName: 'DigiBouquet'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DigiBouquet — Handcraft a Beautiful Digital Flower Bouquet',
    description: 'Send an everlasting digital flower arrangement packed with historical symbolic meanings and a luxury greeting card.'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans antialiased text-slate-800 bg-[#FCFBF9] selection:bg-rose-100/50">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
