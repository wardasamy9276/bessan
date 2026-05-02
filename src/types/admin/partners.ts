import type { BaseResponse, Meta } from '../pagination';

export interface AdminPartner {
    id: number;
    image: string;
    created_at: string;
}

export interface AdminPartnerFormData {
    image?: FileList;
}

export interface AdminPartnerResponse extends BaseResponse {
    data: AdminPartner[];
    pagination: Meta;
}

export interface AdminPartnerDetailResponse extends BaseResponse {
    data: AdminPartner;
}

export interface PartnerAdminStore {
    isModalOpen: boolean;
    editingItem: AdminPartner | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminPartner | null;
    partners: AdminPartner[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: AdminPartner) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminPartner) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    // Handlers
    handleGetPartners: (page?: number) => Promise<AdminPartnerResponse>;
    handleCreatePartner: (data: AdminPartnerFormData) => Promise<BaseResponse>;
    handleUpdatePartner: (id: number, data: AdminPartnerFormData) => Promise<BaseResponse>;
    handleDeletePartner: (id: number) => Promise<BaseResponse>;
}
