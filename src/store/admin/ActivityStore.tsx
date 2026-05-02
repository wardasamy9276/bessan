import { create } from 'zustand';
import type { ActivityAdminStore } from '@/types/admin/activities';
import { getAdminActivities, createActivity, updateActivity, deleteActivity } from '@/actions/admin/activities';
import toast from 'react-hot-toast';

const useActivityAdminStore = create<ActivityAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    activities: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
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

    handleGetActivities: async (page = 1) => {
        const per_page = get().meta.per_page;
        const response = await getAdminActivities(page, per_page);
        if (response.status === "success") {

            set({ activities: response.data, meta: response.pagination });
        }
        return response;

    },

    handleCreateActivity: async (data) => {
        try {
            const formData = new FormData();
            formData.append('project_id', data.project_id.toString());
            formData.append('name_ar', data.name_ar);
            formData.append('name_en', data.name_en);
            formData.append('duration_ar', data.duration_ar);
            formData.append('duration_en', data.duration_en);
            formData.append('description_ar', data.description_ar);
            formData.append('description_en', data.description_en);

            if (data.images && data.images.length > 0) {
                Array.from(data.images).forEach((file) => {
                    formData.append('images[]', file);
                });
            }

            const response = await createActivity(formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم إضافة النشاط بنجاح");
                get().handleGetActivities(1);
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

    handleUpdateActivity: async (id, data) => {
        try {
            const formData = new FormData();
            formData.append('project_id', data.project_id.toString());
            formData.append('name_ar', data.name_ar);
            formData.append('name_en', data.name_en);
            formData.append('duration_ar', data.duration_ar);
            formData.append('duration_en', data.duration_en);
            formData.append('description_ar', data.description_ar);
            formData.append('description_en', data.description_en);

            if (data.images && data.images.length > 0) {
                Array.from(data.images).forEach((file) => {
                    formData.append('images[]', file);
                });
            }

            if (data.existing_images && data.existing_images.length > 0) {
                data.existing_images.forEach((img) => {
                    formData.append('existing_images[]', img);
                });
            }

            const response = await updateActivity(id, formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم تعديل النشاط بنجاح");
                get().handleGetActivities(get().meta.current_page);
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

    handleDeleteActivity: async (id) => {
        try {
            const response = await deleteActivity(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف النشاط بنجاح");
                get().handleGetActivities(get().meta.current_page);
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

export default useActivityAdminStore;
