import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useMartyrsStore from '@/store/admin/MartyrsStore';
import type { Martyr, MartyrFormData } from '@/types/admin/martyrs';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function MartyrsPage() {
    const store = useMartyrsStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        national_id: '',
        dependent_family_members: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-martyrs', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: MartyrFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-martyrs'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: MartyrFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-martyrs'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-martyrs'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<MartyrFormData>();
    const onSubmit = async (data: MartyrFormData) => {
        const payload = { ...data };
        if (payload.needs && typeof payload.needs === 'string') payload.needs = JSON.stringify(payload.needs.split(',').map(s => s.trim()));

        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data: payload })
            : await createMutation.mutateAsync(payload);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: Martyr) => i.full_name },
        { header: 'مكان الاستشهاد', accessor: (i: Martyr) => i.martyrdom_place || '—' },
        { header: 'سبب الاستشهاد', accessor: (i: Martyr) => i.martyrdom_cause || '—' },
        { header: 'أفراد الأسرة المعيلة', accessor: (i: Martyr) => i.dependent_family_members ?? '—' },
        { header: 'الوضع الاقتصادي', accessor: (i: Martyr) => i.family_economic_status || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());
        const matchesDependent = !filters.dependent_family_members || item.dependent_family_members?.toString() === filters.dependent_family_members;

        return matchesName && matchesId && matchesDependent;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>الشهداء</h2><p>إدارة سجلات الشهداء وأسرهم</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            dependent_family_members: 0,
                            martyrdom_date: new Date().toISOString().split('T')[0],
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
                    <label>رقم الهوية</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="رقم الهوية..."
                        value={filters.national_id}
                        onChange={(e) => setFilters({ ...filters, national_id: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>أفراد الأسرة المعيلة</label>
                    <input
                        type="number"
                        className={styles.input}
                        placeholder="عدد الأفراد..."
                        value={filters.dependent_family_members}
                        onChange={(e) => setFilters({ ...filters, dependent_family_members: e.target.value })}
                    />
                </div>
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            full_name: '',
                            national_id: '',
                            dependent_family_members: '',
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
                        gender: i.gender || '',
                        phone: i.phone || '',
                        wifeName: i.wifeName || '',
                        wifeNationalId: i.wifeNationalId || '',
                        age: i.age || 0,
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        martyrdom_date: i.martyrdom_date?.split('T')[0] || '',
                        martyrdom_place: i.martyrdom_place || '',
                        martyrdom_cause: i.martyrdom_cause || '',
                        dependent_family_members: i.dependent_family_members || 0,
                        family_economic_status: i.family_economic_status || '',
                        needs: Array.isArray(i.needs) ? i.needs.join(', ') : i.needs || '',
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
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>اسم الزوجة:</strong> <span>{store.editingItem.wifeName || '—'}</span></p>
                        <p><strong>رقم هوية الزوجة:</strong> <span>{store.editingItem.wifeNationalId || '—'}</span></p>
                        <p><strong>العمر:</strong> <span>{store.editingItem.age ?? '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>تاريخ الاستشهاد:</strong> <span>{store.editingItem.martyrdom_date ? new Date(store.editingItem.martyrdom_date).toLocaleDateString() : '—'}</span></p>
                        <p><strong>مكان الاستشهاد:</strong> <span>{store.editingItem.martyrdom_place || '—'}</span></p>
                        <p><strong>سبب الاستشهاد:</strong> <span>{store.editingItem.martyrdom_cause || '—'}</span></p>
                        <p><strong>أفراد الأسرة المعيلة:</strong> <span>{store.editingItem.dependent_family_members ?? '—'}</span></p>
                        <p><strong>الوضع الاقتصادي:</strong> <span>{store.editingItem.family_economic_status || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>الاحتياجات:</strong> <span>{Array.isArray(store.editingItem.needs) ? store.editingItem.needs.join('، ') : store.editingItem.needs || '—'}</span></p>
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
                        <FormField label="العمر"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} /></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="تاريخ الاستشهاد"><input type="date" className={styles.input} {...register('martyrdom_date')} /></FormField>
                        <FormField label="مكان الاستشهاد"><input className={styles.input} {...register('martyrdom_place')} /></FormField>
                        <FormField label="سبب الاستشهاد">
                            <select className={styles.input} {...register('martyrdom_cause')}>
                                <option value="">اختر</option>
                                <option value="استهداف شخصي">استهداف شخصي</option>
                                <option value="استهداف مجموعة">استهداف مجموعة</option>
                                <option value="هدم منزل">هدم منزل</option>
                            </select>
                        </FormField>
                        <FormField label="أفراد الأسرة المعيلة *"><input type="number" className={styles.input} {...register('dependent_family_members', { valueAsNumber: true })} required /></FormField>
                        <FormField label="الوضع الاقتصادي">
                            <select className={styles.input} {...register('family_economic_status')}>
                                <option value="">اختر</option>
                                <option value="فقيرة">فقيرة</option>
                                <option value="متوسطة">متوسطة</option>
                                <option value="جيدة">جيدة</option>
                            </select>
                        </FormField>
                        <FormField label="الاحتياجات (مفصولة بفاصلة)"><input className={styles.input} {...register('needs')} placeholder="مثال: مأوى، طعام، أغطية..." /></FormField>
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
