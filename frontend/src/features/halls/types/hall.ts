import type { UUID } from "../../../shared/types/common";

export interface HallRequest {
    name: string;
    rows: number;
    cols: number;
}

export interface HallResponse {
    id: UUID;
    name: string;
    rows: number;
    cols: number;
}