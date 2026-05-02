import { create } from 'zustand';
import toast from 'react-hot-toast';
import type { AboutUsStore } from '@/types/admin/about';
import { getAdminAbout, updateAbout } from '@/actions/admin/about';

const useAboutUsStore = create<AboutUsStore>(() => ({
    getAboutUsData: async () => {
        const response = await getAdminAbout();
        return response.data;
    },

    updateData: async (data) => {
        try {
            const formData = new FormData();
            formData.append('description_ar', data.description_ar);
            formData.append('description_en', data.description_en);

            if (data.image && data.image.length > 0) {
                formData.append('image', data.image[0]);
            }

            const response = await updateAbout(data.id, formData);
            if (response?.status == 'success') {
                toast.success(response.message || 'تم تحديث البيانات بنجاح');
            } else {
                toast.error(response?.message || 'حدث خطأ أثناء التحديث');
            }
            return response;
        } catch {
            toast.error('حدث خطأ أثناء التحديث');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },
}));

export default useAboutUsStore;
