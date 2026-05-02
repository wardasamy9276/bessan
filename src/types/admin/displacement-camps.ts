import type { BaseResponse, Meta } from '../pagination';

export interface DisplacementCamp {
    id: number;
    camp_name: string;
    family_name: string;
    national_id: string;
    phone: string;
    gender: string;
    wifeName?: string;
    wifeNationalId?: string;
    age?: number;
    marital_status: string;
    date_of_birth?: string;
    contact_method: string;
    spouse_name?: string;
    spouse_id?: string;
    has_disability?: string;
    disability_type?: string;
    original_governorate?: string;
    displacement_cause?: string;
    displacement_date?: string;
    camp_location?: string;
    members_count?: number;
    needs?: string[];
    chronic_diseases?: string[];
    created_at: string;
    updated_at: string;
}

export interface DisplacementCampFormData {
    camp_name: string;
    family_name: string;
    national_id: string;
    phone: string;
    gender: string;
    wifeName?: string;
    wifeNationalId?: string;
    age?: number;
    marital_status: string;
    date_of_birth?: string;
    contact_method: string;
    spouse_name?: string;
    spouse_id?: string;
    has_disability?: string;
    disability_type?: string;
    original_governorate?: string;
    displacement_cause?: string;
    displacement_date?: string;
    camp_location?: string;
    members_count?: number;
    needs?: string;
    chronic_diseases?: string;
}

export interface DisplacementCampListResponse extends BaseResponse {
    data: DisplacementCamp[];
    pagination: Meta;
}

export interface DisplacementCampDetailResponse extends BaseResponse {
    data: DisplacementCamp;
}

export interface DisplacementCampsStore {
    isModalOpen: boolean;
    editingItem: DisplacementCamp | null;
    isDeleteModalOpen: boolean;
    itemToDelete: DisplacementCamp | null;
    items: DisplacementCamp[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: DisplacementCamp) => void;
    closeModal: () => void;
    openDeleteModal: (item: DisplacementCamp) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<DisplacementCampListResponse>;
    handleCreateItem: (data: DisplacementCampFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: DisplacementCampFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
