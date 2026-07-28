"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">

      <div className="text-center">

        <h1 className="text-8xl font-bold text-blue-600">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold">
          Page Not Found
        </h2>

        <p className="mt-2 text-slate-500">
          The page you are looking for doesn't exist.
        </p>

        <Link href="/dashboard">

          <Button className="mt-8">

            Go To Dashboard

          </Button>

        </Link>

      </div>

    </main>
  );
}