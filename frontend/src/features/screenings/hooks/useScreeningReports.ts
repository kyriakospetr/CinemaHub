import { useQuery } from '@tanstack/react-query';
import { getReport } from '../services/screenings';
import type { ReportResponse } from '../types/screening';

export const screeningReportsQueryKey = ['screenings', 'reports'] as const;

export function useScreeningReports() {
    const {
        data: reports,
        isLoading: loading,
        isError: error,
    } = useQuery<ReportResponse[]>({
        queryKey: screeningReportsQueryKey,
        queryFn: getReport,
    });

    return { reports, loading, error } as const;
}
