import dayjs from 'dayjs';

export function formatDate(iso: string): string {
  return dayjs(iso).format('MMM D, YYYY');
}

export function formatDateTime(iso: string): string {
  return dayjs(iso).format('MMM D, YYYY HH:mm');
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat().format(value);
}
