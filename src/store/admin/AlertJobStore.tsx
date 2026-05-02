import { create } from 'zustand';
import toast from 'react-hot-toast';
import { getAlertJob, updateAlertJob } from '@/actions/admin/alertJob';
import type { AlertJob, AlertJobFormData } from '@/types/admin/alertJob';
import type { BaseResponse } from '@/types/pagination';

export interface AlertJobStore {
    getAlertJobData: () => Promise<AlertJob>;
    updateData: (formData: AlertJobFormData) => Promise<BaseResponse>;
}

const useAlertJobStore = create<AlertJobStore>(() => ({
    getAlertJobData: async () => {
        const response = await getAlertJob();
        return response;
    },

    updateData: async (formData) => {
        try {
            const response = await updateAlertJob(formData);

            if (response.status === 'success') {
                toast.success(response.message || 'تم تحديث البيانات بنجاح');
            } else {
                toast.error(response.message || 'حدث خطأ أثناء التحديث');
            }
            return response;
        } catch {
            toast.error('حدث خطأ أثناء التحديث');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },
}));

export default useAlertJobStore;
