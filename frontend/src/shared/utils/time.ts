import { TZ } from '../types/common';

export function formatTime(t: string): string {
    return t.slice(0, 5);
}

export function formatDateShort(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

export function formatDateLong(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export function getAthensToday(): string {
    return new Date().toLocaleDateString('en-CA', { timeZone: TZ });
}

export function toISO(date: Date): string {
    return date.toLocaleDateString('en-CA', { timeZone: TZ });
}

export function formatDisplay(iso: string): string {
    const [yyyy, mm, dd] = iso.split('-');
    return `${dd}/${mm}/${yyyy}`;
}

export function getAthensMinTime(): string {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ,
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
    }).formatToParts(now);

    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const totalMinutes = hour * 60 + minute + 60;
    const h = Math.ceil(totalMinutes / 60) % 24;
    return `${String(h).padStart(2, '0')}:00`;
}

export function addMinutes(time: string, minutes: number): string {
    const [h, m] = time.split(':').map(Number);
    const total = h * 60 + m + minutes;
    const endH = Math.floor(total / 60) % 24;
    const endM = total % 60;
    return `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}:00`;
}