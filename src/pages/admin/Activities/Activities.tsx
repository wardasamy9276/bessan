import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import QuillEditor from '@/components/admin/QuillEditor';
import { MdAdd, MdClose } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useActivityAdminStore from '@/store/admin/ActivityStore';
import type { AdminActivity, AdminActivityFormData } from '@/types/admin/activities';
import { getAdminProjects } from '@/actions/admin/projects';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import styles from '@/sass/admin/pages/activities.module.scss'; // Adjusted style path if necessary

const Activities: React.FC = () => {
    const {
        handleGetActivities,
        handleCreateActivity,
        handleUpdateActivity,
        handleDeleteActivity,
        activities,
        meta,
        setPage,
        isModalOpen,
        editingItem,
        isDeleteModalOpen,
        itemToDelete,
        openAdd,
        openEdit,
        closeModal,
        openDeleteModal,
        closeDeleteModal
    } = useActivityAdminStore();

    const queryClient = useQueryClient();
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-activities', meta.current_page],
        queryFn: () => handleGetActivities(meta.current_page),
    });

    const { data: projectsData } = useQuery({
        queryKey: ['admin-projects-dropdown'],
        queryFn: () => getAdminProjects(1, 100),
    });
    const projects = projectsData?.data || [];

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminActivityFormData) => handleCreateActivity(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-activities'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminActivityFormData }) => handleUpdateActivity(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-activities'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteActivity(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-activities'] });
        },
    });

    // ── Form Handling ──────────────────────────────────────────
    const {
        register,
        handleSubmit,
        reset,
        watch,
        control,
        formState: { errors, isSubmitting },
    } = useForm<AdminActivityFormData>();

    const imagesFiles = watch('images');
    useEffect(() => {
        if (imagesFiles && imagesFiles.length > 0) {
            const urls = Array.from(imagesFiles).map(file => URL.createObjectURL(file));
            setPreviewUrls(urls);
            return () => urls.forEach(url => URL.revokeObjectURL(url));
        }
    }, [imagesFiles]);

    const handleOpenAdd = () => {
        setExistingImages([]);
        setPreviewUrls([]);
        reset({
            project_id: undefined,
            name_ar: '',
            name_en: '',
            duration_ar: '',
            duration_en: '',
            description_ar: '',
            description_en: '',
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminActivity) => {
        setExistingImages(item.images || []);
        setPreviewUrls([]);
        reset({
            project_id: item.project_id,
            name_ar: item.name_ar,
            name_en: item.name_en,
            duration_ar: item.duration_ar,
            duration_en: item.duration_en,
            description_ar: item.description_ar,
            description_en: item.description_en,
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminActivityFormData) => {
        const formData = { ...data, existing_images: existingImages };
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data: formData })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = (item: AdminActivity) => {
        openDeleteModal(item);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        {
            header: 'الصورة',
            accessor: (item: AdminActivity) => (
                <img src={item.images?.[0] || 'https://placehold.co/42x42/1A1D27/6C63FF?text=A'} alt={item.name_ar} className={styles.imgTable} style={{ width: 42, height: 42, objectFit: 'cover', borderRadius: '4px' }} />
            ),
            width: '80px',
        },
        { header: 'اسم النشاط', accessor: 'name_ar' as keyof AdminActivity },
        {
            header: 'المشروع',
            accessor: (item: AdminActivity) =>
                projects.find(p => p.id === Number(item.project_id))?.name_ar ?? '—',
        },
        { header: 'المدة', accessor: 'duration_ar' as keyof AdminActivity },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة الأنشطة</h2>
                    <p>إدارة الأنشطة وربطها بالمشاريع</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}><MdAdd /> إضافة نشاط</button>
            </div>

            <AdminTable
                columns={columns}
                data={activities || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <Pagination meta={meta} onPageChange={setPage} />

            <AdminModal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'تعديل نشاط' : 'إضافة نشاط جديد'} size="lg">
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="اسم النشاط (عربي)" error={errors.name_ar} required>
                        <input {...register('name_ar', { required: 'مطلوب' })} placeholder="اسم النشاط" />
                    </FormField>

                    <FormField label="Activity Name in English" error={errors.name_en} required>
                        <input {...register('name_en', { required: 'Required' })} placeholder="اكتب اسم النشاط بالانجلش" />
                    </FormField>

                    <FormField label="المشروع" error={errors.project_id} required fullWidth>
                        <select {...register('project_id', { required: 'مطلوب', valueAsNumber: true })}>
                            <option value="">-- اختر المشروع --</option>
                            {projects.map(p => (
                                <option key={p.id} value={p.id}>{p.name_ar}</option>
                            ))}
                        </select>
                    </FormField>

                    <FormField label="المدة (عربي)" error={errors.duration_ar}>
                        <input {...register('duration_ar')} placeholder="مثال: 3 أيام" />
                    </FormField>

                    <FormField label="Duration in English" error={errors.duration_en}>
                        <input {...register('duration_en')} placeholder="e.g. 3 Days" />
                    </FormField>

                    <div className={styles.fullWidth}>
                        <FormField label="صور النشاط" hint="JPG, PNG, WEBP — الحد الأقصى 5MB (يمكنك اختيار عدة صور)">
                            <label className={styles.uploadZone}>
                                {(existingImages.length > 0 || previewUrls.length > 0) ? (
                                    <div className={styles.imagesPreview} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {existingImages.map((url, idx) => (
                                            <div key={`existing-${idx}`} className={styles.imagePreview} style={{ height: 100, width: 100, position: 'relative' }}>
                                                <img src={url} alt={`existing-${idx}`} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '4px' }} />
                                                <button type="button" className={styles.removeImg} onClick={(e) => { e.preventDefault(); setExistingImages(prev => prev.filter((_, i) => i !== idx)); }} style={{ position: 'absolute', top: -5, right: -5, background: 'red', color: 'white', borderRadius: '50%', padding: '2px' }}>
                                                    <MdClose size={14} />
                                                </button>
                                            </div>
                                        ))}
                                        {previewUrls.map((url, idx) => (
                                            <div key={`new-${idx}`} className={styles.imagePreview} style={{ height: 100, width: 100, position: 'relative', border: '2px dashed #6C63FF' }}>
                                                <img src={url} alt={`preview-${idx}`} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '4px' }} />
                                                <p style={{ position: 'absolute', bottom: 0, width: '100%', textAlign: 'center', fontSize: '10px', background: 'rgba(0,0,0,0.5)', color: 'white' }}>جديد</p>
                                            </div>
                                        ))}
                                        <button type="button" className={styles.btnResetPreviews} onClick={(e) => { e.preventDefault(); reset({ images: undefined }); setPreviewUrls([]); }} style={{ marginLeft: 'auto', alignSelf: 'center', background: '#eee', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                                            مسح الصور الجديدة
                                        </button>
                                    </div>
                                ) : (
                                    <><MdAdd size={26} /><p>اختر صور</p></>
                                )}
                                <input type="file" multiple accept="image/jpeg,image/png,image/webp" {...register('images')} />
                            </label>
                        </FormField>
                    </div>

                    <FormField label="الوصف (عربي)" error={errors.description_ar} required fullWidth>
                        <Controller
                            name="description_ar"
                            control={control}
                            rules={{ required: 'مطلوب' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    dir="rtl"
                                    placeholder="وصف النشاط بالعربي"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="Description in English" error={errors.description_en} required fullWidth>
                        <Controller
                            name="description_en"
                            control={control}
                            rules={{ required: 'Required' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    dir="ltr"
                                    placeholder="Write activity description in English"
                                />
                            )}
                        />
                    </FormField>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث النشاط' : 'حفظ النشاط'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={itemToDelete?.name_ar}
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
};

export default Activities;
