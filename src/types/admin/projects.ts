import type { BaseResponse, Meta } from '../pagination';
import type { AdminActivity } from './activities';

export interface AdminProject {
    id: number;
    program_id: number;
    name_ar: string;
    name_en: string;
    duration_ar: string;
    duration_en: string;
    target_area_ar: string;
    target_area_en: string;
    donor_name_ar: string;
    donor_name_en: string;
    target_group_ar: string;
    target_group_en: string;
    description_ar: string;
    description_en: string;
    images?: string[];
    activities?: AdminActivity[];
    created_at: string;
}

export interface AdminProjectFormData {
    program_id: number;
    name_ar: string;
    name_en: string;
    duration_ar: string;
    duration_en: string;
    target_area_ar: string;
    target_area_en: string;
    donor_name_ar: string;
    donor_name_en: string;
    target_group_ar: string;
    target_group_en: string;
    description_ar: string;
    description_en: string;
    images?: FileList;
}

export interface AdminProjectResponse extends BaseResponse {
    data: AdminProject[];
    pagination: Meta;
}

export interface AdminProjectDetailResponse extends BaseResponse {
    data: AdminProject;
}

export interface ProjectAdminStore {
    isModalOpen: boolean;
    editingItem: AdminProject | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminProject | null;
    projects: AdminProject[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: AdminProject) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminProject) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    // Handlers
    handleGetProjects: (page?: number) => Promise<AdminProjectResponse>;
    handleCreateProject: (data: AdminProjectFormData) => Promise<BaseResponse>;
    handleUpdateProject: (id: number, data: AdminProjectFormData) => Promise<BaseResponse>;
    handleDeleteProject: (id: number) => Promise<BaseResponse>;
}
