// src/components/Layout.tsx
import Link from 'next/link';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-black text-white px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-lg font-bold">FullMail</h1>
          <nav className="space-x-4">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/subscribe">Subscribe</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 px-6 py-8 max-w-4xl mx-auto">{children}</main>
    </div>
  );
}
