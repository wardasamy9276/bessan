import type { BaseResponse, Meta } from '../pagination';

export interface AdminTeam {
    id: number;
    name_ar: string;
    name_en: string;
    position_ar: string;
    position_en: string;
    degree_ar: string;
    degree_en: string;
    job_title_ar: string;
    job_title_en: string;
    image: string;
    created_at: string;
}

export interface AdminTeamFormData {
    name_ar: string;
    name_en: string;
    position_ar: string;
    position_en: string;
    degree_ar: string;
    degree_en: string;
    job_title_ar: string;
    job_title_en: string;
    image?: FileList;
}

export interface AdminTeamResponse extends BaseResponse {
    data: AdminTeam[];
    pagination: Meta;
}

export interface AdminTeamDetailResponse extends BaseResponse {
    data: AdminTeam;
}

export interface TeamAdminStore {
    isModalOpen: boolean;
    editingItem: AdminTeam | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminTeam | null;
    team: AdminTeam[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: AdminTeam) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminTeam) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    // Handlers
    handleGetTeam: (page?: number) => Promise<AdminTeamResponse>;
    handleCreateTeam: (data: AdminTeamFormData) => Promise<BaseResponse>;
    handleUpdateTeam: (id: number, data: AdminTeamFormData) => Promise<BaseResponse>;
    handleDeleteTeam: (id: number) => Promise<BaseResponse>;
}
