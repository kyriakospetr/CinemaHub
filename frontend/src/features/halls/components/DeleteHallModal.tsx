import { Modal } from '../../../shared/ui/Modal';
import type { HallResponse } from '../types/hall';
import { useDeleteHall } from '../hooks/useHallMutations';

interface Props {
    hall: HallResponse;
    onClose: () => void;
    onDeleted: (id: string) => void;
}

export function DeleteHallModal({ hall, onClose, onDeleted }: Props) {
    const deleteHall = useDeleteHall();

    const handleDelete = async () => {
        try {
            await deleteHall.mutateAsync(hall.id);
            onDeleted(hall.id);
        } catch {
            return;
        }
    };

    return (
        <Modal title="Delete Hall" onClose={onClose} size="sm">
            <div className="p-6 space-y-5">
                <p className="text-body-md text-on-surface-variant">
                    Are you sure you want to delete <span className="text-on-surface font-semibold">{hall.name}</span>? This action cannot be undone.
                </p>
                {deleteHall.isError && <p className="text-error text-label-sm">Something went wrong. Please try again.</p>}
                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleteHall.isPending}
                        className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider text-on-surface-variant border border-outline-variant hover:bg-surface-container transition-colors cursor-pointer disabled:opacity-40"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={deleteHall.isPending}
                        className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider bg-error text-on-error hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {deleteHall.isPending ? 'Deleting…' : 'Delete'}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
