import { ScreenCurve } from "./ScreenCurve";

interface SeatMapProps {
  rows: number;
  cols: number;
  bookedSeats: Set<number>;
  selected: string | null;
  onSelect: (seatId: string) => void;
}

function rowLabel(index: number): string {
    return String.fromCharCode(65 + index);
}

export function SeatMap({ rows, cols, bookedSeats, selected, onSelect }: SeatMapProps) {
    return (
        <div className="flex flex-col items-center gap-10">
            <ScreenCurve />
            <div className="overflow-x-auto w-full">
                <div className="flex flex-col gap-2.5 min-w-fit mx-auto w-fit">
                    {Array.from({ length: rows }, (_, r) => (
                        <div key={r} className="flex items-center gap-2">
                            <span className="w-6 text-label-sm font-bold text-on-surface-variant text-right shrink-0">{rowLabel(r)}</span>
                            {Array.from({ length: cols }, (_, c) => {
                                const seatId = `${rowLabel(r)}${c + 1}`;
                                const seatNumber = r * cols + c + 1;
                                const isOccupied = bookedSeats.has(seatNumber);
                                const isSelected = selected === seatId;

                                if (isOccupied) {
                                    return (
                                        <div
                                            key={c}
                                            title={seatId}
                                            className="w-8 h-8 rounded-t-lg bg-surface-container-highest seat-occupied cursor-not-allowed"
                                        />
                                    );
                                }

                                return (
                                    <button
                                        key={c}
                                        onClick={() => onSelect(seatId)}
                                        title={seatId}
                                        className={`w-8 h-8 rounded-t-lg border-2 transition-all cursor-pointer ${
                                            isSelected
                                                ? 'bg-primary border-primary scale-105'
                                                : 'border-outline-variant hover:border-primary hover:bg-surface-container'
                                        }`}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-label-sm text-on-surface-variant border-t border-outline-variant pt-6 w-full">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-t border-2 border-outline-variant" />
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-t bg-primary" />
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-t bg-surface-container-highest seat-occupied" />
                    <span>Unavailable</span>
                </div>
            </div>
        </div>
    );
}
