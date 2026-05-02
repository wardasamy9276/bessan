import { create } from 'zustand';
import type { PhotoAdminStore } from '@/types/admin/photos';
import { getAdminPhotos, createPhoto, deletePhoto } from '@/actions/admin/photos';
import toast from 'react-hot-toast';

const usePhotoAdminStore = create<PhotoAdminStore>((set, get) => ({
    isModalOpen: false,
    isDeleteModalOpen: false,
    itemToDelete: null,
    photos: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 24,
        total: 0,
        from: 0,
        to: 0,
    },

    openAdd: () => set({ isModalOpen: true }),
    closeModal: () => set({ isModalOpen: false }),

    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),

    setPage: (page) => set((state) => ({ meta: { ...state.meta, current_page: page } })),

    handleGetPhotos: async (page = 1) => {

        const response = await getAdminPhotos(page);
        if (response.status === "success") {
            set({ photos: response.data, meta: response.pagination });
        }
        return response;

    },

    handleCreatePhotosBatch: async (data) => {
        try {
            if (!data.images || data.images.length === 0) {
                toast.error("الرجاء اختيار صورة واحدة على الأقل");
                return { status: 'error', message: 'الرجاء اختيار صورة واحدة على الأقل' };
            }

            let successCount = 0;
            let errorCount = 0;

            // Upload each image one by one since the API only accepts single 'image' per request
            for (let i = 0; i < data.images.length; i++) {
                const formData = new FormData();
                formData.append('image', data.images[i]);

                const response = await createPhoto(formData);
                if (response.status === 'success' || response.message) {
                    successCount++;
                } else {
                    errorCount++;
                }
            }

            if (successCount > 0) {
                toast.success(`تم رفع ${successCount} صورة بنجاح`);
                get().handleGetPhotos(1);
                get().closeModal();
            }
            if (errorCount > 0) {
                toast.error(`فشل رفع ${errorCount} صور`);
            }

            return { status: successCount > 0 ? 'success' : 'error', message: successCount > 0 ? 'تم الرفع بنجاح' : 'فشل الرفع' };
        } catch {
            toast.error("حدث خطأ أثناء الرفع");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeletePhoto: async (id) => {
        try {
            const response = await deletePhoto(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف الصورة بنجاح");
                get().handleGetPhotos(get().meta.current_page);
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

export default usePhotoAdminStore;
