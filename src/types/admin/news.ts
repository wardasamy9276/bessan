import type { BaseResponse, Meta } from '../pagination';

export interface AdminNews {
    id: number;
    title_ar: string;
    title_en: string;
    content_ar: string;
    content_en: string;
    main_image: string;
    gallery?: string[];
    video?: string | null;
    published_at: string;
    created_at: string;
}

export interface AdminNewsFormData {
    title_ar: string;
    title_en: string;
    content_ar: string;
    content_en: string;
    published_at: string;
    main_image?: FileList;
    images?: FileList;
    video?: FileList;
}

export interface AdminNewsResponse extends BaseResponse {
    data: AdminNews[];
    pagination: Meta;
}

export interface AdminNewsDetailResponse extends BaseResponse {
    data: AdminNews;
}

export interface NewsAdminStore {
    isModalOpen: boolean;
    editingItem: AdminNews | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminNews | null;
    news: AdminNews[];
    meta: Meta;

    openAdd: () => void;
    openEdit: (item: AdminNews) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminNews) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    // Handlers
    handleGetNews: (page?: number) => Promise<AdminNewsResponse>;
    handleCreateNews: (data: AdminNewsFormData) => Promise<BaseResponse>;
    handleUpdateNews: (id: number, data: AdminNewsFormData) => Promise<BaseResponse>;
    handleDeleteNews: (id: number) => Promise<BaseResponse>;
}
