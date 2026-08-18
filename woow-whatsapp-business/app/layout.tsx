import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'Add wOOw', description: 'Business communication, CRM, chatbot, WhatsApp and Instagram automation SaaS.' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
