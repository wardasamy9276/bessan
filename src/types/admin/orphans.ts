import type { BaseResponse, Meta } from '../pagination';

export interface Orphan {
    id: number;
    full_name: string;
    date_of_birth?: string;
    age?: string;
    gender?: string;
    national_id?: string;
    school_grade?: string;
    orphan_of?: string;
    death_date?: string;
    death_cause?: string;
    guardian?: string;
    father_name?: string;
    father_id?: string;
    mother_name?: string;
    mother_id?: string;
    family_members_count?: string;
    governorate?: string;
    neighborhood?: string;
    phone_number?: string;
    wallet_number?: string;
    wallet_owner_name?: string;
    guardian_name?: string;
    guardian_id?: string;
    alternative_phone_number?: string;
    guardian_relationship?: string;
    legal_guardian_id?: string;
    needs?: string[];
    created_at: string;
    updated_at: string;
}

export interface OrphanFormData {
    full_name: string;
    date_of_birth?: string;
    age?: string;
    gender?: string;
    national_id?: string;
    school_grade?: string;
    orphan_of?: string;
    death_date?: string;
    death_cause?: string;
    guardian?: string;
    father_name?: string;
    father_id?: string;
    mother_name?: string;
    mother_id?: string;
    family_members_count?: string;
    governorate?: string;
    neighborhood?: string;
    phone_number?: string;
    wallet_number?: string;
    wallet_owner_name?: string;
    guardian_name?: string;
    guardian_id?: string;
    alternative_phone_number?: string;
    guardian_relationship?: string;
    legal_guardian_id?: string;
    needs?: string;
}

export interface OrphanListResponse extends BaseResponse {
    data: Orphan[];
    pagination: Meta;
}

export interface OrphanDetailResponse extends BaseResponse {
    data: Orphan;
}

export interface OrphansStore {
    isModalOpen: boolean;
    editingItem: Orphan | null;
    isDeleteModalOpen: boolean;
    itemToDelete: Orphan | null;
    items: Orphan[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: Orphan) => void;
    closeModal: () => void;
    openDeleteModal: (item: Orphan) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<OrphanListResponse>;
    handleCreateItem: (data: OrphanFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: OrphanFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
