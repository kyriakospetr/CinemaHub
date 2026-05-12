export const ScreenCurve = () => (
    <div className="w-full flex flex-col items-center gap-2">
        <svg viewBox="0 0 600 56" className="w-full h-14" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="screenFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#bc001f" stopOpacity="0.10" />
                    <stop offset="100%" stopColor="#bc001f" stopOpacity="0" />
                </linearGradient>
                <filter id="screenGlow" x="-10%" y="-100%" width="120%" height="300%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <path d="M0,56 L0,46 Q300,4 600,46 L600,56 Z" fill="url(#screenFill)" />
            <path d="M0,46 Q300,4 600,46" fill="none" stroke="#bc001f" strokeWidth="2.5" filter="url(#screenGlow)" />
        </svg>
        <span className="text-label-sm font-bold text-outline uppercase tracking-widest">Screen</span>
    </div>
);