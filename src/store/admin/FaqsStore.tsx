import { create } from 'zustand';
import type { FaqAdminStore } from '@/types/admin/faqs';
import { getAdminFaqs, createFaq, updateFaq, deleteFaq } from '@/actions/admin/faqs';
import toast from 'react-hot-toast';

const useFaqAdminStore = create<FaqAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    faqs: [],

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),

    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),

    handleGetFaqs: async () => {
        const response = await getAdminFaqs();
        if (response.status === "success") {
            set({ faqs: response.data });
        }
        return response;
    },

    handleCreateFaq: async (data) => {
        try {
            const response = await createFaq(data);
            if (response.status === 'success' || response.message) {
                toast.success(response.message || "تم إضافة السؤال بنجاح");
                get().handleGetFaqs();
                get().closeModal();
            } else {
                toast.error(response.message || "حدث خطأ أثناء الإضافة");
            }
            return response;
        } catch {
            toast.error("حدث خطأ أثناء الإضافة");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateFaq: async (id, data) => {
        try {
            const response = await updateFaq(id, data);
            if (response.status === 'success' || response.message) {
                toast.success(response.message || "تم تعديل السؤال بنجاح");
                get().handleGetFaqs();
                get().closeModal();
            } else {
                toast.error(response.message || "حدث خطأ أثناء التعديل");
            }
            return response;
        } catch {
            toast.error("حدث خطأ أثناء التعديل");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteFaq: async (id) => {
        try {
            const response = await deleteFaq(id);
            if (response.status === 'success' || response.message) {
                toast.success(response.message || "تم حذف السؤال بنجاح");
                get().handleGetFaqs();
                get().closeDeleteModal();
            } else {
                toast.error(response.message || "حدث خطأ أثناء الحذف");
            }
            return response;
        } catch {
            toast.error("حدث خطأ أثناء الحذف");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    }
}));

export default useFaqAdminStore;
