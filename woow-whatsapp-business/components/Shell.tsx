import Link from 'next/link';
import type { ReactNode } from 'react';
const links = ['/dashboard','/inbox','/customers','/automations','/chatbots','/campaigns','/templates','/analytics','/team','/integrations','/settings','/admin'];
export function Shell({ children }: { children: ReactNode }) { return <div className="shell"><aside className="side"><div className="brand">Add wOOw</div><nav className="nav">{links.map((href)=><Link key={href} href={href}>{href.slice(1) || 'home'}</Link>)}</nav></aside><main className="main">{children}</main></div>; }
