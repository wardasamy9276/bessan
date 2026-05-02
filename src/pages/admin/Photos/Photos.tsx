import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MdAdd, MdDelete, MdZoomIn, MdCloudUpload } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import usePhotoAdminStore from '@/store/admin/PhotoStore';
import type { AdminPhotoFormData } from '@/types/admin/photos';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import styles from '@/sass/admin/pages/photos.module.scss';

export default function Photos() {
    const {
        handleGetPhotos,
        handleCreatePhotosBatch,
        handleDeletePhoto,
        photos,
        meta,
        setPage,
        isModalOpen,
        isDeleteModalOpen,
        itemToDelete,
        openAdd,
        closeModal,
        openDeleteModal,
        closeDeleteModal
    } = usePhotoAdminStore();

    const queryClient = useQueryClient();
    const [lightboxSrc, setLightboxSrc] = useState<string>('');
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-photos', meta.current_page],
        queryFn: () => handleGetPhotos(meta.current_page),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminPhotoFormData) => handleCreatePhotosBatch(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-photos'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeletePhoto(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-photos'] });
        },
    });

    // ── Form Handling ──────────────────────────────────────────
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { isSubmitting },
    } = useForm<AdminPhotoFormData>();

    const imageFiles = watch('images');
    useEffect(() => {
        if (imageFiles && imageFiles.length > 0) {
            const urls = Array.from(imageFiles).map(f => URL.createObjectURL(f));
            setPreviewUrls(urls);
            return () => urls.forEach(u => URL.revokeObjectURL(u));
        }
        return undefined;
    }, [imageFiles]);

    const handleOpenAdd = () => {
        setPreviewUrls([]);
        reset();
        openAdd();
    };

    const onSubmit = async (data: AdminPhotoFormData) => {
        const res = await createMutation.mutateAsync(data);
        if (res?.status === 'success') {
            setPreviewUrls([]);
            reset();
        }
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>معرض الصور الوثائقية</h2>
                    <p>إدارة صور الأنشطة والبرامج الميدانية</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}>
                    <MdAdd /> رفع صور
                </button>
            </div>

            {/* Grid */}
            {isLoading ? (
                <div className={styles.emptyState}>
                    <p>جارٍ التحميل...</p>
                </div>
            ) : !photos || photos.length === 0 ? (
                <div className={styles.emptyState}>
                    <MdCloudUpload size={48} className={styles.uploadIcon} />
                    <p>لا توجد صور بعد — ارفع صورك الأولى</p>
                </div>
            ) : (
                <div className={styles.photoGrid}>
                    {photos.map((photo) => (
                        <div key={photo.id} className={styles.photoCard}>
                            <img src={photo.image} alt={`photo-${photo.id}`} loading="lazy" />
                            <div className={styles.photoOverlay}>
                                <button
                                    type="button"
                                    title="عرض"
                                    onClick={() => setLightboxSrc(photo.image)}
                                >
                                    <MdZoomIn size={20} />
                                </button>
                                <button
                                    type="button"
                                    title="حذف"
                                    onClick={() => openDeleteModal(photo)}
                                >
                                    <MdDelete size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!isLoading && photos && photos.length > 0 && (
                <Pagination meta={meta} onPageChange={setPage} />
            )}

            {/* Upload Modal */}
            <AdminModal isOpen={isModalOpen} onClose={closeModal} title="رفع صور جديدة" size="md">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FormField
                        label="اختر الصور"
                        hint="JPG, PNG, WEBP — الحد الأقصى 5MB لكل صورة"
                        required
                    >
                        <label className={styles.uploadZone}>
                            <MdCloudUpload size={36} />
                            <p>
                                {previewUrls.length > 0
                                    ? `تم اختيار ${previewUrls.length} صورة`
                                    : 'اضغط لاختيار صور أو اسحب وأفلت'}
                            </p>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                {...register('images', { required: 'اختر صورة واحدة على الأقل' })}
                            />
                        </label>
                    </FormField>

                    {/* Preview thumbnails */}
                    {previewUrls.length > 0 && (
                        <div className={styles.previewContainer}>
                            {previewUrls.map((url, i) => (
                                <img
                                    key={i}
                                    src={url}
                                    alt={`preview-${i}`}
                                    className={styles.previewImage}
                                />
                            ))}
                        </div>
                    )}

                    <div className={styles.formActions} style={{ marginTop: '1.5rem' }}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending}>
                            {isSubmitting || createMutation.isPending ? 'جارٍ الرفع...' : 'رفع الصور'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={`الصورة المحددة`}
                isLoading={deleteMutation.isPending}
            />

            {/* Lightbox */}
            {lightboxSrc && (
                <div
                    onClick={() => setLightboxSrc('')}
                    className={styles.lightboxOverlay}
                >
                    <img
                        src={lightboxSrc}
                        alt="full"
                        className={styles.lightboxImage}
                    />
                </div>
            )}
        </div>
    );
};
