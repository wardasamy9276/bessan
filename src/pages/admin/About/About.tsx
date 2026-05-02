
import { useForm, Controller } from 'react-hook-form';
import type { AboutUsFormData } from '@/types/admin/about';
import useAboutUsStore from '@/store/admin/AboutStore';
import FormField from '@/components/admin/FormField';
import QuillEditor from '@/components/admin/QuillEditor';
import styles from '@/sass/admin/pages/about.module.scss';
import { MdSave } from 'react-icons/md';
import { useMutation, useQuery } from '@tanstack/react-query';

export default function AboutPage() {
    const { getAboutUsData, updateData } = useAboutUsStore();

    const { data, isLoading } = useQuery({
        queryKey: ['about-us-admin'],
        queryFn: getAboutUsData,
    })

    const { register, handleSubmit, control, formState: { isSubmitting } } = useForm<AboutUsFormData>({
        values: data ? {
            id: data.id,
            description_ar: data.description_ar,
            description_en: data.description_en,
        } : undefined,
    });

    const { mutate: updateAboutUs, isPending: isUpdating } = useMutation({
        mutationFn: updateData,
    })

    const onSubmit = async (formData: AboutUsFormData) => {
        updateAboutUs(formData);
    };

    if (isLoading && !data) {
        return <div style={{ padding: '2rem', textAlign: 'center', fontSize: '1.5rem' }}>جاري تحميل البيانات...</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>من نحن</h2>
                    <p>إدارة محتوى صفحة من نحن بالموقع</p>
                </div>
            </div>

            <div className={styles.aboutContainer}>
                <form className={styles.formSection} onSubmit={handleSubmit(onSubmit)}>

                    <FormField label="وصف الجمعية (بالعربية) *">
                        <Controller
                            name="description_ar"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="أدخل نص من نحن باللغة العربية هنا..."
                                    dir="rtl"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="وصف الجمعية (بالانجليزية) *">
                        <Controller
                            name="description_en"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Enter About Us text in English here..."
                                    dir="ltr"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="صورة الغلاف (اختياري)">
                        <input
                            type="file"
                            accept="image/*"
                            {...register('image')}
                        />
                        {data?.image && (
                            <div className={styles.imagePreviewContainer}>
                                <strong>الصورة الحالية:</strong>
                                <img src={data.image} alt="صورة من نحن" className={styles.previewImage} />
                            </div>
                        )}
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
