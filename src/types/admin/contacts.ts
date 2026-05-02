import type { BaseResponse } from "../pagination";

export interface AdminContact {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    created_at: string;
}

export interface AdminContactResponse extends BaseResponse {
    data: AdminContact[];
}

export interface ContactAdminStore {
    contacts: AdminContact[];
    selected: AdminContact | null;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminContact | null;

    setSelected: (item: AdminContact | null) => void;
    openDeleteModal: (item: AdminContact) => void;
    closeDeleteModal: () => void;

    // Handlers
    handleGetContacts: () => Promise<AdminContactResponse>;
    handleDeleteContact: (id: number) => Promise<BaseResponse>;
}
