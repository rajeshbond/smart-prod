"use client";

import Header from "./Header";

export default function DashboardLayout({
  children,
  lastUpdated,
  isFetching,
  isError,
}) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-white">

      <div className="mx-auto max-w-7xl p-6 lg:p-8">

        <Header
          lastUpdated={lastUpdated}
          isFetching={isFetching}
          isError={isError}
        />

        {children}

      </div>

    </main>
  );
}