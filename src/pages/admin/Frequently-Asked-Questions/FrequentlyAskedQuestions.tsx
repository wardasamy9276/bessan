import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { MdAdd, MdDelete } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useFaqAdminStore from '@/store/admin/FaqsStore';
import type { AdminFaq, AdminFaqFormData } from '@/types/admin/faqs';
import DeleteModal from '@/components/admin/DeleteModal';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import styles from '@/sass/admin/pages/faqs.module.scss';

const FrequentlyAskedQuestions: React.FC = () => {
    const {
        handleGetFaqs,
        handleCreateFaq,
        handleUpdateFaq,
        handleDeleteFaq,
        faqs,
        isModalOpen,
        editingItem,
        isDeleteModalOpen,
        itemToDelete,
        openAdd,
        openEdit,
        closeModal,
        openDeleteModal,
        closeDeleteModal
    } = useFaqAdminStore();

    const queryClient = useQueryClient();

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-faqs'],
        queryFn: () => handleGetFaqs(),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminFaqFormData) => handleCreateFaq(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-faqs'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminFaqFormData }) => handleUpdateFaq(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-faqs'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteFaq(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-faqs'] });
        },
    });

    // ── Form Handling ──────────────────────────────────────────
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors, isSubmitting },
    } = useForm<AdminFaqFormData & { listItemsAr: { value: string }[], listItemsEn: { value: string }[] }>({
        defaultValues: {
            listItemsAr: [],
            listItemsEn: []
        }
    });

    const { fields: fieldsAr, append: appendAr, remove: removeAr } = useFieldArray({
        control,
        name: "listItemsAr"
    });

    const { fields: fieldsEn, append: appendEn, remove: removeEn } = useFieldArray({
        control,
        name: "listItemsEn"
    });

    const handleOpenAdd = () => {
        reset({
            question_ar: '',
            question_en: '',
            answer_ar: '',
            answer_en: '',
            subAnswer_ar: '',
            subAnswer_en: '',
            listItemsAr: [],
            listItemsEn: [],
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminFaq) => {
        reset({
            question_ar: item.question_ar,
            question_en: item.question_en,
            answer_ar: item.answer_ar,
            answer_en: item.answer_en,
            subAnswer_ar: item.subAnswer_ar || '',
            subAnswer_en: item.subAnswer_en || '',
            listItemsAr: item.list_ar ? item.list_ar.map(val => ({ value: val })) : [],
            listItemsEn: item.list_en ? item.list_en.map(val => ({ value: val })) : [],
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminFaqFormData & { listItemsAr: { value: string }[], listItemsEn: { value: string }[] }) => {
        const payload: AdminFaqFormData = {
            question_ar: data.question_ar,
            question_en: data.question_en,
            answer_ar: data.answer_ar,
            answer_en: data.answer_en,
            subAnswer_ar: data.subAnswer_ar,
            subAnswer_en: data.subAnswer_en,
            list_ar: data.listItemsAr.map(item => item.value).filter(val => val.trim() !== ''),
            list_en: data.listItemsEn.map(item => item.value).filter(val => val.trim() !== '')
        };

        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data: payload })
            : await createMutation.mutateAsync(payload);
        if (res?.status === 'success') reset();
    };

    const handleDelete = (item: AdminFaq) => {
        openDeleteModal(item);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        { header: 'السؤال (Ar)', accessor: 'question_ar' as keyof AdminFaq },
        { header: 'الأسئلة (En)', accessor: 'question_en' as keyof AdminFaq },
        { 
            header: 'الإجابة (Ar)', 
            accessor: (item: AdminFaq) => item.answer_ar.length > 30 ? item.answer_ar.substring(0, 30) + '...' : item.answer_ar,
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>الأسئلة الشائعة</h2>
                    <p>إدارة الأسئلة الشائعة (باللغتين العربية والإنجليزية)</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}><MdAdd /> إضافة سؤال</button>
            </div>

            <AdminTable
                columns={columns}
                data={faqs || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <AdminModal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'تعديل السؤال' : 'إضافة سؤال جديد'} size="lg">
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <div className={styles.sectionsWrapper}>
                        {/* Arabic Section */}
                        <div className={styles.arabicSection}>
                            <h3 className={styles.sectionTitleAr}>المحتوى العربي</h3>
                            <FormField label="السؤال (بالعربي)" error={errors.question_ar} required fullWidth>
                                <input {...register('question_ar', { required: 'مطلوب' })} placeholder="نص السؤال بالعربي..." />
                            </FormField>

                            <FormField label="الإجابة الأساسية (بالعربي)" error={errors.answer_ar} required fullWidth>
                                <textarea 
                                    {...register('answer_ar', { required: 'مطلوب' })} 
                                    placeholder="الإجابة بالعربي..." 
                                    rows={4}
                                    className={styles.textarea}
                                />
                            </FormField>

                            <div className={styles.pointsListContainer}>
                                <div className={styles.pointsListHeader}>
                                    <label>قائمة النقاط - عربي</label>
                                    <button 
                                        type="button" 
                                        onClick={() => appendAr({ value: '' })}
                                        className={styles.btnAddPointAr}
                                    >
                                        <MdAdd /> أضف نقطة
                                    </button>
                                </div>

                                {fieldsAr.map((field, index) => (
                                    <div key={field.id} className={styles.pointItem}>
                                        <input
                                            {...register(`listItemsAr.${index}.value` as const)}
                                            placeholder={`النقطة ${index + 1}`}
                                        />
                                        <button 
                                            type="button" 
                                            onClick={() => removeAr(index)}
                                            className={styles.btnRemovePoint}
                                        >
                                            <MdDelete size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <FormField label="إجابة فرعية - عربي" error={errors.subAnswer_ar} fullWidth>
                                <textarea 
                                    {...register('subAnswer_ar')} 
                                    placeholder="ملاحظة إضافية بالعربي..." 
                                    rows={2}
                                    className={styles.textarea}
                                />
                            </FormField>
                        </div>

                        {/* English Section */}
                        <div className={styles.englishSection}>
                            <h3 className={styles.sectionTitleEn}>English Content</h3>
                            <FormField label="Question (English)" error={errors.question_en} required fullWidth>
                                <input {...register('question_en', { required: 'Required' })} placeholder="Question in English..." />
                            </FormField>

                            <FormField label="Main Answer (English)" error={errors.answer_en} required fullWidth>
                                <textarea 
                                    {...register('answer_en', { required: 'Required' })} 
                                    placeholder="Answer in English..." 
                                    rows={4}
                                    className={styles.textarea}
                                />
                            </FormField>

                            <div className={styles.pointsListContainer}>
                                <div className={styles.pointsListHeader}>
                                    <label>Points List - English</label>
                                    <button 
                                        type="button" 
                                        onClick={() => appendEn({ value: '' })}
                                        className={styles.btnAddPointEn}
                                    >
                                        <MdAdd /> Add Point
                                    </button>
                                </div>

                                {fieldsEn.map((field, index) => (
                                    <div key={field.id} className={styles.pointItem}>
                                        <input
                                            {...register(`listItemsEn.${index}.value` as const)}
                                            placeholder={`Point ${index + 1}`}
                                        />
                                        <button 
                                            type="button" 
                                            onClick={() => removeEn(index)}
                                            className={styles.btnRemovePoint}
                                        >
                                            <MdDelete size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <FormField label="Sub Answer - English" error={errors.subAnswer_en} fullWidth>
                                <textarea 
                                    {...register('subAnswer_en')} 
                                    placeholder="Additional note in English..." 
                                    rows={2}
                                    className={styles.textarea}
                                />
                            </FormField>
                        </div>
                    </div>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث السؤال' : 'حفظ السؤال'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={itemToDelete?.question_ar}
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
};

export default FrequentlyAskedQuestions;
