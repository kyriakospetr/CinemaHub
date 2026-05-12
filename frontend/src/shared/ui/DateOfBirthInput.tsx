import { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { formatDisplay, toISO } from '../utils/time';

interface DateOfBirthInputProps {
    value: string; // YYYY-MM-DD
    onChange: (value: string) => void;
    error?: string;
}

export function DateOfBirthInput({ value, onChange, error }: DateOfBirthInputProps) {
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

    return (
        <div className="space-y-2">
            <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">
                Date of Birth
            </label>

            <div ref={ref} className="relative">
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    className={`w-full text-left bg-transparent border-b py-3 text-body-md transition-colors focus:outline-none cursor-pointer ${
                        open
                            ? 'border-primary text-on-surface'
                            : value
                            ? 'border-outline-variant text-on-surface'
                            : 'border-outline-variant text-on-surface-variant/40'
                    }`}
                >
                    {value ? formatDisplay(value) : 'DD/MM/YYYY'}
                </button>

                {value && (
                    <button
                        type="button"
                        onClick={() => onChange('')}
                        className="absolute right-0 inset-y-0 flex items-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer text-lg leading-none"
                        aria-label="Clear date"
                    >
                        ×
                    </button>
                )}

                {open && (
                    <div className="absolute left-0 top-full mt-2 z-50 bg-surface-container-lowest border border-outline-variant rounded-xl cinematic-shadow p-3">
                        <DayPicker
                            mode="single"
                            selected={selected}
                            defaultMonth={selected ?? new Date(1990, 0)}
                            startMonth={new Date(1940, 0)}
                            endMonth={new Date()}
                            captionLayout="dropdown"
                            onSelect={(day) => {
                                if (!day) return;
                                onChange(toISO(day));
                                setOpen(false);
                            }}
                            disabled={[{ after: new Date() }, { before: new Date('1940-01-01') }]}
                            classNames={{
                                root: 'font-sans text-body-sm',
                                month_caption: 'flex justify-center items-center mb-3 px-8',
                                caption_label: 'hidden',
                                dropdowns: 'flex items-center gap-2',
                                dropdown: 'relative',
                                dropdown_root: 'relative',
                                months_dropdown: 'appearance-none bg-surface-container border border-outline-variant rounded-lg px-2 py-1 text-body-sm text-on-surface font-bold cursor-pointer focus:outline-none focus:border-primary',
                                years_dropdown: 'appearance-none bg-surface-container border border-outline-variant rounded-lg px-2 py-1 text-body-sm text-on-surface font-bold cursor-pointer focus:outline-none focus:border-primary',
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

            <span className="block text-label-sm h-4 text-error">{error ?? ''}</span>
        </div>
    );
}
