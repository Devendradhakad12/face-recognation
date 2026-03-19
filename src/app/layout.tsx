import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Face Attendance System',
  description: 'AI-powered face recognition attendance system',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
