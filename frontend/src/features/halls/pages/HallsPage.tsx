import { useState } from 'react';
import { useHalls } from '../hooks/useHalls';
import { AddHallModal } from '../components/AddHallModal';
import { DeleteHallModal } from '../components/DeleteHallModal';
import { IconTrash } from '@tabler/icons-react';
import type { HallResponse } from '../types/hall';

export function HallsPage() {
    const { halls, loading, error } = useHalls();
    const [showAdd, setShowAdd] = useState(false);
    const [deleteHall, setDeleteHall] = useState<HallResponse | null>(null);

    const handleCreated = () => {
        setShowAdd(false);
    };
    const handleDeleted = () => {
        setDeleteHall(null);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-headline-lg font-bold">Halls</h1>
                    <p className="text-body-md text-on-surface-variant mt-1">Manage cinema halls and seating layout.</p>
                </div>
                <button
                    onClick={() => setShowAdd(true)}
                    className="w-full sm:w-auto bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-widest px-5 py-3 sm:py-2.5 rounded-lg hover:bg-primary transition-colors cursor-pointer"
                >
                    + Add Hall
                </button>
            </div>

            {showAdd && <AddHallModal onClose={() => setShowAdd(false)} onCreated={handleCreated} />}
            {deleteHall && <DeleteHallModal hall={deleteHall} onClose={() => setDeleteHall(null)} onDeleted={handleDeleted} />}

            {loading && (
                <div className="space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="h-16 rounded-xl bg-surface-container animate-pulse" />
                    ))}
                </div>
            )}

            {error && (
                <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                    Failed to load halls. Please try again later.
                </div>
            )}

            {!loading &&
                !error &&
                (halls?.length === 0 ? (
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow p-10 text-center">
                        <p className="text-on-surface-variant text-body-md">No halls yet. Add your first one.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid gap-3 md:hidden">
                            {halls?.map((hall) => (
                                <article
                                    key={hall.id}
                                    className="bg-surface-container-lowest rounded-xl cinematic-shadow border border-outline-variant p-4"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h2 className="font-serif font-semibold text-body-lg text-on-surface truncate">{hall.name}</h2>
                                            <p className="text-body-sm text-on-surface-variant mt-1">
                                                {hall.rows} × {hall.cols} grid
                                            </p>
                                        </div>
                                        <span className="shrink-0 bg-surface-container text-on-surface-variant text-label-sm font-bold px-2.5 py-1 rounded-full">
                                            {hall.rows * hall.cols} seats
                                        </span>
                                    </div>

                                    <button
                                        onClick={() => setDeleteHall(hall)}
                                        className="mt-4 w-full inline-flex items-center justify-center gap-1.5 text-error border border-error/30 rounded-lg px-4 py-2.5 hover:bg-error-container transition-colors cursor-pointer font-bold uppercase tracking-wider text-xs"
                                    >
                                        <IconTrash size={15} /> Delete Hall
                                    </button>
                                </article>
                            ))}
                        </div>

                        <div className="hidden md:block bg-surface-container-lowest rounded-2xl cinematic-shadow overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-outline-variant">
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Name</th>
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Grid</th>
                                        <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-outline text-xs">Capacity</th>
                                        <th className="px-6 py-4" />
                                    </tr>
                                </thead>
                                <tbody>
                                    {halls?.map((hall, i) => (
                                        <tr
                                            key={hall.id}
                                            className={`${i !== halls.length - 1 ? 'border-b border-outline-variant' : ''} hover:bg-surface-container transition-colors`}
                                        >
                                            <td className="px-6 py-4 font-serif font-semibold text-on-surface">{hall.name}</td>
                                            <td className="px-6 py-4 text-body-md text-on-surface-variant">
                                                {hall.rows} × {hall.cols}
                                            </td>
                                            <td className="px-6 py-4 text-body-md text-on-surface-variant">{hall.rows * hall.cols} seats</td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => setDeleteHall(hall)}
                                                    className="inline-flex items-center gap-1.5 text-error hover:opacity-70 transition-opacity cursor-pointer font-bold uppercase tracking-wider text-xs"
                                                >
                                                    <IconTrash size={15} /> Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                ))}
        </div>
    );
}
