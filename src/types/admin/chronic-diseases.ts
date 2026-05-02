import type { BaseResponse, Meta } from '../pagination';

export interface ChronicDisease {
    id: number;
    full_name: string;
    national_id: string;
    numberOfIndividuals: string;
    wifeName?: string;
    wifeNationalId?: string;
    date_of_birth?: string;
    age: number;
    gender: string;
    phone: string;
    disease_type?: string;
    disease_level?: string;
    medications?: string;
    additional_needs?: string[];
    medical_report?: string;
    created_at: string;
    updated_at: string;
}

export interface ChronicDiseaseFormData {
    full_name: string;
    national_id: string;
    numberOfIndividuals: string;
    wifeName?: string;
    wifeNationalId?: string;
    date_of_birth?: string;
    age: number;
    gender: string;
    phone: string;
    disease_type?: string;
    disease_level?: string;
    medications?: string;
    additional_needs?: string;
    medical_report?: FileList;
}

export interface ChronicDiseaseListResponse extends BaseResponse {
    data: ChronicDisease[];
    pagination: Meta;
}

export interface ChronicDiseaseDetailResponse extends BaseResponse {
    data: ChronicDisease;
}

export interface ChronicDiseasesStore {
    isModalOpen: boolean;
    editingItem: ChronicDisease | null;
    isDeleteModalOpen: boolean;
    itemToDelete: ChronicDisease | null;
    items: ChronicDisease[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: ChronicDisease) => void;
    closeModal: () => void;
    openDeleteModal: (item: ChronicDisease) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<ChronicDiseaseListResponse>;
    handleCreateItem: (data: ChronicDiseaseFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: ChronicDiseaseFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
