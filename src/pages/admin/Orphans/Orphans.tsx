import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useOrphansStore from '@/store/admin/OrphansStore';
import type { Orphan, OrphanFormData } from '@/types/admin/orphans';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function OrphansPage() {
    const store = useOrphansStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        gender: '',
        national_id: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-orphans', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: OrphanFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-orphans'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: OrphanFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-orphans'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-orphans'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<OrphanFormData>();

    const onSubmit = async (data: OrphanFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: Orphan) => i.full_name },
        { header: 'الجنس', accessor: (i: Orphan) => i.gender || '—' },
        { header: 'الصف الدراسي', accessor: (i: Orphan) => i.school_grade || '—' },
        { header: 'يتيم من', accessor: (i: Orphan) => i.orphan_of || '—' },
        { header: 'سبب الوفاة', accessor: (i: Orphan) => i.death_cause || '—' },
        { header: 'الولي الشرعي', accessor: (i: Orphan) => i.guardian || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesGender = !filters.gender || item.gender === filters.gender;
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());

        return matchesName && matchesGender && matchesId;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>الأيتام</h2><p>إدارة سجلات الأيتام واحتياجاتهم</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            family_members_count: 0,
                            death_date: new Date().toISOString().split('T')[0],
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
                        gender: i.gender || '',
                        national_id: i.national_id || '',
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        age: i.age || '',
                        school_grade: i.school_grade || '',
                        orphan_of: i.orphan_of || '',
                        death_date: i.death_date?.split('T')[0] || '',
                        death_cause: i.death_cause || '',
                        guardian: i.guardian || '',
                        father_name: i.father_name || '',
                        father_id: i.father_id || '',
                        mother_name: i.mother_name || '',
                        mother_id: i.mother_id || '',
                        family_members_count: i.family_members_count || '',
                        governorate: i.governorate || '',
                        neighborhood: i.neighborhood || '',
                        phone_number: i.phone_number || '',
                        wallet_number: i.wallet_number || '',
                        wallet_owner_name: i.wallet_owner_name || '',
                        guardian_name: i.guardian_name || '',
                        guardian_id: i.guardian_id || '',
                        alternative_phone_number: i.alternative_phone_number || '',
                        guardian_relationship: i.guardian_relationship || '',
                        legal_guardian_id: i.legal_guardian_id || '',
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
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>العمر:</strong> <span>{store.editingItem.age || '—'}</span></p>
                        <p><strong>الصف الدراسي:</strong> <span>{store.editingItem.school_grade || '—'}</span></p>
                        <p><strong>يتيم من:</strong> <span>{store.editingItem.orphan_of || '—'}</span></p>
                        <p><strong>تاريخ الوفاة:</strong> <span>{store.editingItem.death_date ? new Date(store.editingItem.death_date).toLocaleDateString() : '—'}</span></p>
                        <p><strong>سبب الوفاة:</strong> <span>{store.editingItem.death_cause || '—'}</span></p>
                        <p><strong>الولي الشرعي:</strong> <span>{store.editingItem.guardian || '—'}</span></p>
                        <p><strong>اسم الاب:</strong> <span>{store.editingItem.father_name || '—'}</span></p>
                        <p><strong>رقم هوية الاب:</strong> <span>{store.editingItem.father_id || '—'}</span></p>
                        <p><strong>اسم الام:</strong> <span>{store.editingItem.mother_name || '—'}</span></p>
                        <p><strong>رقم هوية الام:</strong> <span>{store.editingItem.mother_id || '—'}</span></p>
                        <p><strong>عدد افراد الاسرة:</strong> <span>{store.editingItem.family_members_count || '—'}</span></p>
                        <p><strong>المحافظة:</strong> <span>{store.editingItem.governorate || '—'}</span></p>
                        <p><strong>الحي:</strong> <span>{store.editingItem.neighborhood || '—'}</span></p>
                        <p><strong>رقم الجوال:</strong> <span>{store.editingItem.phone_number || '—'}</span></p>
                        <p><strong>رقم المحفظه:</strong> <span>{store.editingItem.wallet_number || '—'}</span></p>
                        <p><strong>اسم صاحب المحفظه:</strong> <span>{store.editingItem.wallet_owner_name || '—'}</span></p>
                        <p><strong>اسم الواصي:</strong> <span>{store.editingItem.guardian_name || '—'}</span></p>
                        <p><strong>رقم هوية الواصي:</strong> <span>{store.editingItem.guardian_id || '—'}</span></p>
                        <p><strong>رقم جوال بديل:</strong> <span>{store.editingItem.alternative_phone_number || '—'}</span></p>
                        <p><strong>صلة قرابة الواصي:</strong> <span>{store.editingItem.guardian_relationship || '—'}</span></p>
                        <p><strong>رقم هوية الولي:</strong> <span>{store.editingItem.legal_guardian_id || '—'}</span></p>
                        <div style={{ gridColumn: '1 / -1', marginTop: '15px', textAlign: 'left' }}>
                            <button className={styles.btnCancel} onClick={store.closeModal}>إغلاق</button>
                        </div>
                    </div>
                ) : (
                    <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                        <FormField label="الاسم الكامل *"><input className={styles.input} {...register('full_name')} required /></FormField>
                        <FormField label="الجنس *"><select className={styles.input} {...register('gender')} required><option value="">اختر</option><option value="ذكر">ذكر</option><option value="أنثى">أنثى</option></select></FormField>
                        <FormField label="رقم الهوية *"><input className={styles.input} {...register('national_id')} required /></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="العمر"><input className={styles.input} {...register('age')} /></FormField>
                        <FormField label="الصف الدراسي"><input className={styles.input} {...register('school_grade')} /></FormField>
                        <FormField label="يتيم من"><select className={styles.input} {...register('orphan_of')}><option value="">اختر</option><option value="الأب">الأب</option><option value="الأم">الأم</option><option value="كلاهما">كلاهما</option></select></FormField>
                        <FormField label="تاريخ الوفاة"><input type="date" className={styles.input} {...register('death_date')} /></FormField>
                        <FormField label="سبب الوفاة"><select className={styles.input} {...register('death_cause')}><option value="">اختر</option><option value="مرض">مرض</option><option value="استشهاد">استشهاد</option><option value="حادث">حادث</option><option value="وفاة طبيعية">وفاة طبيعية</option></select></FormField>
                        <FormField label="الولي الشرعي"><select className={styles.input} {...register('guardian')}><option value="">اختر</option><option value="أم">أم</option><option value="جهة">جهة</option><option value="جد">جد</option><option value="عم">عم</option><option value="لا يوجد">لا يوجد</option></select></FormField>
                        <FormField label="اسم الاب"><input className={styles.input} {...register('father_name')} /></FormField>
                        <FormField label="رقم هوية الاب"><input className={styles.input} {...register('father_id')} /></FormField>
                        <FormField label="اسم الام"><input className={styles.input} {...register('mother_name')} /></FormField>
                        <FormField label="رقم هوية الام"><input className={styles.input} {...register('mother_id')} /></FormField>
                        <FormField label="عدد افراد الاسرة"><input type="number" className={styles.input} {...register('family_members_count')} /></FormField>
                        <FormField label="المحافظة"><input className={styles.input} {...register('governorate')} /></FormField>
                        <FormField label="الحي"><input className={styles.input} {...register('neighborhood')} /></FormField>
                        <FormField label="رقم الجوال"><input className={styles.input} {...register('phone_number')} /></FormField>
                        <FormField label="رقم المحفظه"><input className={styles.input} {...register('wallet_number')} /></FormField>
                        <FormField label="اسم صاحب المحفظه"><input className={styles.input} {...register('wallet_owner_name')} /></FormField>
                        <FormField label="اسم الواصي"><input className={styles.input} {...register('guardian_name')} /></FormField>
                        <FormField label="رقم هوية الواصي"><input className={styles.input} {...register('guardian_id')} /></FormField>
                        <FormField label="رقم جوال بديل"><input className={styles.input} {...register('alternative_phone_number')} /></FormField>
                        <FormField label="صلة قرابة الواصي"><input className={styles.input} {...register('guardian_relationship')} /></FormField>
                        <FormField label="رقم هوية الولي"><input className={styles.input} {...register('legal_guardian_id')} /></FormField>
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
