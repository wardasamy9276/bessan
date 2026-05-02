import type { Meta } from "../pagination";

export interface Report {
    id: number;
    name: string;
    details: string;
    created_at: string;
    size: string;
    file: string;
}


export interface ReportsClientStore {
    reports: Report[];
    meta: Meta;
    handleGetReports: (page: number) => Promise<Report[]>;
    setPage: (page: number) => Promise<void>;
}