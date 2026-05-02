import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MdAdd, MdClose } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import usePartnerAdminStore from '@/store/admin/PartnerStore';
import type { AdminPartner, AdminPartnerFormData } from '@/types/admin/partners';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function Partners() {
    const {
        handleGetPartners,
        handleCreatePartner,
        handleUpdatePartner,
        handleDeletePartner,
        partners,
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
    } = usePartnerAdminStore();

    const queryClient = useQueryClient();
    const [previewUrl, setPreviewUrl] = useState<string>('');

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-partners', meta.current_page],
        queryFn: () => handleGetPartners(meta.current_page),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminPartnerFormData) => handleCreatePartner(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-partners'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminPartnerFormData }) => handleUpdatePartner(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-partners'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeletePartner(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-partners'] });
        },
    });

    // ── Form Handling ──────────────────────────────────────────
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { isSubmitting },
    } = useForm<AdminPartnerFormData>();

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
        reset();
        openAdd();
    };

    const handleOpenEdit = (item: AdminPartner) => {
        setPreviewUrl(item.image || '');
        reset();
        openEdit(item);
    };

    const onSubmit = async (data: AdminPartnerFormData) => {
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = (item: AdminPartner) => {
        openDeleteModal(item);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        {
            header: 'الشعار',
            accessor: (item: AdminPartner) => (
                <img
                    src={item.image || 'https://placehold.co/80x42/1A1D27/6C63FF?text=Logo'}
                    alt="شعار الشريك"
                    className={styles.imgTable}
                    style={{ width: 80, height: 42, objectFit: 'contain' }}
                />
            ),
            width: '110px',
        }
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة الشركاء</h2>
                    <p>إدارة شعارات الجهات الشريكة</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}><MdAdd /> إضافة شريك</button>
            </div>

            <AdminTable
                columns={columns}
                data={partners || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <Pagination meta={meta} onPageChange={setPage} />

            <AdminModal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'تعديل شريك' : 'إضافة شريك جديد'} size="md">
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <div className={styles.fullWidth}>
                        <FormField label="شعار الشريك" hint="JPG, PNG, WEBP — الحد الأقصى 5MB">
                            <label className={styles.uploadZone}>
                                {previewUrl ? (
                                    <div className={styles.imagePreview}>
                                        <img src={previewUrl} alt="preview" style={{ objectFit: 'contain' }} />
                                        <button type="button" className={styles.removeImg} onClick={(e) => { e.preventDefault(); setPreviewUrl(''); }}>
                                            <MdClose />
                                        </button>
                                    </div>
                                ) : (
                                    <><MdAdd size={28} /><p>اختر شعار الشريك</p></>
                                )}
                                <input type="file" accept="image/jpeg,image/png,image/webp" {...register('image')} />
                            </label>
                        </FormField>
                    </div>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث' : 'إضافة الشريك'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName="هذا الشريك"
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
};