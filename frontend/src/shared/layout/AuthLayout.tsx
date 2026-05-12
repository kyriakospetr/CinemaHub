import { Outlet } from 'react-router-dom';

export function SignUpLayout() {
    return (
        <div className="min-h-dvh flex flex-col bg-surface">
            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-4xl bg-surface-container-lowest rounded-xl overflow-hidden cinematic-shadow">
                    {/* Mobile: short image banner at top */}
                    <div className="md:hidden h-44 overflow-hidden bg-[#0d1512] flex flex-col items-center justify-center gap-3 p-6">
                        <img
                            src="/logo.png"
                            alt="CinemaHub"
                            className="w-36 h-auto drop-shadow-xl"
                        />
                        <p className="text-white/80 text-body-md text-center">
                            Experience the magic of the big screen.
                        </p>
                    </div>

                    {/* Desktop: two-column grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="hidden md:flex relative min-h-[520px] overflow-hidden bg-[#0d1512] items-center justify-center p-8">
                            <img
                                src="/logo.png"
                                alt="CinemaHub"
                                className="w-56 h-auto drop-shadow-2xl"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-8 pt-20">
                                <h2 className="text-white font-serif text-headline-xl font-bold leading-tight">
                                    Experience the magic of the big screen.
                                </h2>
                            </div>
                        </div>

                        <div className="p-6 md:p-8 flex flex-col justify-center">
                            <Outlet />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
