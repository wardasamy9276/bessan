import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { MdAdd, MdClose } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useProjectAdminStore from '@/store/admin/ProjectStore';
import type { AdminProject, AdminProjectFormData } from '@/types/admin/projects';
import { getAdminPrograms } from '@/actions/admin/programs';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import QuillEditor from '@/components/admin/QuillEditor';
import styles from '@/sass/admin/pages/projects.module.scss';

export default function Projects() {
    const {
        handleGetProjects,
        handleCreateProject,
        handleUpdateProject,
        handleDeleteProject,
        projects,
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
    } = useProjectAdminStore();

    const queryClient = useQueryClient();
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-projects', meta.current_page],
        queryFn: () => handleGetProjects(meta.current_page),
    });

    const { data: programsData } = useQuery({
        queryKey: ['admin-programs-dropdown'],
        queryFn: () => getAdminPrograms(1, 100),
    });
    const programs = programsData?.data || [];

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminProjectFormData) => handleCreateProject(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminProjectFormData }) => handleUpdateProject(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteProject(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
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
    } = useForm<AdminProjectFormData>();

    const imageFiles = watch('images');
    useEffect(() => {
        if (imageFiles && imageFiles.length > 0) {
            const urls = Array.from(imageFiles).map(file => URL.createObjectURL(file));
            setPreviewUrls(urls);
            return () => urls.forEach(url => URL.revokeObjectURL(url));
        }
    }, [imageFiles]);

    const handleOpenAdd = () => {
        setPreviewUrls([]);
        reset({
            program_id: undefined,
            name_ar: '',
            name_en: '',
            duration_ar: '',
            duration_en: '',
            target_area_ar: '',
            target_area_en: '',
            donor_name_ar: '',
            donor_name_en: '',
            target_group_ar: '',
            target_group_en: '',
            description_ar: '',
            description_en: '',
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminProject) => {
        setPreviewUrls(item.images || []);
        reset({
            program_id: item.program_id,
            name_ar: item.name_ar,
            name_en: item.name_en,
            duration_ar: item.duration_ar,
            duration_en: item.duration_en,
            target_area_ar: item.target_area_ar,
            target_area_en: item.target_area_en,
            donor_name_ar: item.donor_name_ar,
            donor_name_en: item.donor_name_en,
            target_group_ar: item.target_group_ar,
            target_group_en: item.target_group_en,
            description_ar: item.description_ar,
            description_en: item.description_en,
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminProjectFormData) => {
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = (item: AdminProject) => {
        openDeleteModal(item);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        { header: 'اسم المشروع', accessor: 'name_ar' as keyof AdminProject },
        { header: 'الجهة المانحة', accessor: 'donor_name_ar' as keyof AdminProject },
        { header: 'المنطقة', accessor: 'target_area_ar' as keyof AdminProject },
        {
            header: 'البرنامج',
            accessor: (item: AdminProject) =>
                programs.find(p => p.id === Number(item.program_id))?.name_ar || '—',
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة المشاريع</h2>
                    <p>إدارة المشاريع المرتبطة بالبرامج</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}>
                    <MdAdd /> إضافة مشروع
                </button>
            </div>

            <AdminTable
                columns={columns}
                data={projects || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <Pagination meta={meta} onPageChange={setPage} />

            <AdminModal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingItem ? 'تعديل مشروع' : 'إضافة مشروع جديد'}
                size="lg"
            >
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="اسم المشروع (عربي)" error={errors.name_ar} required>
                        <input {...register('name_ar', { required: 'مطلوب' })} placeholder="اسم المشروع" />
                    </FormField>

                    <FormField label="Project Name in English" error={errors.name_en} required>
                        <input {...register('name_en', { required: 'Required' })} placeholder="اكتب اسم المشروع بالانجلش" />
                    </FormField>

                    <FormField label="البرنامج" error={errors.program_id} required>
                        <select {...register('program_id', { required: 'مطلوب', valueAsNumber: true })}>
                            <option value="">-- اختر البرنامج --</option>
                            {programs.map(p => (
                                <option key={p.id} value={p.id}>{p.name_ar}</option>
                            ))}
                        </select>
                    </FormField>

                    <FormField label="الجهة المانحة (عربي)" error={errors.donor_name_ar} required>
                        <input {...register('donor_name_ar', { required: 'مطلوب' })} placeholder="الجهة المانحة" />
                    </FormField>

                    <FormField label="Donor Name in English" error={errors.donor_name_en} required>
                        <input {...register('donor_name_en', { required: 'Required' })} placeholder="اكتب الجهة المانحة بالانجلش" />
                    </FormField>

                    <FormField label="المنطقة المستهدفة (عربي)" error={errors.target_area_ar} required>
                        <input {...register('target_area_ar', { required: 'مطلوب' })} placeholder="المنطقة" />
                    </FormField>

                    <FormField label="Target Area in English" error={errors.target_area_en} required>
                        <input {...register('target_area_en', { required: 'Required' })} placeholder="اكتب المنطقة المستهدفة بالانجلش" />
                    </FormField>

                    <FormField label="الفئة المستهدفة (عربي)" error={errors.target_group_ar} required>
                        <input {...register('target_group_ar', { required: 'مطلوب' })} placeholder="الفئة المستهدفة" />
                    </FormField>

                    <FormField label="Target Group in English" error={errors.target_group_en} required>
                        <input {...register('target_group_en', { required: 'Required' })} placeholder="اكتب الفئة المستهدفة بالانجلش" />
                    </FormField>

                    <FormField label="المدة (عربي)" error={errors.duration_ar}>
                        <input {...register('duration_ar')} placeholder="مثال: 12 شهراً" />
                    </FormField>

                    <FormField label="Duration in English" error={errors.duration_en}>
                        <input {...register('duration_en')} placeholder="e.g. 12 Months" />
                    </FormField>

                    <FormField label="الوصف (عربي)" error={errors.description_ar} required fullWidth>
                        <Controller
                            name="description_ar"
                            control={control}
                            rules={{ required: 'مطلوب' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="وصف المشروع بالعربي"
                                    dir="rtl"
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
                                    placeholder="Enter project description in English"
                                    dir="ltr"
                                />
                            )}
                        />
                    </FormField>

                    <div className={styles.fullWidth}>
                        <FormField label="صور المشروع (اختياري)" hint="يمكنك التحديد المتعدد">
                            <label className={styles.uploadZone}>
                                {previewUrls.length > 0 ? (
                                    <div className={styles.multiPreview}>
                                        {previewUrls.map((url, idx) => (
                                            <img key={idx} src={url} alt={`preview ${idx}`} style={{ width: 60, height: 60, objectFit: 'cover' }} />
                                        ))}
                                        <button type="button" className={styles.removeImg} onClick={(e) => { e.preventDefault(); setPreviewUrls([]); }}>
                                            <MdClose />
                                        </button>
                                    </div>
                                ) : (
                                    <><MdAdd size={28} /><p>اختر صور للمشروع</p></>
                                )}
                                <input type="file" accept="image/jpeg,image/png,image/webp" multiple {...register('images')} />
                            </label>
                        </FormField>
                    </div>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث المشروع' : 'حفظ المشروع'}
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