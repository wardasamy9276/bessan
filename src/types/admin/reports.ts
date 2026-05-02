import type { BaseResponse, Meta } from "../pagination";

export interface AdminReport {
    id: number;
    name: string; // Localized name for table
    details: string; // Localized details
    name_ar: string;
    name_en: string;
    details_ar: string;
    details_en: string;
    file: string; // URL
    size: string;
    created_at: string;
}

export interface AdminReportsResponse extends BaseResponse {
    data: AdminReport[];
    pagination: Meta | null;
}

export interface AdminReportDetailResponse extends BaseResponse {
    data: AdminReport;
}

export interface AdminReportFormData {
    name_ar: string;
    name_en: string;
    details_ar: string;
    details_en: string;
    file?: FileList;
}

export interface ReportsAdminStore {
    isModalOpen: boolean;
    editingItem: AdminReport | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminReport | null;
    meta: Meta;
    reports: AdminReport[];

    // Actions
    handleGetReports: (page: number) => Promise<AdminReportsResponse>;
    handleCreateReport: (data: AdminReportFormData) => Promise<BaseResponse>;
    handleUpdateReport: (id: number, data: AdminReportFormData) => Promise<BaseResponse>;
    handleDeleteReport: (id: number) => Promise<BaseResponse>;

    openAdd: () => void;
    openEdit: (item: AdminReport) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminReport) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => Promise<void>;
}
