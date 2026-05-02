import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useDisabledPersonsStore from '@/store/admin/DisabledPersonsStore';
import type { DisabledPerson, DisabledPersonFormData } from '@/types/admin/disabled-persons';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function DisabledPersonsPage() {
    const store = useDisabledPersonsStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-disabled-persons', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: DisabledPersonFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-disabled-persons'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: DisabledPersonFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-disabled-persons'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-disabled-persons'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<DisabledPersonFormData>();
    const onSubmit = async (data: DisabledPersonFormData) => {
        const payload = { ...data };
        if (payload.assistance_needs && typeof payload.assistance_needs === 'string') payload.assistance_needs = JSON.stringify(payload.assistance_needs.split(',').map(s => s.trim()));

        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data: payload })
            : await createMutation.mutateAsync(payload);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: DisabledPerson) => i.full_name },
        { header: 'رقم الهاتف', accessor: (i: DisabledPerson) => i.phone || '—' },
        { header: 'نوع الإعاقة', accessor: (i: DisabledPerson) => i.disability_type || '—' },
        { header: 'درجة الإعاقة', accessor: (i: DisabledPerson) => i.disability_degree || '—' },
        { header: 'العنوان', accessor: (i: DisabledPerson) => i.address || '—' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>ذوو الإعاقة</h2><p>إدارة سجلات الأشخاص ذوي الإعاقة</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                        });
                        store.openAdd();
                    }}><MdAdd /> إضافة سجل</button>
                </div>
            </div>
            <AdminTable
                columns={columns}
                data={store.items}
                onView={(i) => {
                    setIsViewMode(true);
                    store.openEdit(i);
                }}
                onEdit={(i) => {
                    setIsViewMode(false);
                    reset({
                        full_name: i.full_name,
                        national_id: i.national_id || '',
                        phone: i.phone || '',
                        gender: i.gender || '',
                        wifeName: i.wifeName || '',
                        wifeNationalId: i.wifeNationalId || '',
                        age: i.age || 0,
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        disability_type: i.disability_type || '',
                        disability_degree: i.disability_degree || '',
                        assistance_needs: Array.isArray(i.assistance_needs) ? i.assistance_needs.join(', ') : i.assistance_needs || '',
                        address: i.address || '',
                    });
                    store.openEdit(i);
                }}
                onDelete={store.openDeleteModal}
                isLoading={isLoading}
            />
            <Pagination meta={store.meta} onPageChange={store.setPage} />
            <AdminModal isOpen={store.isModalOpen} onClose={store.closeModal} title={isViewMode ? 'تفاصيل السجل' : (store.editingItem ? 'تعديل السجل' : 'إضافة سجل جديد')} size="md">
                {isViewMode && store.editingItem ? (
                    <div className="admin-info-grid">
                        <p><strong>الاسم الكامل:</strong> <span>{store.editingItem.full_name}</span></p>
                        <p><strong>رقم الهوية:</strong> <span>{store.editingItem.national_id || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>اسم الزوجة:</strong> <span>{store.editingItem.wifeName || '—'}</span></p>
                        <p><strong>رقم هوية الزوجة:</strong> <span>{store.editingItem.wifeNationalId || '—'}</span></p>
                        <p><strong>العمر:</strong> <span>{store.editingItem.age ?? '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>نوع الإعاقة:</strong> <span>{store.editingItem.disability_type || '—'}</span></p>
                        <p><strong>درجة الإعاقة:</strong> <span>{store.editingItem.disability_degree || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>الاحتياجات المساعدة:</strong> <span>{Array.isArray(store.editingItem.assistance_needs) ? store.editingItem.assistance_needs.join('، ') : store.editingItem.assistance_needs || '—'}</span></p>
                        <p><strong>العنوان:</strong> <span>{store.editingItem.address || '—'}</span></p>
                        {store.editingItem.medical_report && (
                            <div className="admin-view-image-preview">
                                <strong>التقرير الطبي:</strong>
                                <img src={store.editingItem.medical_report} alt="التقرير الطبي" />
                            </div>
                        )}
                        <div style={{ gridColumn: '1 / -1', marginTop: '15px', textAlign: 'left' }}>
                            <button className={styles.btnCancel} onClick={store.closeModal}>إغلاق</button>
                        </div>
                    </div>
                ) : (
                    <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                        <FormField label="الاسم الكامل *"><input className={styles.input} {...register('full_name')} required /></FormField>
                        <FormField label="رقم الهوية *"><input className={styles.input} {...register('national_id')} required /></FormField>
                        <FormField label="رقم الهاتف *"><input className={styles.input} {...register('phone')} required /></FormField>
                        <FormField label="الجنس *">
                            <select className={styles.input} {...register('gender')} required>
                                <option value="">اختر</option>
                                <option value="ذكر">ذكر</option>
                                <option value="أنثى">أنثى</option>
                            </select>
                        </FormField>
                        <FormField label="اسم الزوجة"><input className={styles.input} {...register('wifeName')} /></FormField>
                        <FormField label="رقم هوية الزوجة"><input className={styles.input} {...register('wifeNationalId')} /></FormField>
                        <FormField label="العمر *"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} required /></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="نوع الإعاقة">
                            <select className={styles.input} {...register('disability_type')}>
                                <option value="">اختر</option>
                                <option value="حركية">حركية</option>
                                <option value="بصرية">بصرية</option>
                                <option value="سمعية">سمعية</option>
                                <option value="ذهنية">ذهنية</option>
                                <option value="توحد">توحد</option>
                            </select>
                        </FormField>
                        <FormField label="درجة الإعاقة">
                            <select className={styles.input} {...register('disability_degree')}>
                                <option value="">اختر</option>
                                <option value="بسيطة">بسيطة</option>
                                <option value="متوسطة">متوسطة</option>
                                <option value="شديدة">شديدة</option>
                            </select>
                        </FormField>
                        <FormField label="الاحتياجات المساعدة"><input className={styles.input} {...register('assistance_needs')} placeholder="كرسي، جهاز سمع..." /></FormField>
                        <FormField label="العنوان *"><input className={styles.input} {...register('address')} required /></FormField>
                        <FormField label="التقرير الطبي"><input type="file" accept="image/*" {...register('medical_report')} /></FormField>
                        <div className={styles.formActions}>
                            <button type="button" className={styles.btnCancel} onClick={store.closeModal}>إلغاء</button>
                            <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                                {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : store.editingItem ? 'تحديث' : 'إضافة'}
                            </button>
                        </div>
                    </form>
                )}
            </AdminModal>
            <DeleteModal isOpen={store.isDeleteModalOpen} onClose={store.closeDeleteModal} onConfirm={() => store.itemToDelete && deleteMutation.mutateAsync(store.itemToDelete.id)} itemName="هذا السجل" isLoading={deleteMutation.isPending} />
        </div>
    );
}
