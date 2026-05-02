import { create } from 'zustand';
import type { NewsAdminStore } from '@/types/admin/news';
import { getAdminNews, createNews, updateNews, deleteNews } from '@/actions/admin/news';
import toast from 'react-hot-toast';

const useNewsAdminStore = create<NewsAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    news: [],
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

    handleGetNews: async (page = 1) => {

        const response = await getAdminNews(page);
        if (response.status === "success") {

            set({ news: response.data, meta: response.pagination });
        }
        return response;

    },

    handleCreateNews: async (data) => {
        try {
            const formData = new FormData();
            formData.append('title_ar', data.title_ar);
            formData.append('title_en', data.title_en);
            formData.append('content_ar', data.content_ar);
            formData.append('content_en', data.content_en);
            formData.append('published_at', data.published_at);

            if (data.main_image && data.main_image.length > 0) {
                formData.append('main_image', data.main_image[0]);
            }
            if (data.images && data.images.length > 0) {
                Array.from(data.images).forEach(file => {
                    formData.append('images[]', file);
                });
            }
            if (data.video && data.video.length > 0) {
                formData.append('video', data.video[0]);
            }

            const response = await createNews(formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم إضافة الخبر بنجاح");
                get().handleGetNews(1);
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

    handleUpdateNews: async (id, data) => {
        try {
            const formData = new FormData();
            formData.append('title_ar', data.title_ar);
            formData.append('title_en', data.title_en);
            formData.append('content_ar', data.content_ar);
            formData.append('content_en', data.content_en);
            formData.append('published_at', data.published_at);

            if (data.main_image && data.main_image.length > 0) {
                formData.append('main_image', data.main_image[0]);
            }
            if (data.images && data.images.length > 0) {
                Array.from(data.images).forEach(file => {
                    formData.append('images[]', file);
                });
            }
            if (data.video && data.video.length > 0) {
                formData.append('video', data.video[0]);
            }

            const response = await updateNews(id, formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم تعديل الخبر بنجاح");
                get().handleGetNews(get().meta.current_page);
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

    handleDeleteNews: async (id) => {
        try {
            const response = await deleteNews(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف الخبر بنجاح");
                get().handleGetNews(get().meta.current_page);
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

export default useNewsAdminStore;
