import { create } from 'zustand';
import type { ChildrensDepartmentStore, ChildrensDepartmentFormData } from '@/types/admin/childrens-department';
import { getAdminChildrensDepartment, createChildrensDepartment, updateChildrensDepartment, deleteChildrensDepartment, exportChildrensDepartment } from '@/actions/admin/childrens-department';
import toast from 'react-hot-toast';

const DEFAULT_META = { current_page: 1, last_page: 1, per_page: 15, total: 0, from: 0, to: 0 };

const useChildrensDepartmentStore = create<ChildrensDepartmentStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    items: [],
    meta: DEFAULT_META,
    isLoading: false,

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),
    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),
    setPage: (page) => set((s) => ({ meta: { ...s.meta, current_page: page } })),

    handleGetItems: async (page = 1) => {
        set({ isLoading: true });
        try {
            const res = await getAdminChildrensDepartment(page, get().meta.per_page);
            if (res.status === 'success') {
                // The provided JSON shows "data" is the array directly
                set({ items: res.data || [], meta: res.pagination });
            }
            return res;
        } finally {
            set({ isLoading: false });
        }
    },

    handleCreateItem: async (data: ChildrensDepartmentFormData) => {
        try {
            const res = await createChildrensDepartment(data);
            if (res.status === 'success') {
                toast.success(res.message || 'تمت الإضافة بنجاح');
                get().handleGetItems(1);
                get().closeModal();
            } else {
                toast.error(res.message || 'حدث خطأ');
            }
            return res;
        } catch {
            toast.error('حدث خطأ أثناء الإضافة');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateItem: async (id, data: ChildrensDepartmentFormData) => {
        try {
            const res = await updateChildrensDepartment(id, data);
            if (res.status === 'success') {
                toast.success(res.message || 'تم التعديل بنجاح');
                get().handleGetItems(get().meta.current_page);
                get().closeModal();
            } else {
                toast.error(res.message || 'حدث خطأ');
            }
            return res;
        } catch {
            toast.error('حدث خطأ أثناء التعديل');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteItem: async (id) => {
        try {
            const res = await deleteChildrensDepartment(id);
            if (res.status === 'success') {
                toast.success(res.message || 'تم الحذف بنجاح');
                get().handleGetItems(get().meta.current_page);
                get().closeDeleteModal();
            } else {
                toast.error(res.message || 'حدث خطأ');
            }
            return res;
        } catch {
            toast.error('حدث خطأ أثناء الحذف');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleExport: async () => {
        await exportChildrensDepartment();
    },
}));

export default useChildrensDepartmentStore;
