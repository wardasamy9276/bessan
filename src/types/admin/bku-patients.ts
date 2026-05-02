import type { BaseResponse, Meta } from '../pagination';

export interface BkuPatient {
    id: number;
    full_name: string;
    national_id: string;
    age: number;
    gender: string;
    phone: string;
    medical_diagnosis_image?: string;
    diagnosis_date?: string;
    diet_type?: string;
    medical_report?: string;
    needs?: string[];
    created_at: string;
    updated_at: string;
}

export interface BkuPatientFormData {
    full_name: string;
    national_id: string;
    age: number;
    gender: string;
    phone: string;
    diagnosis_date?: string;
    diet_type?: string;
    needs?: string;
    medical_diagnosis_image?: FileList;
    medical_report?: FileList;
}

export interface BkuPatientListResponse extends BaseResponse {
    data: BkuPatient[];
    pagination: Meta;
}

export interface BkuPatientDetailResponse extends BaseResponse {
    data: BkuPatient;
}

export interface BkuPatientsStore {
    isModalOpen: boolean;
    editingItem: BkuPatient | null;
    isDeleteModalOpen: boolean;
    itemToDelete: BkuPatient | null;
    items: BkuPatient[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: BkuPatient) => void;
    closeModal: () => void;
    openDeleteModal: (item: BkuPatient) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<BkuPatientListResponse>;
    handleCreateItem: (data: BkuPatientFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: BkuPatientFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
