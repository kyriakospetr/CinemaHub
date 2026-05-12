export function Footer() {
    return (
        <footer className="mt-auto shrink-0 border-t border-outline-variant bg-surface-container-low">
            <div className="min-h-14 max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-label-sm text-on-surface-variant">
                <p className="font-bold text-on-surface">CinemaHub</p>
                <p>&copy; {new Date().getFullYear()} Personal cinema booking project</p>
            </div>
        </footer>
    );
}
