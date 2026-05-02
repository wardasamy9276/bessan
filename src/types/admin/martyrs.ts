import type { BaseResponse, Meta } from '../pagination';

export interface Martyr {
    id: number;
    full_name: string;
    national_id: string;
    gender: string;
    phone: string;
    wifeName?: string;
    wifeNationalId?: string;
    age?: number;
    date_of_birth?: string;
    martyrdom_date?: string;
    martyrdom_place?: string;
    martyrdom_cause?: string;
    dependent_family_members: number;
    family_economic_status?: string;
    needs?: string[];
    created_at: string;
    updated_at: string;
}

export interface MartyrFormData {
    full_name: string;
    national_id: string;
    gender: string;
    phone: string;
    wifeName?: string;
    wifeNationalId?: string;
    age?: number;
    date_of_birth?: string;
    martyrdom_date?: string;
    martyrdom_place?: string;
    martyrdom_cause?: string;
    dependent_family_members: number;
    family_economic_status?: string;
    needs?: string;
}

export interface MartyrListResponse extends BaseResponse {
    data: Martyr[];
    pagination: Meta;
}

export interface MartyrDetailResponse extends BaseResponse {
    data: Martyr;
}

export interface MartyrsStore {
    isModalOpen: boolean;
    editingItem: Martyr | null;
    isDeleteModalOpen: boolean;
    itemToDelete: Martyr | null;
    items: Martyr[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: Martyr) => void;
    closeModal: () => void;
    openDeleteModal: (item: Martyr) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<MartyrListResponse>;
    handleCreateItem: (data: MartyrFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: MartyrFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
