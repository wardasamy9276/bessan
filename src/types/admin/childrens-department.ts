import type { BaseResponse, Meta } from '../pagination';

export interface ChildrensDepartment {
    id: number;
    childrenName: string;
    childrenId: string;
    familyName: string;
    fatherName: string;
    fatherId: string;
    motherName: string;
    motherId: string;
    childrenAge: string;
    dateOfBirth: string;
    address: string;
    phone: string;
    needs: string;
    typeOfDisability: string;
    created_at: string;
    updated_at: string;
}

export interface ChildrensDepartmentFormData {
    childrenName: string;
    childrenId: string;
    familyName: string;
    fatherName: string;
    fatherId: string;
    motherName: string;
    motherId: string;
    childrenAge: string;
    dateOfBirth: string;
    address: string;
    phone: string;
    needs: string;
    typeOfDisability: string;
}

export interface ChildrensDepartmentListResponse extends BaseResponse {
    data: ChildrensDepartment[];
    pagination: Meta;
}

export interface ChildrensDepartmentDetailResponse extends BaseResponse {
    data: ChildrensDepartment;
}

export interface ChildrensDepartmentStore {
    isModalOpen: boolean;
    editingItem: ChildrensDepartment | null;
    isDeleteModalOpen: boolean;
    itemToDelete: ChildrensDepartment | null;
    items: ChildrensDepartment[];
    meta: Meta;
    isLoading: boolean;

    openAdd: () => void;
    openEdit: (item: ChildrensDepartment) => void;
    closeModal: () => void;
    openDeleteModal: (item: ChildrensDepartment) => void;
    closeDeleteModal: () => void;
    setPage: (page: number) => void;

    handleGetItems: (page?: number) => Promise<ChildrensDepartmentListResponse>;
    handleCreateItem: (data: ChildrensDepartmentFormData) => Promise<BaseResponse>;
    handleUpdateItem: (id: number, data: ChildrensDepartmentFormData) => Promise<BaseResponse>;
    handleDeleteItem: (id: number) => Promise<BaseResponse>;
    handleExport: () => Promise<void>;
}
