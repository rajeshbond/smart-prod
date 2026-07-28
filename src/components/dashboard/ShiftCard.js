"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Skeleton } from "@/components/ui/skeleton";

import {
  formatCycleTime,
  formatISTDateTime,
} from "@/lib/utils";

function InfoRow({ label, value, highlight = false }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 py-3 last:border-0">
      <span className="text-sm font-medium text-slate-500">
        {label}
      </span>

      <span
        className={`font-semibold ${
          highlight
            ? "text-2xl text-blue-600"
            : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function ShiftCard({
  data,
  loading,
  error,
}) {
  // Loading
  if (loading) {
    return (
      <Card className="overflow-hidden rounded-2xl shadow-lg">
        <CardHeader className="bg-slate-200">
          <Skeleton className="h-8 w-40" />
        </CardHeader>

        <CardContent className="space-y-4 p-6">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
        </CardContent>
      </Card>
    );
  }

  // Error
  if (error || !data) {
    return (
      <Card className="overflow-hidden rounded-2xl shadow-lg">
        <CardContent className="flex h-80 items-center justify-center">
          <div className="text-center">
            <p className="text-lg font-semibold text-red-600">
              Unable to load production data
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Please check your API connection.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden rounded-2xl border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      {/* Header */}
      <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold">
            {data.station} Assembly
          </CardTitle>

          <div className="flex items-center gap-2 rounded-full bg-white/20 px-3 py-1">
            <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />

            <span className="text-sm font-semibold">
              LIVE
            </span>
          </div>
        </div>
      </CardHeader>

      {/* Body */}
      <CardContent className="space-y-1 bg-white p-6">
        <InfoRow
          label="Shift"
          value={data.shift_name}
        />

        <InfoRow
          label="Station"
          value={data.station}
        />

        <InfoRow
          label="Shift Production"
          value={Number(data.production_count).toLocaleString("en-IN")}
          highlight
        />

        <InfoRow
          label="Day Production"
          value={Number(data.day_production).toLocaleString("en-IN")}
          highlight
        />

        <InfoRow
          label="Cycle Time"
          value={formatCycleTime(data.cycle_time_sec)}
        />

        <InfoRow
          label="OEE"
          value={`${Number(data.oee?.oee ?? 0).toFixed(2)} %`}
        />

        <InfoRow
          label="Last Update"
          value={formatISTDateTime(data.production_time)}
        />
      </CardContent>
    </Card>
  );
}