import type { AlertJob, AlertJobFormData, AlertJobResponse } from '@/types/admin/alertJob';
import { adminFetch } from '@/utils/adminApi';

export const getAlertJob = async (): Promise<AlertJob> => {
    const res = await adminFetch(`/alert-job`);
    const data = await res.json();
    return data;
};

export const updateAlertJob = async (formData: AlertJobFormData): Promise<AlertJobResponse> => {
    const res = await adminFetch(`/alert-job`, {
        method: 'POST',
        body: JSON.stringify({
            ...formData,
            is_active: Boolean(formData.is_active)
        }),
    });
    return await res.json();
};
