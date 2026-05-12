interface PrimaryButtonProps {
    type?: 'submit' | 'button' | 'reset';
    disabled?: boolean;
    children: React.ReactNode;
}

export function PrimaryButton({ type = 'button', disabled, children }: PrimaryButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled}
            className="w-full bg-primary-container text-on-primary py-5 rounded font-bold text-label-bold uppercase tracking-widest hover:bg-primary transition-colors active:scale-95 disabled:opacity-50 cursor-pointer"
        >
            {children}
        </button>
    );
}
