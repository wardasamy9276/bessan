import type { BaseResponse, Meta } from '../pagination';

export interface Injured {
    id: number;
    full_name: string;
    national_id: string;
    age?: number;
    gender: string;
    phone: string;
    injury_type?: string;
    injury_degree?: string;
    injury_date?: string;
    injury_location?: string;
    medical_report?: string;
    needs?: string[];
    created_at: string;
    updated_at: string;
}

export interface InjuredFormData {
    full_name: string;
    national_id: string;
    age?: number;
    gender: string;
    phone: string;
    injury_type?: string;
    injury_degree?: string;
    injury_date?: string;
    injury_location?: string;
    needs?: string;
    medical_report?: FileList;
}

export interface InjuredListResponse extends BaseResponse {
    data: Injured[];
    pagination: Meta;
}

export interface InjuredDetailResponse extends BaseResponse {
    data: Injured;
}

export interface InjuredStore {
    isModalOpen: boolean;
    editingItem: Injured | null;
    isDeleteModalOpen: boolean;
    itemToDelete: Injured | null;
    items: Injured[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: Injured) => void;
    closeModal: () => void;
    openDeleteModal: (item: Injured) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<InjuredListResponse>;
    handleCreateItem: (data: InjuredFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: InjuredFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
