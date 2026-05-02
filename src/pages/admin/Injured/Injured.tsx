import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useInjuredStore from '@/store/admin/InjuredStore';
import type { Injured, InjuredFormData } from '@/types/admin/injured';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function InjuredPage() {
    const store = useInjuredStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        injury_degree: '',
        national_id: '',
        gender: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-injured', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: InjuredFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-injured'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: InjuredFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-injured'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-injured'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<InjuredFormData>();
    const onSubmit = async (data: InjuredFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: Injured) => i.full_name },
        { header: 'نوع الإصابة', accessor: (i: Injured) => i.injury_type || '—' },
        { header: 'درجة الإصابة', accessor: (i: Injured) => i.injury_degree || '—' },
        { header: 'موقع الإصابة', accessor: (i: Injured) => i.injury_location || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesDegree = !filters.injury_degree || item.injury_degree === filters.injury_degree;
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());
        const matchesGender = !filters.gender || item.gender === filters.gender;

        return matchesName && matchesDegree && matchesId && matchesGender;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>الجرحى</h2><p>إدارة سجلات المصابين والجرحى</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            injury_date: new Date().toISOString().split('T')[0],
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
                    <label>درجة الإصابة</label>
                    <select
                        className={styles.input}
                        value={filters.injury_degree}
                        onChange={(e) => setFilters({ ...filters, injury_degree: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="شديدة">شديدة</option>
                        <option value="متوسطة">متوسطة</option>
                        <option value="طفيفة">طفيفة</option>
                    </select>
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
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            full_name: '',
                            injury_degree: '',
                            national_id: '',
                            gender: '',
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
                        injury_type: i.injury_type || '',
                        injury_degree: i.injury_degree || '',
                        injury_date: i.injury_date?.split('T')[0] || '',
                        injury_location: i.injury_location || '',
                    });
                    store.openEdit(i);
                }}
                onDelete={store.openDeleteModal}
                isLoading={isLoading}
            />
            <Pagination meta={store.meta || { current_page: 1, last_page: 1, per_page: 15, total: 0, from: 0, to: 0 }} onPageChange={store.setPage} />
            <AdminModal isOpen={store.isModalOpen} onClose={store.closeModal} title={isViewMode ? 'تفاصيل السجل' : (store.editingItem ? 'تعديل السجل' : 'إضافة سجل جديد')} size="md">
                {isViewMode && store.editingItem ? (
                    <div className={styles.viewContainer} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', padding: '10px' }}>
                        <p><strong>الاسم الكامل:</strong> {store.editingItem.full_name}</p>
                        <p><strong>رقم الهوية:</strong> {store.editingItem.national_id || '—'}</p>
                        <p><strong>العمر:</strong> {store.editingItem.age ?? '—'}</p>
                        <p><strong>الجنس:</strong> {store.editingItem.gender || '—'}</p>
                        <p><strong>رقم الهاتف:</strong> {store.editingItem.phone || '—'}</p>
                        <p><strong>نوع الإصابة:</strong> {store.editingItem.injury_type || '—'}</p>
                        <p><strong>درجة الإصابة:</strong> {store.editingItem.injury_degree || '—'}</p>
                        <p><strong>تاريخ الإصابة:</strong> {store.editingItem.injury_date ? new Date(store.editingItem.injury_date).toLocaleDateString() : '—'}</p>
                        <p><strong>موقع الإصابة:</strong> {store.editingItem.injury_location || '—'}</p>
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
                        <FormField label="الجنس *">
                            <select className={styles.input} {...register('gender')} required>
                                <option value="">اختر</option>
                                <option value="ذكر">ذكر</option>
                                <option value="أنثى">أنثى</option>
                            </select>
                        </FormField>
                        <FormField label="نوع الإصابة">
                            <select className={styles.input} {...register('injury_type')}>
                                <option value="">اختر</option>
                                <option value="في الرأس">في الرأس</option>
                                <option value="اليدين">اليدين</option>
                                <option value="القدمين">القدمين</option>
                                <option value="الجسم">الجسم</option>
                            </select>
                        </FormField>
                        <FormField label="درجة الإصابة">
                            <select className={styles.input} {...register('injury_degree')}>
                                <option value="">اختر</option>
                                <option value="شديدة">شديدة</option>
                                <option value="متوسطة">متوسطة</option>
                                <option value="طفيفة">طفيفة</option>
                            </select>
                        </FormField>
                        <FormField label="تاريخ الإصابة"><input type="date" className={styles.input} {...register('injury_date')} /></FormField>
                        <FormField label="موقع الإصابة">
                            <select className={styles.input} {...register('injury_location')}>
                                <option value="">اختر</option>
                                <option value="المنزل">المنزل</option>
                                <option value="النزوح">النزوح</option>
                                <option value="الشارع">الشارع</option>
                                <option value="العمل">العمل</option>
                            </select>
                        </FormField>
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
