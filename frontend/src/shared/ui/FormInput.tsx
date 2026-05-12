import type { UseFormRegisterReturn } from 'react-hook-form';

interface FormInputProps {
    id: string;
    label: string;
    type?: string;
    placeholder?: string;
    autoComplete?: string;
    error?: string;
    registration: UseFormRegisterReturn;
}

export function FormInput({ id, label, type = 'text', placeholder, autoComplete, error, registration }: FormInputProps) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="block text-label-bold font-bold uppercase tracking-wider text-outline">
                {label}
            </label>
            <input
                id={id}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                {...registration}
                className="w-full bg-transparent border-b border-outline-variant py-3 text-body-md focus:outline-none focus:border-primary transition-colors placeholder:text-zinc-300"
            />
            <span className="block text-label-sm h-4 text-error">{error ?? ''}</span>
        </div>
    );
}
