import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

const hasSupportedTimeZones =
  typeof Intl !== 'undefined' && typeof Intl.supportedValuesOf === 'function';

export const formatInTZ = (date, tz, fmt = 'MMM D, YYYY h:mm A z') => {
  if (!date) return '';
  try {
    return dayjs(date).tz(tz).format(fmt);
  } catch (error) {
    console.warn('Failed to format date in timezone, falling back to local.', { tz, error });
    return dayjs(date).format(fmt);
  }
};

export const toUTCFromTZ = (dateStr, tz) => {
  try {
    return dayjs.tz(dateStr, tz).utc().toISOString();
  } catch (error) {
    console.warn('Failed to convert date to UTC, returning original string.', { tz, dateStr, error });
    return dayjs(dateStr).utc().toISOString();
  }
};

export const isValidTZ = (tz) => {
  if (!tz || typeof tz !== 'string') {
    return false;
  }

  if (hasSupportedTimeZones) {
    return Intl.supportedValuesOf('timeZone').includes(tz);
  }

  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz }).format(new Date());
    return true;
  } catch (error) {
    return false;
  }
};
