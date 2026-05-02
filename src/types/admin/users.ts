export interface UserRole {
    id: number;
    name: string;
    guard_name: string;
    created_at?: string;
    updated_at?: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    roles: UserRole[];
}

export interface UserFormData {
    name?: string;
    email?: string;
    password?: string;
    role?: string;
}

export interface UsersStore {
    users: User[];
    isModalOpen: boolean;
    editingItem: User | null;
    isDeleteModalOpen: boolean;
    itemToDelete: User | null;
    
    // UI Actions
    openAdd: () => void;
    openEdit: (item: User) => void;
    closeModal: () => void;
    openDeleteModal: (item: User) => void;
    closeDeleteModal: () => void;
    
    // API Actions (kept for backward compatibility or direct use, 
    // but we will prefer React Query in components)
    handleGetUsers: () => Promise<User[]>;
    handleCreateUser: (data: UserFormData) => Promise<{ status: 'success' | 'error', message: string }>;
    handleUpdateUser: (id: number, data: UserFormData) => Promise<{ status: 'success' | 'error', message: string }>;
    handleDeleteUser: (id: number) => Promise<{ status: 'success' | 'error', message: string }>;

}
