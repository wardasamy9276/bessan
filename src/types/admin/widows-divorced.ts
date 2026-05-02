import type { BaseResponse, Meta } from '../pagination';

export interface WidowDivorced {
    id: number;
    full_name: string;
    national_id: string;
    phone: string;
    gender: string;
    date_of_birth?: string;
    status: string;
    children_count?: number;
    income_source?: string;
    needs?: string[];
    divorce_or_death_document?: string;
    address: string;
    health_condition?: string;
    health_report_image?: string;
    created_at: string;
    updated_at: string;
}

export interface WidowDivorcedFormData {
    full_name: string;
    national_id: string;
    phone: string;
    gender: string;
    date_of_birth?: string;
    status: string;
    children_count?: number;
    income_source?: string;
    needs?: string;
    address: string;
    health_condition?: string;
    divorce_or_death_document?: FileList;
    health_report_image?: FileList;
}

export interface WidowDivorcedListResponse extends BaseResponse {
    data: WidowDivorced[];
    pagination: Meta;
}

export interface WidowDivorcedDetailResponse extends BaseResponse {
    data: WidowDivorced;
}

export interface WidowsDivorcedStore {
    isModalOpen: boolean;
    editingItem: WidowDivorced | null;
    isDeleteModalOpen: boolean;
    itemToDelete: WidowDivorced | null;
    items: WidowDivorced[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: WidowDivorced) => void;
    closeModal: () => void;
    openDeleteModal: (item: WidowDivorced) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<WidowDivorcedListResponse>;
    handleCreateItem: (data: WidowDivorcedFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: WidowDivorcedFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
