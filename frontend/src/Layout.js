import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 text-xl font-bold">Baseline Web Platform</header>
      <main className="flex-1 p-4">{children}</main>
      <footer className="bg-gray-100 text-center p-2 text-sm">
        © 2025 Baseline Web Platform |{' '}
        <a
          href="/ethical-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Data Source & Ethical Policy
        </a>
      </footer>
    </div>
  );
}
