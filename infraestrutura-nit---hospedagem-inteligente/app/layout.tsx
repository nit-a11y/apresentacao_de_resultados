import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Infraestrutura NIT | Hospedagem Inteligente',
  description: 'Apresentação estratégica da nova infraestrutura centralizada do NIT.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
