import type { BaseResponse, Meta } from '../pagination';

export interface InstitutionBeneficiary {
    id: number;
    full_name: string;
    national_id: string;
    phone: string;
    gender: string;
    date_of_birth?: string;
    age_group?: string;
    age?: number;
    marital_status: string;
    spouse_name?: string;
    spouse_id?: string;
    family_members_count?: number;
    has_disabilities?: string;
    contact_method: string;
    alternative_contact?: string;
    service_types?: string[];
    benefit_date?: string;
    benefit_history?: { service: string; date: string }[];
    service_meets_need?: string;
    displacement_location?: string;
    shelter_type?: string;
    benefits?: { type: string; donner: string; date: string }[];
    created_at: string;
    updated_at: string;
}

export interface InstitutionBeneficiaryFormData {
    full_name: string;
    national_id: string;
    phone: string;
    gender: string;
    date_of_birth?: string;
    age_group?: string;
    age?: number;
    marital_status: string;
    spouse_name?: string;
    spouse_id?: string;
    family_members_count?: number;
    has_disabilities?: string;
    contact_method: string;
    alternative_contact?: string;
    service_types?: string;
    benefit_date?: string;
    service_meets_need?: string;
    displacement_location?: string;
    shelter_type?: string;
    benefits?: { type: string; donner: string; date: string }[];
}

export interface InstitutionBeneficiaryListResponse extends BaseResponse {
    data: InstitutionBeneficiary[];
    pagination: Meta;
}

export interface InstitutionBeneficiaryDetailResponse extends BaseResponse {
    data: InstitutionBeneficiary;
}

export interface InstitutionBeneficiariesStore {
    isModalOpen: boolean;
    editingItem: InstitutionBeneficiary | null;
    isDeleteModalOpen: boolean;
    itemToDelete: InstitutionBeneficiary | null;
    items: InstitutionBeneficiary[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: InstitutionBeneficiary) => void;
    closeModal: () => void;
    openDeleteModal: (item: InstitutionBeneficiary) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<InstitutionBeneficiaryListResponse>;
    handleCreateItem: (data: InstitutionBeneficiaryFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: InstitutionBeneficiaryFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
