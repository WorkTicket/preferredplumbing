/** Pacific-time open/closed status for the mobile call bar. */

const TIMEZONE = "America/Los_Angeles";
const OPEN_DAYS = [0, 1, 2, 3, 4, 5]; // Sunday–Friday. Saturday is closed.
const OPEN_MINUTES = 7 * 60;
const CLOSE_MINUTES = 17 * 60;
const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function pacificParts(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function businessStatus(now: Date = new Date()): { open: boolean; text: string } {
  const { day, minutes } = pacificParts(now);
  const isOpenDay = OPEN_DAYS.includes(day);
  if (isOpenDay && minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES) {
    return { open: true, text: "Open now · until 5pm" };
  }
  let next = day;
  let offset = 0;
  if (!(isOpenDay && minutes < OPEN_MINUTES)) {
    do {
      next = (next + 1) % 7;
      offset += 1;
    } while (!OPEN_DAYS.includes(next));
  }
  const label = offset === 0 ? "today" : offset === 1 ? "tomorrow" : DAY_NAMES[next];
  return { open: false, text: `Closed · reopens ${label} 7am` };
}
