import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useWidowsDivorcedStore from '@/store/admin/WidowsDivorcedStore';
import type { WidowDivorced, WidowDivorcedFormData } from '@/types/admin/widows-divorced';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function WidowsDivorcedPage() {
    const store = useWidowsDivorcedStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        status: '',
        children_count: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-widows-divorced', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: WidowDivorcedFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-widows-divorced'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: WidowDivorcedFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-widows-divorced'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-widows-divorced'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<WidowDivorcedFormData>();
    const onSubmit = async (data: WidowDivorcedFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: WidowDivorced) => i.full_name },
        { header: 'رقم الهاتف', accessor: (i: WidowDivorced) => i.phone || '—' },
        { header: 'الحالة', accessor: (i: WidowDivorced) => i.status || '—' },
        { header: 'عدد الأطفال', accessor: (i: WidowDivorced) => i.children_count ?? '—' },
        { header: 'العنوان', accessor: (i: WidowDivorced) => i.address || '—' },
        { header: 'الوضع الصحي', accessor: (i: WidowDivorced) => i.health_condition || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesStatus = !filters.status || item.status === filters.status;
        const matchesChildren = !filters.children_count || item.children_count?.toString() === filters.children_count;

        return matchesName && matchesStatus && matchesChildren;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>الأرامل والمطلقات</h2><p>إدارة سجلات الأرامل والمطلقات</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            children_count: 0,
                        });
                        store.openAdd();
                    }}><MdAdd /> إضافة سجل</button>
                </div>
            </div>

            <div className={styles.filterSection}>
                <div className={styles.filterGroup}>
                    <label>الاسم الكامل</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="بحث بالاسم..."
                        value={filters.full_name}
                        onChange={(e) => setFilters({ ...filters, full_name: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>الحالة</label>
                    <select
                        className={styles.input}
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="أرملة">أرملة</option>
                        <option value="مطلقة">مطلقة</option>
                        <option value="مهجورة">مهجورة</option>
                        <option value="منفصلة">منفصلة</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>عدد الأطفال</label>
                    <input
                        type="number"
                        className={styles.input}
                        placeholder="عدد الأطفال..."
                        value={filters.children_count}
                        onChange={(e) => setFilters({ ...filters, children_count: e.target.value })}
                    />
                </div>
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            full_name: '',
                            status: '',
                            children_count: '',
                        })}
                        title="مسح الفلاتر"
                    >
                        <MdRefresh /> مسح
                    </button>
                </div>
            </div>

            <AdminTable
                columns={columns}
                data={filteredItems}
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
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        status: i.status || '',
                        children_count: i.children_count || 0,
                        income_source: i.income_source || '',
                        address: i.address || '',
                        health_condition: i.health_condition || '',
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
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>رقم الهوية:</strong> <span>{store.editingItem.national_id || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>الحالة:</strong> <span>{store.editingItem.status || '—'}</span></p>
                        <p><strong>عدد الأطفال:</strong> <span>{store.editingItem.children_count ?? '—'}</span></p>
                        <p><strong>مصدر الدخل:</strong> <span>{store.editingItem.income_source || '—'}</span></p>
                        <p><strong>العنوان:</strong> <span>{store.editingItem.address || '—'}</span></p>
                        <p><strong>الوضع الصحي:</strong> <span>{store.editingItem.health_condition || '—'}</span></p>
                        {store.editingItem.divorce_or_death_document && (
                            <div className="admin-view-image-preview">
                                <strong>وثيقة الطلاق / الوفاة:</strong>
                                <img src={store.editingItem.divorce_or_death_document} alt="وثيقة" />
                            </div>
                        )}
                        {store.editingItem.health_report_image && (
                            <div className="admin-view-image-preview">
                                <strong>صورة التقرير الطبي:</strong>
                                <img src={store.editingItem.health_report_image} alt="صورة التقرير الطبي" />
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
                        <FormField label="الجنس *"><select className={styles.input} {...register('gender')} required><option value="">اختر</option><option value="أنثى">أنثى</option><option value="ذكر">ذكر</option></select></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="الحالة *"><select className={styles.input} {...register('status')} required><option value="">اختر</option><option value="أرملة">أرملة</option><option value="مطلقة">مطلقة</option><option value="مهجورة">مهجورة</option><option value="منفصلة">منفصلة</option></select></FormField>
                        <FormField label="عدد الأطفال"><input type="number" className={styles.input} {...register('children_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="مصدر الدخل"><input className={styles.input} {...register('income_source')} /></FormField>
                        <FormField label="العنوان *"><input className={styles.input} {...register('address')} required /></FormField>
                        <FormField label="الوضع الصحي"><select className={styles.input} {...register('health_condition')}><option value="">اختر</option><option value="سليم">سليم</option><option value="مريض">مريض</option><option value="يوجد إعاقة">يوجد إعاقة</option></select></FormField>
                        <FormField label="وثيقة الطلاق / الوفاة"><input type="file" accept="image/*" {...register('divorce_or_death_document')} /></FormField>
                        <FormField label="صورة التقرير الطبي"><input type="file" accept="image/*" {...register('health_report_image')} /></FormField>
                        <div className={styles.formActions}>
                            <button type="button" className={styles.btnCancel} onClick={store.closeModal}>إلغاء</button>
                            <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>{isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : store.editingItem ? 'تحديث' : 'إضافة'}</button>
                        </div>
                    </form>
                )}
            </AdminModal>
            <DeleteModal isOpen={store.isDeleteModalOpen} onClose={store.closeDeleteModal} onConfirm={() => store.itemToDelete && deleteMutation.mutateAsync(store.itemToDelete.id)} itemName="هذا السجل" isLoading={deleteMutation.isPending} />
        </div>
    );
}
