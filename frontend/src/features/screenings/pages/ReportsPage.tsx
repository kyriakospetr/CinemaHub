import { IconCalendarStats, IconChartBar, IconMovie, IconTicket } from '@tabler/icons-react';
import { CATEGORY_BADGE } from '../../movies/constants/movie';
import { formatDateLong, formatTime } from '../../../shared/utils/time';
import { useScreeningReports } from '../hooks/useScreeningReports';
import type { ReportResponse } from '../types/screening';

function capacityOf({ screening }: ReportResponse) {
    const rows = Number(screening.hall.rows);
    const cols = Number(screening.hall.cols);
    if (!Number.isFinite(rows) || !Number.isFinite(cols)) return 0;
    return rows * cols;
}

function bookedCountOf(report: ReportResponse) {
    const count = Number(report.bookedSeatsCount ?? 0);
    return Number.isFinite(count) ? count : 0;
}

function occupancyOf(report: ReportResponse) {
    const capacity = capacityOf(report);
    if (capacity === 0) return 0;
    return Math.round((bookedCountOf(report) / capacity) * 100);
}

function SummaryCard({
    label,
    value,
    detail,
    icon,
}: {
    label: string;
    value: string;
    detail: string;
    icon: React.ReactNode;
}) {
    return (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl cinematic-shadow p-5">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-label-sm font-bold uppercase tracking-wider text-outline">{label}</p>
                    <p className="font-serif text-headline-md font-bold text-on-surface mt-1">{value}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                    {icon}
                </div>
            </div>
            <p className="text-body-sm text-on-surface-variant mt-3">{detail}</p>
        </div>
    );
}

function OccupancyBar({ value }: { value: number }) {
    return (
        <div className="flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(value, 100)}%` }} />
            </div>
            <span className="w-10 text-right text-label-sm font-bold text-on-surface">{value}%</span>
        </div>
    );
}

function MobileReportCard({ report }: { report: ReportResponse }) {
    const { screening } = report;
    const bookedSeatCounts = bookedCountOf(report);
    const occupancy = occupancyOf(report);
    const capacity = capacityOf(report);

    return (
        <article className="bg-surface-container-lowest border border-outline-variant rounded-xl cinematic-shadow p-4 space-y-4">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <span className={`inline-block text-label-sm font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 ${CATEGORY_BADGE[screening.movie.category]}`}>
                        {screening.movie.category}
                    </span>
                    <h2 className="font-serif text-body-lg font-bold text-on-surface truncate">{screening.movie.title}</h2>
                    <p className="text-body-sm text-on-surface-variant mt-1">
                        {screening.hall.name} · {formatTime(screening.startTime)}
                    </p>
                </div>
                <div className="text-right shrink-0">
                    <p className="font-serif text-headline-sm font-bold text-primary">{bookedSeatCounts}</p>
                    <p className="text-label-sm text-on-surface-variant">tickets</p>
                </div>
            </div>

            <div className="text-body-sm text-on-surface-variant">
                {formatDateLong(screening.date)}
            </div>

            <div>
                <div className="flex items-center justify-between text-label-sm text-on-surface-variant mb-2">
                    <span>Occupancy</span>
                    <span>
                        {bookedSeatCounts}/{capacity} seats
                    </span>
                </div>
                <OccupancyBar value={occupancy} />
            </div>
        </article>
    );
}

export function ReportsPage() {
    const { reports, loading, error } = useScreeningReports();
    const sortedReports = [...(reports ?? [])].sort((a, b) => bookedCountOf(b) - bookedCountOf(a));
    const totalTickets = sortedReports.reduce((sum, report) => sum + bookedCountOf(report), 0);
    const totalCapacity = sortedReports.reduce((sum, report) => sum + capacityOf(report), 0);
    const averageOccupancy = totalCapacity > 0 ? Math.round((totalTickets / totalCapacity) * 100) : 0;
    const topReport = sortedReports[0];

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 space-y-6">
            <div>
                <h1 className="font-serif text-headline-lg font-bold">Reports</h1>
                <p className="text-body-md text-on-surface-variant mt-1">Ticket activity and occupancy by screening.</p>
            </div>

            {loading && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="h-32 rounded-xl bg-surface-container animate-pulse" />
                        ))}
                    </div>
                    <div className="h-96 rounded-2xl bg-surface-container animate-pulse" />
                </div>
            )}

            {error && (
                <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                    Failed to load reports. Please try again later.
                </div>
            )}

            {!loading &&
                !error &&
                (sortedReports.length === 0 ? (
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow p-10 text-center">
                        <p className="text-on-surface-variant text-body-md">No report data yet.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <SummaryCard
                                label="Tickets"
                                value={String(totalTickets)}
                                detail="Reserved seats across all screenings."
                                icon={<IconTicket size={22} />}
                            />
                            <SummaryCard
                                label="Screenings"
                                value={String(sortedReports.length)}
                                detail="Screenings included in this report."
                                icon={<IconCalendarStats size={22} />}
                            />
                            <SummaryCard
                                label="Occupancy"
                                value={`${averageOccupancy}%`}
                                detail={`${totalTickets} of ${totalCapacity} available seats booked.`}
                                icon={<IconChartBar size={22} />}
                            />
                            <SummaryCard
                                label="Top Film"
                                value={topReport.screening.movie.title}
                                detail={`${bookedCountOf(topReport)} tickets booked.`}
                                icon={<IconMovie size={22} />}
                            />
                        </div>

                        <div className="grid gap-3 md:hidden">
                            {sortedReports.map((report) => (
                                <MobileReportCard key={report.screening.id} report={report} />
                            ))}
                        </div>

                        <div className="hidden md:block bg-surface-container-lowest rounded-2xl cinematic-shadow border border-outline-variant overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-outline-variant">
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Movie</th>
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Date</th>
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Hall</th>
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Tickets</th>
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Occupancy</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedReports.map((report, index) => {
                                        const { screening } = report;
                                        const bookedSeatCounts = bookedCountOf(report);
                                        const occupancy = occupancyOf(report);
                                        const capacity = capacityOf(report);

                                        return (
                                            <tr
                                                key={screening.id}
                                                className={`${index !== sortedReports.length - 1 ? 'border-b border-outline-variant' : ''} hover:bg-surface-container transition-colors`}
                                            >
                                                <td className="px-6 py-4">
                                                    <p className="font-serif font-semibold text-on-surface">{screening.movie.title}</p>
                                                    <p className="text-label-sm text-on-surface-variant">{screening.movie.category}</p>
                                                </td>
                                                <td className="px-6 py-4 text-body-sm text-on-surface-variant">
                                                    {formatDateLong(screening.date)}
                                                    <span className="block text-on-surface font-bold">{formatTime(screening.startTime)}</span>
                                                </td>
                                                <td className="px-6 py-4 text-body-md text-on-surface-variant">{screening.hall.name}</td>
                                                <td className="px-6 py-4">
                                                    <span className="font-serif text-body-lg font-bold text-on-surface">{bookedSeatCounts}</span>
                                                    <span className="text-body-sm text-on-surface-variant"> / {capacity}</span>
                                                </td>
                                                <td className="px-6 py-4 min-w-48">
                                                    <OccupancyBar value={occupancy} />
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                ))}
        </div>
    );
}
