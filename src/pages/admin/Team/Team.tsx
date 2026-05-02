import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MdAdd, MdClose } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useTeamAdminStore from '@/store/admin/TeamStore';
import type { AdminTeam, AdminTeamFormData } from '@/types/admin/team';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import styles from '@/sass/admin/pages/team.module.scss';

export default function Team() {
    const {
        handleGetTeam,
        handleCreateTeam,
        handleUpdateTeam,
        handleDeleteTeam,
        team,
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
    } = useTeamAdminStore();

    const queryClient = useQueryClient();
    const [previewUrl, setPreviewUrl] = useState<string>('');

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-team', meta.current_page],
        queryFn: () => handleGetTeam(meta.current_page),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminTeamFormData) => handleCreateTeam(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-team'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminTeamFormData }) => handleUpdateTeam(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-team'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteTeam(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-team'] });
        },
    });

    // ── Form Handling ──────────────────────────────────────────
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<AdminTeamFormData>();

    const imageFiles = watch('image');
    useEffect(() => {
        if (imageFiles && imageFiles[0]) {
            const url = URL.createObjectURL(imageFiles[0]);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        }
    }, [imageFiles]);

    const handleOpenAdd = () => {
        setPreviewUrl('');
        reset({
            name_ar: '',
            name_en: '',
            position_ar: '',
            position_en: '',
            degree_ar: '',
            degree_en: '',
            job_title_ar: '',
            job_title_en: '',
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminTeam) => {
        setPreviewUrl(item.image || '');
        reset({
            name_ar: item.name_ar,
            name_en: item.name_en,
            position_ar: item.position_ar,
            position_en: item.position_en,
            degree_ar: item.degree_ar,
            degree_en: item.degree_en,
            job_title_ar: item.job_title_ar,
            job_title_en: item.job_title_en,
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminTeamFormData) => {
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = (item: AdminTeam) => {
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
            accessor: (item: AdminTeam) => (
                <img
                    src={item.image || 'https://placehold.co/42x42/21253A/6C63FF?text=' + item.name_ar.charAt(0)}
                    alt={item.name_ar}
                    className={styles.imgTable}
                    style={{ borderRadius: '50%', width: '42px', height: '42px', objectFit: 'cover' }}
                />
            ),
            width: '80px',
        },
        { header: 'الاسم', accessor: 'name_ar' as keyof AdminTeam },
        { header: 'المنصب', accessor: 'position_ar' as keyof AdminTeam },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة فريق العمل</h2>
                    <p>إدارة أعضاء الفريق وملفاتهم الشخصية</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}><MdAdd /> إضافة عضو</button>
            </div>

            <AdminTable
                columns={columns}
                data={team || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <Pagination meta={meta} onPageChange={setPage} />

            <AdminModal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'تعديل عضو الفريق' : 'إضافة عضو جديد'} size="lg">
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="الاسم (عربي)" error={errors.name_ar} required>
                        <input {...register('name_ar', { required: 'الاسم عربي مطلوب' })} placeholder="الاسم الكامل بالعربي" />
                    </FormField>

                    <FormField label="Name in English" error={errors.name_en} required>
                        <input {...register('name_en', { required: 'الاسم انجلش مطلوب' })} placeholder="اكتب الاسم بالانجلش" />
                    </FormField>

                    <FormField label="المنصب الوظيفي (عربي)" error={errors.position_ar} required>
                        <input {...register('position_ar', { required: 'المنصب عربي مطلوب' })} placeholder="اكتب المنصب بالعربي" />
                    </FormField>

                    <FormField label="Position in English" error={errors.position_en} required>
                        <input {...register('position_en', { required: 'المنصب انجلش مطلوب' })} placeholder="اكتب المنصب بالانجلش" />
                    </FormField>

                    <FormField label="الدرجة العلمية (عربي)" error={errors.degree_ar} required>
                        <input {...register('degree_ar', { required: 'الدرجة العلمية عربي مطلوب' })} placeholder="الدرجة العلمية بالعربي" />
                    </FormField>

                    <FormField label="Degree in English" error={errors.degree_en} required>
                        <input {...register('degree_en', { required: 'الدرجة العلمية انجلش مطلوب' })} placeholder="اكتب الدرجة العلمية بالانجلش" />
                    </FormField>

                    <FormField label="المسمى الوظيفي (عربي)" error={errors.job_title_ar} required>
                        <input {...register('job_title_ar', { required: 'المسمى الوظيفي عربي مطلوب' })} placeholder="المسمى الوظيفي بالعربي" />
                    </FormField>

                    <FormField label="Job Title in English" error={errors.job_title_en} required>
                        <input {...register('job_title_en', { required: 'المسمى الوظيفي انجلش مطلوب' })} placeholder="اكتب المسمى الوظيفي بالانجلش" />
                    </FormField>

                    <div className={styles.fullWidth}>
                        <FormField label="صورة العضو" hint="JPG, PNG, WEBP — الحد الأقصى 5MB">
                            <label className={styles.uploadZone}>
                                {previewUrl ? (
                                    <div className={styles.imagePreview}>
                                        <img src={previewUrl} alt="preview" style={{ borderRadius: '50%' }} />
                                        <button type="button" className={styles.removeImg} onClick={(e) => { e.preventDefault(); setPreviewUrl(''); }}>
                                            <MdClose />
                                        </button>
                                    </div>
                                ) : (
                                    <><MdAdd size={28} /><p>اختر صورة شخصية</p></>
                                )}
                                <input type="file" accept="image/jpeg,image/png,image/webp" {...register('image')} />
                            </label>
                        </FormField>
                    </div>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث العضو' : 'إضافة العضو'}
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