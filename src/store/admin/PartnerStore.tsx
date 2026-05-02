import { create } from 'zustand';
import type { PartnerAdminStore } from '@/types/admin/partners';
import { getAdminPartners, createPartner, updatePartner, deletePartner } from '@/actions/admin/partners';
import toast from 'react-hot-toast';

const usePartnerAdminStore = create<PartnerAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    partners: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
        from: 0,
        to: 0,
    },

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),

    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),

    setPage: (page) => set((state) => ({ meta: { ...state.meta, current_page: page } })),

    handleGetPartners: async (page = 1) => {

        const response = await getAdminPartners(page);
        if (response.status === "success") {

            set({ partners: response.data, meta: response.pagination });
        }
        return response;

    },

    handleCreatePartner: async (data) => {
        try {
            const formData = new FormData();

            if (data.image && data.image.length > 0) {
                formData.append('image', data.image[0]);
            }

            const response = await createPartner(formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم إضافة الشريك بنجاح");
                get().handleGetPartners(1);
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

    handleUpdatePartner: async (id, data) => {
        try {
            const formData = new FormData();

            if (data.image && data.image.length > 0) {
                formData.append('image', data.image[0]);
            }

            const response = await updatePartner(id, formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم تعديل الشريك بنجاح");
                get().handleGetPartners(get().meta.current_page);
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

    handleDeletePartner: async (id) => {
        try {
            const response = await deletePartner(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف الشريك بنجاح");
                get().handleGetPartners(get().meta.current_page);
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

export default usePartnerAdminStore;
