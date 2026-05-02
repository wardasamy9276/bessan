import type { BaseResponse, Meta } from '../pagination';

export interface FamilyData {
    id: number;
    full_name: string;
    family_name?: string;
    national_id?: string;
    date_of_birth?: string;
    age?: number;
    gender?: string;
    wife_name?: string;
    wife_id?: string;
    phone?: string;
    marital_status?: string;
    education_level?: string;
    profession?: string;
    monthly_income?: number;
    governorate?: string;
    district?: string;
    address?: string;
    housing_type?: string;
    rent_cost?: number;
    housing_condition?: string;
    family_members_count?: number;
    children_count?: number;
    disabled_count?: number;
    patients_count?: number;
    students_count?: number;
    id_image?: string;
    housing_proof_image?: string;
    created_at: string;
    updated_at: string;
}

export interface FamilyDataFormData {
    full_name: string;
    family_name?: string;
    national_id?: string;
    date_of_birth?: string;
    age?: number;
    gender?: string;
    wife_name?: string;
    wife_id?: string;
    phone?: string;
    marital_status?: string;
    education_level?: string;
    profession?: string;
    monthly_income?: number;
    governorate?: string;
    district?: string;
    address?: string;
    housing_type?: string;
    rent_cost?: number;
    housing_condition?: string;
    family_members_count?: number;
    children_count?: number;
    disabled_count?: number;
    patients_count?: number;
    students_count?: number;
    id_image?: FileList;
    housing_proof_image?: FileList;
}

export interface FamilyDataListResponse extends BaseResponse {
    data: FamilyData[];
    pagination: Meta;
}

export interface FamilyDataDetailResponse extends BaseResponse {
    data: FamilyData;
}

export interface FamilyDataStore {
    isModalOpen: boolean;
    editingItem: FamilyData | null;
    isDeleteModalOpen: boolean;
    itemToDelete: FamilyData | null;
    items: FamilyData[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: FamilyData) => void;
    closeModal: () => void;
    openDeleteModal: (item: FamilyData) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<FamilyDataListResponse>;
    handleCreateItem: (data: FamilyDataFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: FamilyDataFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
