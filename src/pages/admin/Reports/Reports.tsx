import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { MdAdd, MdCloudUpload, MdPictureAsPdf, MdOpenInNew } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useReportsAdminStore from '@/store/admin/ReportsStore';
import type { AdminReport, AdminReportFormData } from '@/types/admin/reports';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import { formatDate } from '@/utils/dateUtils';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import QuillEditor from '@/components/admin/QuillEditor';
import styles from '@/sass/admin/pages/reports.module.scss';

export default function Reports() {
    const {
        handleGetReports,
        handleCreateReport,
        handleUpdateReport,
        handleDeleteReport,
        reports,
        meta,
        setPage,
        isDeleteModalOpen,
        itemToDelete,
        openDeleteModal,
        closeDeleteModal
    } = useReportsAdminStore();
    const queryClient = useQueryClient();
    const { isModalOpen, editingItem, openAdd, openEdit, closeModal } = useReportsAdminStore();
    const [fileName, setFileName] = useState<string>('');

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-reports', meta.current_page],
        queryFn: () => handleGetReports(meta.current_page),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminReportFormData) => handleCreateReport(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminReportFormData }) => handleUpdateReport(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteReport(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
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
    } = useForm<AdminReportFormData>();

    const fileInput = watch('file');
    useEffect(() => {
        if (fileInput && fileInput[0]) {
            setFileName(fileInput[0].name);
        }
    }, [fileInput]);

    const handleOpenAdd = () => {
        setFileName('');
        reset({
            name_ar: '',
            name_en: '',
            details_ar: '',
            details_en: '',
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminReport) => {
        setFileName('');
        reset({
            name_ar: item.name_ar,
            name_en: item.name_en,
            details_ar: item.details_ar,
            details_en: item.details_en,
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminReportFormData) => {
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = async (item: AdminReport) => {
        openDeleteModal(item);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        {
            header: 'التقرير',
            accessor: (item: AdminReport) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--admin-info, #38BDF8)' }}>
                    <MdPictureAsPdf size={20} />
                    <span>{item.name_ar}</span>
                </div>
            ),
        },
        {
            header: 'التفاصيل',
            accessor: (item: AdminReport) => (
                <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.details_ar?.replace(/<[^>]*>/g, '')}
                </div>
            )
        },
        { header: 'الحجم', accessor: 'size' as keyof AdminReport },
        {
            header: 'فتح',
            accessor: (item: AdminReport) =>
                item.file ? (
                    <a href={item.file} target="_blank" rel="noopener noreferrer" style={{ color: '#38BDF8', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <MdOpenInNew /> عرض
                    </a>
                ) : <span style={{ color: '#5C6280' }}>—</span>,
        },
        {
            header: 'تاريخ الإنشاء',
            accessor: (item: AdminReport) => (
                <span className={styles.date}>{formatDate(item.created_at)}</span>
            ),
        }
    ];

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة التقارير</h2>
                    <p>رفع وإدارة التقارير السنوية والدورية بكلتا اللغتين</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}>
                    <MdAdd /> رفع تقرير
                </button>
            </div>

            {/* Table */}
            <AdminTable
                columns={columns}
                data={reports || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            {/* Pagination */}
            <Pagination meta={meta} onPageChange={setPage} />

            {/* Modal */}
            <AdminModal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingItem ? 'تعديل التقرير' : 'رفع تقرير جديد'}
                size="lg"
            >
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="اسم التقرير بالعربية" error={errors.name_ar} required>
                        <input
                            {...register('name_ar', { required: 'هذا الحقل مطلوب' })}
                            placeholder="اسم التقرير بالعربي"
                        />
                    </FormField>

                    <FormField label="Report Name in English" error={errors.name_en} required>
                        <input
                            {...register('name_en', { required: 'This field is required' })}
                            placeholder="اكتب الاسم بالانجلش"
                        />
                    </FormField>

                    <FormField label="التفاصيل بالعربية" error={errors.details_ar} required fullWidth>
                        <Controller
                            name="details_ar"
                            control={control}
                            rules={{ required: 'هذا الحقل مطلوب' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="تفاصيل التقرير بالعربي"
                                    dir="rtl"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="Details in English" error={errors.details_en} required fullWidth>
                        <Controller
                            name="details_en"
                            control={control}
                            rules={{ required: 'This field is required' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Enter details in English"
                                    dir="ltr"
                                />
                            )}
                        />
                    </FormField>

                    {/* PDF Upload */}
                    <div className={styles.fullWidth}>
                        <FormField label="ملف التقرير (PDF)" hint="الحد الأقصى 10MB" required={!editingItem}>
                            <label className={`${styles.uploadZone} ${fileName ? styles.active : ''}`}>
                                <MdCloudUpload size={32} />
                                <p>{fileName || (editingItem ? 'اختر ملفاً جديداً (اختياري)' : 'اضغط لرفع ملف PDF')}</p>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    {...register('file', { required: !editingItem ? 'ملف PDF مطلوب' : false })}
                                />
                            </label>
                            {errors.file && <p className={styles.errorText}>⚠ {String(errors.file.message)}</p>}
                        </FormField>
                    </div>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث التقرير' : 'رفع التقرير'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            {/* Delete Modal */}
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