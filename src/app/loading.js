import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="flex flex-col items-center gap-4">

        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />

        <h2 className="text-xl font-semibold">
          Loading Dashboard...
        </h2>

      </div>
    </main>
  );
}