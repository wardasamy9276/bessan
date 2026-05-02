import type { BaseResponse, Meta } from "../pagination";

export interface AdminPhoto {
    id: number;
    image: string;
    created_at: string;
}

export interface AdminPhotoFormData {
    images: FileList;
}

export interface AdminPhotoResponse extends BaseResponse {
    data: AdminPhoto[];
    pagination: Meta;
}

export interface AdminPhotoDetailResponse extends BaseResponse {
    data: AdminPhoto;
}

export interface PhotoAdminStore {
    isModalOpen: boolean;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminPhoto | null;
    photos: AdminPhoto[];
    meta: Meta;

    openAdd: () => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminPhoto) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    // Handlers
    handleGetPhotos: (page?: number) => Promise<AdminPhotoResponse>;
    handleCreatePhotosBatch: (data: AdminPhotoFormData) => Promise<BaseResponse>;
    handleDeletePhoto: (id: number) => Promise<BaseResponse>;
}
