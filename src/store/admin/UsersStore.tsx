import { create } from "zustand";
import toast from "react-hot-toast";
import type { UserFormData, UsersStore, User } from "@/types/admin/users";
import { getUsers, createUser, updateUser, deleteUser } from "@/actions/admin/users";

const useUsersStore = create<UsersStore>((set, get) => ({
    users: [],
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,

    handleGetUsers: async () => {
        const result = await getUsers();
        if (result.status === "success") {
            set({ users: result.data });
            return result.data;
        }
        return [];
    },

    handleCreateUser: async (data: UserFormData) => {
        try {

            const result = await createUser({
                name: data.name,
                email: data.email,
                password: data.password || '',
                role: data.role,
            });
            if (result.status === "success") {
                toast.success(result.message);
                get().handleGetUsers();
                get().closeModal();
            } else {
                toast.error(result.message);
            }
            return result;
        } catch {
            toast.error('حدث خطأ أثناء الإضافة');
            return { status: 'error' as const, message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateUser: async (id: number, data: UserFormData) => {
        try {
            const payload: Record<string, string> = {};
            if (data.name) payload.name = data.name;
            if (data.email) payload.email = data.email;
            if (data.password) payload.password = data.password;
            if (data.role) payload.role = data.role;

            const result = await updateUser(id, payload);
            if (result.status === "success") {
                toast.success(result.message);
                get().handleGetUsers();
                get().closeModal();
            } else {
                toast.error(result.message);
            }
            return result;
        } catch {
            toast.error('حدث خطأ أثناء التعديل');
            return { status: 'error' as const, message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteUser: async (id: number) => {
        try {
            const result = await deleteUser(id);
            if (result.status === "success") {
                toast.success(result.message);
                get().handleGetUsers();
                get().closeDeleteModal();
            } else {
                toast.error(result.message);
            }
            return result;
        } catch {
            toast.error('حدث خطأ أثناء الحذف');
            return { status: 'error' as const, message: 'حدث خطأ غير متوقع' };
        }
    },

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item: User) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),
    openDeleteModal: (item: User) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),
}));

export default useUsersStore;

