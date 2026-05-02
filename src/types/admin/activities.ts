import type { BaseResponse, Meta } from '../pagination';

export interface AdminActivity {
    id: number;
    project_id: number;
    name_ar: string;
    name_en: string;
    duration_ar: string;
    duration_en: string;
    description_ar: string;
    description_en: string;
    images: string[];
    created_at: string;
}

export interface AdminActivityFormData {
    project_id: number;
    name_ar: string;
    name_en: string;
    duration_ar: string;
    duration_en: string;
    description_ar: string;
    description_en: string;
    images?: FileList;
    existing_images?: string[];
}

export interface AdminActivityResponse extends BaseResponse {
    data: AdminActivity[];
    pagination: Meta;
}

export interface AdminActivityDetailResponse extends BaseResponse {
    data: AdminActivity;
}

export interface ActivityAdminStore {
    isModalOpen: boolean;
    editingItem: AdminActivity | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminActivity | null;
    activities: AdminActivity[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: AdminActivity) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminActivity) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    // Handlers
    handleGetActivities: (page?: number) => Promise<AdminActivityResponse>;
    handleCreateActivity: (data: AdminActivityFormData) => Promise<BaseResponse>;
    handleUpdateActivity: (id: number, data: AdminActivityFormData) => Promise<BaseResponse>;
    handleDeleteActivity: (id: number) => Promise<BaseResponse>;
}
