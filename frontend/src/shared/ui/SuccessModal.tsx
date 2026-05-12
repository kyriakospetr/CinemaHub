import type { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
  primaryButtonText: string;
  onPrimaryClick: () => void;
}

export function SuccessModal({ icon, title, description, primaryButtonText, onPrimaryClick }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-surface-container-lowest rounded-2xl cinematic-shadow p-8 max-w-sm w-full mx-4 flex flex-col items-center gap-6 text-center">
        <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h2 className="font-serif text-headline-sm font-bold text-on-surface">
            {title}
          </h2>
          <p className="text-body-md text-on-surface-variant mt-2">
            {description}
          </p>
        </div>
        <button
          onClick={onPrimaryClick}
          className="w-full bg-primary-container text-on-primary font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-primary transition-colors cursor-pointer"
        >
          {primaryButtonText}
        </button>
      </div>
    </div>
  );
}
