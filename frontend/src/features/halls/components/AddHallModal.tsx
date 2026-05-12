import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { FormInput } from '../../../shared/ui/FormInput';
import { Modal } from '../../../shared/ui/Modal';
import type { HallResponse } from '../types/hall';
import { hallSchema } from '../schemas/hall';
import { useCreateHall } from '../hooks/useHallMutations';

type FormInput = z.input<typeof hallSchema>;
type FormOutput = z.output<typeof hallSchema>;

interface Props {
    onClose: () => void;
    onCreated: (hall: HallResponse) => void;
}

export function AddHallModal({ onClose, onCreated }: Props) {
    const [serverError, setServerError] = useState<string | null>(null);
    const createHall = useCreateHall();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        control,
    } = useForm<FormInput, unknown, FormOutput>({
        resolver: zodResolver(hallSchema),
        defaultValues: { name: '', rows: undefined, cols: undefined },
    });

    const rows = useWatch({ control, name: 'rows' });
    const cols = useWatch({ control, name: 'cols' });
    const capacity = (Number(rows) || 0) * (Number(cols) || 0);

    const onSubmit = handleSubmit(async (data) => {
        setServerError(null);
        try {
            const hall = await createHall.mutateAsync(data);
            onCreated(hall);
        } catch {
            setServerError('A hall with the same name already exists');
        }
    });

    return (
        <Modal title="Add Hall" onClose={onClose} size="sm">
            <form onSubmit={onSubmit} className="p-6 space-y-5">
                <FormInput id="name" label="Name" placeholder="e.g. Hall A" registration={register('name')} error={errors.name?.message} />

                <div className="grid grid-cols-2 gap-4">
                    <FormInput id="rows" label="Rows" type="number" placeholder="10" registration={register('rows')} error={errors.rows?.message} />
                    <FormInput id="cols" label="Cols" type="number" placeholder="15" registration={register('cols')} error={errors.cols?.message} />
                </div>

                {capacity > 0 && (
                    <p className="text-label-sm text-on-surface-variant -mt-2">
                        Total capacity: <span className="text-on-surface font-semibold">{capacity} seats</span>
                    </p>
                )}

                {serverError && <p className="text-error text-label-sm">{serverError}</p>}

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider text-on-surface-variant border border-outline-variant hover:bg-surface-container transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting || createHall.isPending}
                        className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider bg-primary-container text-on-primary hover:bg-primary transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {isSubmitting || createHall.isPending ? 'Creating…' : 'Create Hall'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
