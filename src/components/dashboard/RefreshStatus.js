"use client";

import { RefreshCw } from "lucide-react";

export default function RefreshStatus({
  lastUpdated,
  isFetching,
  isError,
}) {
  let statusColor = "bg-green-500";
  let statusText = "Connected";

  if (isFetching) {
    statusColor = "bg-yellow-500";
    statusText = "Refreshing...";
  }

  if (isError) {
    statusColor = "bg-red-500";
    statusText = "Disconnected";
  }

  const syncTime =
    lastUpdated && lastUpdated > 0
      ? new Date(lastUpdated).toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      : "--:--:--";

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">

      <div className="flex items-center gap-3">

        <span
          className={`h-3 w-3 rounded-full ${statusColor}`}
        />

        <span className="font-semibold text-slate-700">
          {statusText}
        </span>

      </div>

      {/* <div className="mt-3 text-sm text-slate-500">
        Auto Refresh : Every 10 Seconds
      </div> */}

      {/* <div className="text-sm text-slate-500">
        Last Sync : {syncTime}
      </div> */}

    </div>
  );
}