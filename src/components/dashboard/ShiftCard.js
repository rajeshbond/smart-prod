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

function InfoRow({
  label,
  value,
  highlight = false,
  offline = false,
  warning = false,
}) {
  return (
    <div
      className={`flex items-center justify-between py-3 border-b last:border-0 ${
        warning
          ? "bg-red-200 border-red-400 rounded-lg px-3"
          : offline
          ? "border-red-200"
          : "border-slate-200"
      }`}
    >
      <span
        className={`text-sm font-medium ${
          warning
            ? "text-red-900"
            : offline
            ? "text-red-800"
            : "text-slate-500"
        }`}
      >
        {label}
      </span>

      <span
        className={`font-semibold ${
          highlight
            ? offline
              ? "text-2xl text-red-700"
              : "text-2xl text-blue-600"
            : warning
            ? "text-red-700 font-bold"
            : offline
            ? "text-red-900"
            : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

// function InfoRow({
//   label,
//   value,
//   highlight = false,
//   offline = false,
//   warning = false,
// }) {
//   return (
//     <div
//       className={`flex items-center justify-between py-3 last:border-0 border-b ${
//         warning
//           ? "border-red-300 bg-red-200 rounded-lg px-3"
//           : offline
//           ? "border-red-200"
//           : "border-slate-200"
//       }`}
//     >
//       <span
//         className={`text-sm font-medium ${
//           offline ? "text-red-800" : "text-slate-500"
//         }`}
//       >
//         {label}
//       </span>

//       <span
//         className={`font-semibold ${
//           highlight
//             ? offline
//               ? "text-2xl text-red-700"
//               : "text-2xl text-blue-600"
//             : offline
//             ? "text-red-900"
//             : "text-slate-900"
//         }`}
//       >
//         {value}
//       </span>
//     </div>
//   );
// }

export default function ShiftCard({
  data,
  loading,
  error,
}) {
  // ------------------------
  // Loading
  // ------------------------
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

  // ------------------------
  // Error
  // ------------------------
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

  // ==================================================
// Offline Detection
// Backend sends IST with a trailing 'Z'.
// Remove 'Z' so JavaScript treats it as local time.
// ==================================================

const createdAt = data.created_at.replace("Z", "");
const lastUpdate = new Date(createdAt);
const now = new Date();

const diffMinutes =
  (now.getTime() - lastUpdate.getTime()) / (1000 * 60);

// Change to 15 after testing
const isOffline = diffMinutes > 15;

// Debug
// console.log("Created At :", createdAt);
// console.log("Last Update:", lastUpdate);
// console.log("Now        :", now);
// console.log("Diff (min) :", diffMinutes);

  return (
    <Card
      className={`overflow-hidden rounded-2xl border-2 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
        isOffline
          ? "border-red-700 bg-red-100"
          : "border-transparent bg-white"
      }`}
    >
      {/* Header */}
      <CardHeader
        className={`text-white ${
          isOffline
            ? "bg-gradient-to-r from-red-700 to-red-900"
            : "bg-gradient-to-r from-blue-600 to-indigo-600"
        }`}
      >
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold">
            {data.station} Assembly
          </CardTitle>

          <div
            className={`flex items-center gap-2 rounded-full px-3 py-1 ${
              isOffline
                ? "bg-red-900/40"
                : "bg-white/20"
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full ${
                isOffline
                  ? "bg-red-300"
                  : "bg-green-400 animate-pulse"
              }`}
            />

            <span className="text-sm font-bold">
              {isOffline ? "STOPPED" : "RUNNING"}
            </span>
          </div>
        </div>
      </CardHeader>

      {/* Body */}
      <CardContent
        className={`space-y-1 p-6 ${
          isOffline ? "bg-red-50" : "bg-white"
        }`}
      >
        <InfoRow
          label="Shift"
          value={data.shift_name}
          offline={isOffline}
        />


        <InfoRow
          label="Shift Production"
          value={Number(data.production_count).toLocaleString(
            "en-IN"
          )}
          highlight
          offline={isOffline}
        />

        <InfoRow
          label="Day Production"
          value={Number(data.day_production).toLocaleString(
            "en-IN"
          )}
          highlight
          offline={isOffline}
        />

       <InfoRow
          label="Cycle Time"
          value={formatCycleTime(data.cycle_time_sec)}
          offline={isOffline}
          warning={Number(data.cycle_time_sec) > 600}
      />

        <InfoRow
          label="Last Update"
          value={formatISTDateTime(data.created_at)}
          offline={isOffline}
          warning={isOffline}
        />
      </CardContent>
    </Card>
  );
}