import type { BaseResponse, Meta } from '../pagination';

export interface Elderly {
    id: number;
    full_name: string;
    national_id: string;
    age?: number;
    wife_name?: string;
    wife_id?: string;
    gender: string;
    phone: string;
    health_condition?: string;
    mobility?: string;
    has_companion?: string;
    special_needs?: string[];
    medical_condition_image?: string;
    created_at: string;
    updated_at: string;
}

export interface ElderlyFormData {
    full_name: string;
    national_id: string;
    age?: number;
    wife_name?: string;
    wife_id?: string;
    gender: string;
    phone: string;
    health_condition?: string;
    mobility?: string;
    has_companion?: string;
    special_needs?: string;
    medical_condition_image?: FileList;
}

export interface ElderlyListResponse extends BaseResponse {
    data: Elderly[];
    pagination: Meta;
}

export interface ElderlyDetailResponse extends BaseResponse {
    data: Elderly;
}

export interface ElderlyStore {
    isModalOpen: boolean;
    editingItem: Elderly | null;
    isDeleteModalOpen: boolean;
    itemToDelete: Elderly | null;
    items: Elderly[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: Elderly) => void;
    closeModal: () => void;
    openDeleteModal: (item: Elderly) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<ElderlyListResponse>;
    handleCreateItem: (data: ElderlyFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: ElderlyFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
