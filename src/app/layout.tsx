import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SocialFloat from '@/components/SocialFloat';
import ContactCTA from '@/components/ContactCTA';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['800', '900'],
});

export const metadata: Metadata = {
  title: 'The Golf Buggy Guy | Premium Buggy Rentals, Sales & Services',
  description:
    'Your trusted partner for golf buggy rentals, sales, AMC services, parts and corporate solutions. Quality buggies for every need.',
  keywords: [
    'golf buggy',
    'buggy rental',
    'buggy sales',
    'golf cart',
    'AMC',
    'maintenance',
    'parts',
    'corporate buggy',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} antialiased`}>
        <Header />
        <SocialFloat />
        <ContactCTA />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
