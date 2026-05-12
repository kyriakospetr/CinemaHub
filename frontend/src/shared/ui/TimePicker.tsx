import RTimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';

interface TimePickerProps {
    value: string;
    minTime?: string;
    onChange: (time: string) => void;
    onClear: () => void;
}

export function TimePicker({ value, minTime, onChange, onClear }: TimePickerProps) {
    return (
        <div className="
            [&_.react-time-picker\_\_wrapper]:border-0
            [&_.react-time-picker\_\_wrapper]:border-b
            [&_.react-time-picker\_\_wrapper]:border-outline-variant
            [&_.react-time-picker\_\_wrapper]:w-full
            [&_.react-time-picker\_\_wrapper]:py-2
            [&_.react-time-picker\_\_inputGroup\_\_input]:bg-transparent
            [&_.react-time-picker\_\_inputGroup\_\_input]:text-body-md
            [&_.react-time-picker\_\_inputGroup\_\_input:focus]:outline-none
            [&_.react-time-picker\_\_clear-button]:text-on-surface-variant
            [&_.react-time-picker\_\_clear-button:hover]:text-on-surface
            w-full
        ">
            <RTimePicker
                value={value || null}
                minTime={minTime}
                format="HH:mm"
                disableClock
                clockIcon={null}

                onChange={(val) => {
                    if (val === null) {
                        onClear();
                    } else {
                        const str = typeof val === 'string' ? val.slice(0, 5) : '';
                        if (str) onChange(str);
                    }
                }}
                className="w-full"
            />
        </div>
    );
}
