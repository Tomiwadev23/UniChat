import { Timestamp } from 'firebase/firestore';

// Converts a Firestore Timestamp into a WhatsApp-style display string:
// - Today          -> "10:20 PM"
// - Yesterday       -> "Yesterday"
// - Anything older  -> "13/2/2026"
export function formatChatTime(timestamp: Timestamp | null | undefined): string {
  if (!timestamp) return '';

  const date = timestamp.toDate(); // Firestore Timestamp -> real JS Date
  const now = new Date();

  // Strip the time off both dates so we're only comparing calendar days,
  // not exact 24-hour windows (otherwise "11pm yesterday" vs "1am today"
  // would look like they're less than a day apart, even though they're
  // on different calendar days).
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMessageDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const msPerDay = 24 * 60 * 60 * 1000;
  const dayDifference = Math.round(
    (startOfToday.getTime() - startOfMessageDay.getTime()) / msPerDay
  );

  if (dayDifference === 0) {
    // Today -> show the actual time, e.g. "10:20 PM"
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  }

  if (dayDifference === 1) {
    return 'Yesterday';
  }

  // Anything older -> plain date, e.g. "13/2/2026"
  const day = date.getDate();
  const month = date.getMonth() + 1; // JS months are 0-indexed, so add 1
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}
