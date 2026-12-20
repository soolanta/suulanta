import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SUULANTA Ayurveda & Panchakarma Clinic',
  description: 'Personalized Ayurvedic consultation and Panchakarma-focused care in Aligarh.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
