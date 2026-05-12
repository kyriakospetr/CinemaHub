import { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { formatDisplay, toISO } from '../utils/time';

interface DatePickerProps {
    value: string;
    min?: string;
    max?: string;
    defaultMonth?: Date;
    onChange: (date: string) => void;
    onClear: () => void;
}

export function DatePicker({ value, min, max, defaultMonth, onChange, onClear }: DatePickerProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const selected = value ? new Date(`${value}T00:00:00`) : undefined;
    const minDate = min ? new Date(`${min}T00:00:00`) : undefined;
    const maxDate = max ? new Date(`${max}T00:00:00`) : undefined;

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className={`flex items-center gap-1.5 pl-3 pr-3 py-1.5 border rounded-lg text-body-sm transition-colors cursor-pointer ${
                    open
                        ? 'border-primary text-primary bg-primary/5'
                        : value
                        ? 'border-primary text-on-surface hover:border-primary'
                        : 'border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface'
                }`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{value ? formatDisplay(value) : 'Date'}</span>
                {value && (
                    <span
                        role="button"
                        onClick={(e) => { e.stopPropagation(); onClear(); }}
                        className="text-base font-bold text-on-surface-variant hover:text-on-surface leading-none cursor-pointer ml-0.5"
                    >
                        ×
                    </span>
                )}
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-2 z-50 bg-surface-container-lowest border border-outline-variant rounded-xl cinematic-shadow p-3">
                    <DayPicker
                        mode="single"
                        selected={selected}
                        onSelect={(day) => {
                            if (!day) return;
                            onChange(toISO(day));
                            setOpen(false);
                        }}
                        defaultMonth={defaultMonth ?? selected ?? minDate}
                        disabled={[
                            ...(minDate ? [{ before: minDate }] : []),
                            ...(maxDate ? [{ after: maxDate }] : []),
                        ]}
                        classNames={{
                            root: 'font-sans text-body-sm',
                            month_caption: 'flex justify-center items-center mb-3 px-2',
                            caption_label: 'font-serif font-bold text-body-lg text-on-surface',
                            nav: 'flex items-center justify-between absolute w-full top-3 px-3',
                            button_previous: 'flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer',
                            button_next: 'flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer',
                            month_grid: 'w-full border-collapse',
                            weekdays: 'flex mb-1',
                            weekday: 'w-9 text-center text-label-sm font-bold text-on-surface-variant uppercase',
                            week: 'flex',
                            day: 'w-9 h-9 flex items-center justify-center',
                            day_button: 'w-9 h-9 rounded-full text-body-sm transition-colors cursor-pointer hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed',
                            selected: '[&>button]:bg-primary [&>button]:text-on-primary [&>button]:hover:bg-primary',
                            today: '[&>button]:font-bold [&>button]:text-primary',
                            outside: 'opacity-30',
                        }}
                    />
                </div>
            )}
        </div>
    );
}
