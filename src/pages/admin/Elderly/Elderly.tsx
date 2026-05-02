import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useElderlyStore from '@/store/admin/ElderlyStore';
import type { Elderly, ElderlyFormData } from '@/types/admin/elderly';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function ElderlyPage() {
    const store = useElderlyStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        gender: '',
        has_companion: '',
        national_id: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-elderly', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: ElderlyFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-elderly'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: ElderlyFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-elderly'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-elderly'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ElderlyFormData>();
    const onSubmit = async (data: ElderlyFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: Elderly) => i.full_name },
        { header: 'العمر', accessor: (i: Elderly) => i.age ?? '—' },
        { header: 'الجنس', accessor: (i: Elderly) => i.gender || '—' },
        { header: 'الوضع الصحي', accessor: (i: Elderly) => i.health_condition || '—' },
        { header: 'حرية الحركة', accessor: (i: Elderly) => i.mobility || '—' },
        { header: 'يوجد مرافق', accessor: (i: Elderly) => i.has_companion || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesGender = !filters.gender || item.gender === filters.gender;
        const matchesCompanion = !filters.has_companion || item.has_companion === filters.has_companion;
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());

        return matchesName && matchesGender && matchesCompanion && matchesId;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>كبار السن</h2><p>إدارة سجلات كبار السن واحتياجاتهم</p></div>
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
                    <label>الجنس</label>
                    <select
                        className={styles.input}
                        value={filters.gender}
                        onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>يوجد مرافق</label>
                    <select
                        className={styles.input}
                        value={filters.has_companion}
                        onChange={(e) => setFilters({ ...filters, has_companion: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="نعم">نعم</option>
                        <option value="لا">لا</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>رقم الهوية</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="بحث بالهوية..."
                        value={filters.national_id}
                        onChange={(e) => setFilters({ ...filters, national_id: e.target.value })}
                    />
                </div>
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            full_name: '',
                            gender: '',
                            has_companion: '',
                            national_id: '',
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
                        age: i.age || 0,
                        gender: i.gender || '',
                        phone: i.phone || '',
                        health_condition: i.health_condition || '',
                        mobility: i.mobility || '',
                        has_companion: i.has_companion || '',
                        wife_name: i.wife_name || '',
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
                        <p><strong>العمر:</strong> <span>{store.editingItem.age ?? '—'}</span></p>
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>الوضع الصحي:</strong> <span>{store.editingItem.health_condition || '—'}</span></p>
                        <p><strong>حرية الحركة:</strong> <span>{store.editingItem.mobility || '—'}</span></p>
                        <p><strong>يوجد مرافق:</strong> <span>{store.editingItem.has_companion || '—'}</span></p>
                        <p><strong>اسم الزوجة:</strong> <span>{store.editingItem.wife_name || '—'}</span></p>
                        {store.editingItem.medical_condition_image && (
                            <div className="admin-view-image-preview">
                                <strong>صورة التقرير الطبي:</strong>
                                <img src={store.editingItem.medical_condition_image} alt="صورة التقرير الطبي" />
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
                        <FormField label="العمر"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} /></FormField>
                        <FormField label="الجنس *"><select className={styles.input} {...register('gender')} required><option value="">اختر</option><option value="ذكر">ذكر</option><option value="أنثى">أنثى</option></select></FormField>
                        <FormField label="الوضع الصحي"><select className={styles.input} {...register('health_condition')}><option value="">اختر</option><option value="جيدة">جيدة</option><option value="مريض">مريض</option><option value="مزمن">مزمن</option></select></FormField>
                        <FormField label="حرية الحركة"><select className={styles.input} {...register('mobility')}><option value="">اختر</option><option value="نعم">نعم</option><option value="لا">لا</option></select></FormField>
                        <FormField label="يوجد مرافق"><select className={styles.input} {...register('has_companion')}><option value="">اختر</option><option value="نعم">نعم</option><option value="لا">لا</option></select></FormField>
                        <FormField label="اسم الزوجة"><input className={styles.input} {...register('wife_name')} /></FormField>
                        <FormField label="صورة التقرير الطبي"><input type="file" accept="image/*" {...register('medical_condition_image')} /></FormField>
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
