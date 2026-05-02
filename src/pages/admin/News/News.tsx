import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import QuillEditor from '@/components/admin/QuillEditor';
import { MdAdd, MdClose, MdNewspaper } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useNewsAdminStore from '@/store/admin/NewsStore';
import type { AdminNews, AdminNewsFormData } from '@/types/admin/news';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import { formatDate } from '@/utils/dateUtils';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import styles from '@/sass/admin/pages/news.module.scss';

export default function News() {
    const {
        handleGetNews,
        handleCreateNews,
        handleUpdateNews,
        handleDeleteNews,
        news,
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
    } = useNewsAdminStore();

    const queryClient = useQueryClient();
    const [mainImgPreview, setMainImgPreview] = useState<string>('');
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
    const [videoPreview, setVideoPreview] = useState<string>('');

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-news', meta.current_page],
        queryFn: () => handleGetNews(meta.current_page),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminNewsFormData) => handleCreateNews(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-news'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminNewsFormData }) => handleUpdateNews(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-news'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteNews(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-news'] });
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
    } = useForm<AdminNewsFormData>();

    const mainImageFiles = watch('main_image');
    const galleryFiles = watch('images');
    const videoFile = watch('video');

    useEffect(() => {
        if (mainImageFiles && mainImageFiles[0]) {
            const url = URL.createObjectURL(mainImageFiles[0]);
            setMainImgPreview(url);
            return () => URL.revokeObjectURL(url);
        }
    }, [mainImageFiles]);

    useEffect(() => {
        if (galleryFiles && galleryFiles.length > 0) {
            const urls = Array.from(galleryFiles).map(f => URL.createObjectURL(f));
            setGalleryPreviews(urls);
            return () => urls.forEach(u => URL.revokeObjectURL(u));
        } else {
            setGalleryPreviews([]);
        }
    }, [galleryFiles]);

    useEffect(() => {
        if (videoFile && videoFile[0]) {
            const url = URL.createObjectURL(videoFile[0]);
            setVideoPreview(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setVideoPreview('');
        }
    }, [videoFile]);

    const handleOpenAdd = () => {
        setMainImgPreview('');
        setGalleryPreviews([]);
        setVideoPreview('');
        reset({
            title_ar: '',
            title_en: '',
            content_ar: '',
            content_en: '',
            published_at: new Date().toISOString().split('T')[0],
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminNews) => {
        setMainImgPreview(item.main_image || '');
        setGalleryPreviews(item.gallery || []);
        setVideoPreview(item.video || '');
        reset({
            title_ar: item.title_ar,
            title_en: item.title_en,
            content_ar: item.content_ar,
            content_en: item.content_en,
            published_at: item.published_at,
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminNewsFormData) => {
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = (item: AdminNews) => {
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
            accessor: (item: AdminNews) => (
                <img
                    src={item.main_image || 'https://placehold.co/80x45/1A1D27/6C63FF?text=خبر'}
                    alt={item.title_ar}
                    className={styles.imgTable}
                    style={{ width: 80, height: 45, objectFit: 'cover', borderRadius: '4px' }}
                />
            ),
            width: '100px',
        },
        { header: 'الخبر', accessor: 'title_ar' as keyof AdminNews },
        {
            header: 'تاريخ النشر',
            accessor: (item: AdminNews) => (
                <span className={styles.date}>{formatDate(item.published_at)}</span>
            ),
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة الأخبار</h2>
                    <p>نشر وإدارة الأخبار والإعلانات بكلتا اللغتين</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}>
                    <MdAdd /> إضافة خبر
                </button>
            </div>

            <AdminTable
                columns={columns}
                data={news || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <Pagination meta={meta} onPageChange={setPage} />

            <AdminModal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingItem ? 'تعديل الخبر' : 'إضافة خبر جديد'}
                size="lg"
            >
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="العنوان (عربي)" error={errors.title_ar} required>
                        <input {...register('title_ar', { required: 'هذا الحقل مطلوب' })} placeholder="عنوان الخبر بالعربي" />
                    </FormField>

                    <FormField label="Title in English" error={errors.title_en} required>
                        <input {...register('title_en', { required: 'This field is required' })} placeholder="اكتب العنوان بالانجلش" />
                    </FormField>

                    <FormField label="تاريخ النشر" error={errors.published_at} required>
                        <input type="date" {...register('published_at', { required: 'هذا الحقل مطلوب' })} />
                    </FormField>

                    <FormField label="الصورة الرئيسية" hint="JPG, PNG, WEBP — الحد الأقصى 5MB">
                        <label className={`${styles.uploadZone} ${mainImgPreview ? styles.active : ''}`}>
                            {mainImgPreview ? (
                                <div className={styles.imagePreview}>
                                    <img src={mainImgPreview} alt="preview" />
                                    <button type="button" className={styles.removeImg} onClick={(e) => { e.preventDefault(); setMainImgPreview(''); }}>
                                        <MdClose />
                                    </button>
                                </div>
                            ) : (
                                <><MdNewspaper size={28} /><p>اضغط لاختيار صورة رئيسية</p></>
                            )}
                            <input type="file" accept="image/jpeg,image/png,image/webp" {...register('main_image')} />
                        </label>
                    </FormField>

                    <FormField label="المحتوى (عربي)" error={errors.content_ar} required fullWidth>
                        <Controller
                            name="content_ar"
                            control={control}
                            rules={{ required: 'هذا الحقل مطلوب' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    dir="rtl"
                                    placeholder="اكتب محتوى الخبر بالعربي"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="Content in English" error={errors.content_en} required fullWidth>
                        <Controller
                            name="content_en"
                            control={control}
                            rules={{ required: 'This field is required' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    dir="ltr"
                                    placeholder="Write the news content in English"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="معرض الصور (اختياري)" hint="يمكنك اختيار عدة صور" fullWidth>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <label className={styles.uploadZone}>
                                <MdAdd size={26} />
                                <p>اضغط لاختيار صور المعرض</p>
                                <input type="file" accept="image/jpeg,image/png,image/webp" multiple {...register('images')} />
                            </label>

                            {galleryPreviews && galleryPreviews.length > 0 && (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {galleryPreviews.map((url, i) => (
                                        <img
                                            key={i}
                                            src={url}
                                            alt={`preview-${i}`}
                                            style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 8, border: '1px solid #2A2D3E' }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </FormField>

                    <FormField label="فيديو (اختياري)" hint="MP4 — الحد الأقصى 50MB">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <label className={`${styles.uploadZone} ${videoPreview ? styles.active : ''}`}>
                                {videoPreview ? (
                                    <div className={styles.imagePreview}>
                                        <video src={videoPreview} style={{ width: '100%', maxHeight: '150px', objectFit: 'contain' }} controls />
                                        <button type="button" className={styles.removeImg} onClick={(e) => { e.preventDefault(); setVideoPreview(''); }}>
                                            <MdClose />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <MdAdd size={26} />
                                        <p>اضغط لاختيار ملف فيديو</p>
                                    </>
                                )}
                                <input type="file" accept="video/mp4,video/*" {...register('video')} />
                            </label>
                        </div>
                    </FormField>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث الخبر' : 'إضافة الخبر'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={itemToDelete?.title_ar}
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
}
