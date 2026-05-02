import type { BaseResponse, Meta } from '../pagination';

export interface DamageAssessment {
    id: number;
    head_of_family_name: string;
    address: string;
    phone: string;
    damage_type?: string;
    damage_details?: string;
    affected_count?: number;
    damage_images?: string[];
    civil_defense_report?: string;
    urgent_needs?: string[];
    created_at: string;
    updated_at: string;
}

export interface DamageAssessmentFormData {
    head_of_family_name: string;
    address: string;
    phone: string;
    damage_type?: string;
    damage_details?: string;
    affected_count?: number;
    urgent_needs?: string;
    damage_images?: FileList;
    civil_defense_report?: FileList;
}

export interface DamageAssessmentListResponse extends BaseResponse {
    data: DamageAssessment[];
    pagination: Meta;
}

export interface DamageAssessmentDetailResponse extends BaseResponse {
    data: DamageAssessment;
}

export interface DamageAssessmentsStore {
    isModalOpen: boolean;
    editingItem: DamageAssessment | null;
    isDeleteModalOpen: boolean;
    itemToDelete: DamageAssessment | null;
    items: DamageAssessment[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: DamageAssessment) => void;
    closeModal: () => void;
    openDeleteModal: (item: DamageAssessment) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<DamageAssessmentListResponse>;
    handleCreateItem: (data: DamageAssessmentFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: DamageAssessmentFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
