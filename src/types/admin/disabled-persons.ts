import type { BaseResponse, Meta } from '../pagination';
export interface DisabledPerson {
    id: number;
    full_name: string;
    national_id: string;
    phone: string;
    gender: string;
    wifeName?: string;
    wifeNationalId?: string;
    age: number;
    date_of_birth?: string;
    disability_type?: string;
    disability_degree?: string;
    assistance_needs?: string[];
    medical_report?: string;
    address: string;
    created_at: string;
    updated_at: string;
}

export interface DisabledPersonFormData {
    full_name: string;
    national_id: string;
    phone: string;
    gender: string;
    wifeName?: string;
    wifeNationalId?: string;
    age: number;
    date_of_birth?: string;
    disability_type?: string;
    disability_degree?: string;
    assistance_needs?: string;
    address: string;
    medical_report?: FileList;
}

export interface DisabledPersonListResponse extends BaseResponse {
    data: DisabledPerson[];
    pagination: Meta;
}

export interface DisabledPersonDetailResponse extends BaseResponse {
    data: DisabledPerson;
}

export interface DisabledPersonsStore {
    isModalOpen: boolean;
    editingItem: DisabledPerson | null;
    isDeleteModalOpen: boolean;
    itemToDelete: DisabledPerson | null;
    items: DisabledPerson[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: DisabledPerson) => void;
    closeModal: () => void;
    openDeleteModal: (item: DisabledPerson) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<DisabledPersonListResponse>;
    handleCreateItem: (data: DisabledPersonFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: DisabledPersonFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
