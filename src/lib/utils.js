import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCycleTime(seconds) {
  if (seconds == null || isNaN(seconds)) {
    return "-";
  }

  const totalSeconds = Number(seconds);

  if (totalSeconds < 60) {
    return `${totalSeconds.toFixed(2)} sec`;
  }

  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  return `${minutes} min ${remainingSeconds.toFixed(2)} sec`;
}

export function formatISTDateTime(dateString) {
  if (!dateString) return "-";

  return new Date(dateString).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}