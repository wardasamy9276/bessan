import { useForm } from 'react-hook-form';
import type { AlertJobFormData } from '@/types/admin/alertJob';
import useAlertJobStore from '@/store/admin/AlertJobStore';
import FormField from '@/components/admin/FormField';
import styles from '@/sass/admin/pages/about.module.scss';
import { MdSave } from 'react-icons/md';
import { useMutation, useQuery } from '@tanstack/react-query';

export default function AlertJobPage() {
    const { getAlertJobData, updateData } = useAlertJobStore();

    const { data, isLoading } = useQuery({
        queryKey: ['alert-job-admin'],
        queryFn: getAlertJobData,
    });

    const { register, handleSubmit, formState: { isSubmitting } } = useForm<AlertJobFormData>({
        values: data ? {
            text_ar: data.text_ar || '',
            text_en: data.text_en || '',
            url: data.url || '',
            is_active: data.is_active || false,
        } : undefined,
    });

    const { mutate: updateAlertJob, isPending: isUpdating } = useMutation({
        mutationFn: updateData,
    });

    const onSubmit = async (formData: AlertJobFormData) => {
        updateAlertJob(formData);
    };

    if (isLoading && !data) {
        return <div style={{ padding: '2rem', textAlign: 'center', fontSize: '1.5rem' }}>جاري تحميل البيانات...</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إعلان الوظائف (تنبيه الشريط العائم)</h2>
                    <p>إدارة التنبيه العائم لإعلانات الوظائف في صفحات المستخدم</p>
                </div>
            </div>

            <div className={styles.aboutContainer}>
                <form className={styles.formSection} onSubmit={handleSubmit(onSubmit)}>

                    <FormField label="تفعيل التنبيه (إظهار/إخفاء) *">
                        <select className={styles.input} {...register('is_active')} required>
                            <option value="1">تفعيل وإظهار التنبيه</option>
                            <option value="">إخفاء التنبيه</option>
                        </select>
                    </FormField>

                    <FormField label="نص الإعلان (بالعربية) *">
                        <input
                            type="text"
                            className={styles.input}
                            {...register('text_ar')}
                            required
                            placeholder="مثال: بحاجة إلى مهندس معماري بخبرة 5 سنوات..."
                        />
                    </FormField>

                    <FormField label="نص الإعلان (بالانجليزية) *">
                        <input
                            type="text"
                            className={styles.input}
                            {...register('text_en')}
                            required
                            placeholder="Example: We are looking for an Architect..."
                        />
                    </FormField>

                    <FormField label="رابط الإعلان (Google Form أو غيره)">
                        <input
                            type="url"
                            className={styles.input}
                            {...register('url')}
                            placeholder="https://docs.google.com/forms/..."
                        />
                    </FormField>

                    <div className={styles.submitButtonContainer}>
                        <button type="submit" disabled={isSubmitting || isUpdating}>
                            <MdSave style={{ marginLeft: '0.5rem', verticalAlign: 'middle' }} />
                            {isSubmitting || isUpdating ? 'جارٍ الحفظ...' : 'حفظ التعديلات'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
