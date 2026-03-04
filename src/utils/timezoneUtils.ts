/** Get the browser's local IANA timezone */
export function getLocalTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

/** Get a list of all supported IANA timezones */
export function getAllTimezones(): string[] {
  try {
    return Intl.supportedValuesOf('timeZone');
  } catch {
    // Fallback for older browsers
    return [
      'UTC',
      'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
      'America/Anchorage', 'Pacific/Honolulu', 'America/Toronto', 'America/Vancouver',
      'America/Sao_Paulo', 'America/Argentina/Buenos_Aires', 'America/Mexico_City',
      'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Moscow',
      'Europe/Istanbul', 'Europe/Helsinki', 'Europe/Lisbon',
      'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Seoul',
      'Asia/Kolkata', 'Asia/Dubai', 'Asia/Singapore', 'Asia/Bangkok',
      'Australia/Sydney', 'Australia/Melbourne', 'Pacific/Auckland',
      'Africa/Cairo', 'Africa/Lagos', 'Africa/Johannesburg',
    ];
  }
}

interface DateTimeParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

/** Extract date/time components from a Date object in a given timezone */
function getPartsInTimezone(date: Date, tz: string): DateTimeParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(date).map(p => [p.type, p.value])
  );
  return {
    year: parseInt(parts.year),
    month: parseInt(parts.month),
    day: parseInt(parts.day),
    hour: parts.hour === '24' ? 0 : parseInt(parts.hour),
    minute: parseInt(parts.minute),
  };
}

/**
 * Convert a date+hour from one timezone to another.
 * Returns the equivalent date string and decimal hour in the target timezone.
 */
export function convertDateTime(
  dateStr: string,
  hour: number,
  fromTz: string,
  toTz: string
): { date: string; hour: number } {
  if (fromTz === toTz) return { date: dateStr, hour };

  const [y, mo, d] = dateStr.split('-').map(Number);
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);

  // Create a UTC Date as initial guess, then iteratively correct
  // to find the UTC instant that corresponds to (dateStr, hour) in fromTz
  let utcMs = Date.UTC(y, mo - 1, d, h, m, 0);

  // Two iterations is sufficient to converge
  for (let i = 0; i < 2; i++) {
    const inFrom = getPartsInTimezone(new Date(utcMs), fromTz);
    const targetMs = Date.UTC(y, mo - 1, d, h, m, 0);
    const actualMs = Date.UTC(inFrom.year, inFrom.month - 1, inFrom.day, inFrom.hour, inFrom.minute, 0);
    utcMs += targetMs - actualMs;
  }

  // Now convert the corrected UTC instant to the target timezone
  const result = getPartsInTimezone(new Date(utcMs), toTz);

  const resultDate = `${result.year}-${String(result.month).padStart(2, '0')}-${String(result.day).padStart(2, '0')}`;
  const resultHour = result.hour + result.minute / 60;

  return { date: resultDate, hour: resultHour };
}

/** Format a timezone for display: "America/New_York" → "America/New York" */
export function formatTimezoneName(tz: string): string {
  return tz.replace(/_/g, ' ');
}

/** Get the current UTC offset label for a timezone, e.g. "UTC-05:00" */
export function getTimezoneOffset(tz: string): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    timeZoneName: 'shortOffset',
  });
  const parts = formatter.formatToParts(new Date());
  const tzPart = parts.find(p => p.type === 'timeZoneName');
  return tzPart?.value ?? tz;
}
