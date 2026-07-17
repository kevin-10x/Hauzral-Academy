import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hauzral Academy',
  description: 'A learning platform for web development, app development, AI, machine learning, data analysis and data science.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
