"use client";

import { useRouter } from "next/navigation";
import { Factory, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import useAuthStore from "@/store/authStore";
import RefreshStatus from "./RefreshStatus";

export default function Header({
  lastUpdated,
  isFetching,
  isError,
}) {
  const router = useRouter();

  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <header className="mb-8 rounded-2xl border bg-white shadow-lg">

      <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md">

            <Factory className="h-8 w-8 text-white" />

          </div>

          <div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              XoomGrid
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Assembly Production Dashboard
            </p>

          </div>

        </div>

        {/* Center */}

        <div className="hidden lg:block">

          <RefreshStatus
            lastUpdated={lastUpdated}
            isFetching={isFetching}
            isError={isError}
          />

        </div>

        {/* Right */}

        <Button
          variant="destructive"
          onClick={handleLogout}
          className="gap-2"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>

      </div>

    </header>
  );
}