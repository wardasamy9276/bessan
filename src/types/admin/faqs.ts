import type { BaseResponse } from "../pagination";

export interface AdminFaq {
    id: number;
    question_ar: string;
    question_en: string;
    answer_ar: string;
    answer_en: string;
    list_ar?: string[];
    list_en?: string[];
    subAnswer_ar?: string;
    subAnswer_en?: string;
    created_at: string;
}

export interface AdminFaqFormData {
    question_ar: string;
    question_en: string;
    answer_ar: string;
    answer_en: string;
    list_ar?: string[];
    list_en?: string[];
    subAnswer_ar?: string;
    subAnswer_en?: string;
}

export interface AdminFaqResponse extends BaseResponse {
    data: AdminFaq[];
}

export interface AdminFaqDetailResponse extends BaseResponse {
    data: AdminFaq;
}

export interface FaqAdminStore {
    isModalOpen: boolean;
    editingItem: AdminFaq | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminFaq | null;
    faqs: AdminFaq[];

    openAdd: () => void;
    openEdit: (item: AdminFaq) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminFaq) => void;
    closeDeleteModal: () => void;

    // Handlers
    handleGetFaqs: () => Promise<AdminFaqResponse>;
    handleCreateFaq: (data: AdminFaqFormData) => Promise<BaseResponse>;
    handleUpdateFaq: (id: number, data: AdminFaqFormData) => Promise<BaseResponse>;
    handleDeleteFaq: (id: number) => Promise<BaseResponse>;
}
