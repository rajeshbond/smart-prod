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

  return `${minutes} min ${remainingSeconds.toFixed(0)} sec`;
}

// export function formatISTDateTime(dateString) {
//   if (!dateString) return "-";

//   // Check if the string contains timezone information
//   const hasTimezone =
//     /Z$|[+-]\d{2}:\d{2}$/.test(dateString);

//   const date = new Date(dateString);

//   if (Number.isNaN(date.getTime())) {
//     return "-";
//   }

//   // UTC timestamp -> Convert to IST
//   if (hasTimezone) {
//     return date.toLocaleTimeString("en-IN", {
//       timeZone: "Asia/Kolkata",
//       hour: "2-digit",
//       minute: "2-digit",
//       second: "2-digit",
//       hour12: true,
//     });
//   }

//   // Already local time (or no timezone information)
//   return date.toLocaleTimeString("en-IN", {
//     hour: "2-digit",
//     minute: "2-digit",
//     second: "2-digit",
//     hour12: true,
//   });
// }

export function formatISTDateTime(dateString) {
  if (!dateString) return "-";

  // Extract HH:mm directly from the string
  const time = dateString.substring(11, 16);

  let [hour, minute] = time.split(":").map(Number);

  const ampm = hour >= 12 ? "PM" : "AM";

  hour = hour % 12;
  if (hour === 0) hour = 12;

  return `${String(hour).padStart(2, "0")}:${minute
    .toString()
    .padStart(2, "0")} ${ampm}`;
}