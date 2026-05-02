import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useDisplacementCampsStore from '@/store/admin/DisplacementCampsStore';
import type { DisplacementCamp, DisplacementCampFormData } from '@/types/admin/displacement-camps';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function DisplacementCampsPage() {
    const store = useDisplacementCampsStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        camp_name: '',
        family_name: '',
        national_id: '',
        original_governorate: '',
        marital_status: '',
        members_count: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-displacement-camps', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: DisplacementCampFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-displacement-camps'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: DisplacementCampFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-displacement-camps'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-displacement-camps'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<DisplacementCampFormData>();
    const onSubmit = async (data: DisplacementCampFormData) => {
        const payload = { ...data };
        if (payload.needs && typeof payload.needs === 'string') payload.needs = JSON.stringify(payload.needs.split(',').map(s => s.trim()));
        if (payload.chronic_diseases && typeof payload.chronic_diseases === 'string') payload.chronic_diseases = JSON.stringify(payload.chronic_diseases.split(',').map(s => s.trim()));

        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data: payload })
            : await createMutation.mutateAsync(payload);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'اسم المخيم', accessor: (i: DisplacementCamp) => i.camp_name || '—' },
        { header: 'الاسم كامل', accessor: (i: DisplacementCamp) => i.family_name },
        { header: 'رقم الهاتف', accessor: (i: DisplacementCamp) => i.phone || '—' },
        { header: 'المحافظة الأصلية', accessor: (i: DisplacementCamp) => i.original_governorate || '—' },
        { header: 'موقع المخيم', accessor: (i: DisplacementCamp) => i.camp_location || '—' },
        { header: 'سبب النزوح', accessor: (i: DisplacementCamp) => i.displacement_cause || '—' },
        { header: 'عدد الأفراد', accessor: (i: DisplacementCamp) => i.members_count ?? '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesCamp = !filters.camp_name || item.camp_name?.toLowerCase().includes(filters.camp_name.toLowerCase());
        const matchesFamily = !filters.family_name || item.family_name.toLowerCase().includes(filters.family_name.toLowerCase());
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());
        const matchesGov = !filters.original_governorate || item.original_governorate?.toLowerCase().includes(filters.original_governorate.toLowerCase());
        const matchesMarital = !filters.marital_status || item.marital_status === filters.marital_status;
        const matchesMembers = !filters.members_count || item.members_count?.toString() === filters.members_count;

        return matchesCamp && matchesFamily && matchesId && matchesGov && matchesMarital && matchesMembers;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>مخيمات النزوح</h2><p>إدارة سجلات النازحين في المخيمات</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            members_count: 0,
                            displacement_date: new Date().toISOString().split('T')[0],
                        });
                        store.openAdd();
                    }}><MdAdd /> إضافة سجل</button>
                </div>
            </div>

            <div className={styles.filterSection}>
                <div className={styles.filterGroup}>
                    <label>اسم المخيم</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="اسم المخيم..."
                        value={filters.camp_name}
                        onChange={(e) => setFilters({ ...filters, camp_name: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>الاسم كامل</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="بحث بالاسم..."
                        value={filters.family_name}
                        onChange={(e) => setFilters({ ...filters, family_name: e.target.value })}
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
                    <label>المحافظة الأصلية</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="المحافظة..."
                        value={filters.original_governorate}
                        onChange={(e) => setFilters({ ...filters, original_governorate: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>الحالة الاجتماعية</label>
                    <select
                        className={styles.input}
                        value={filters.marital_status}
                        onChange={(e) => setFilters({ ...filters, marital_status: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="متزوج">متزوج</option>
                        <option value="مطلق">مطلق</option>
                        <option value="أرمل">أرمل</option>
                        <option value="منفصل">منفصل</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>عدد أفراد الأسرة</label>
                    <input
                        type="number"
                        className={styles.input}
                        placeholder="عدد الأفراد..."
                        value={filters.members_count}
                        onChange={(e) => setFilters({ ...filters, members_count: e.target.value })}
                    />
                </div>
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            camp_name: '',
                            family_name: '',
                            national_id: '',
                            original_governorate: '',
                            marital_status: '',
                            members_count: '',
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
                        camp_name: i.camp_name || '',
                        family_name: i.family_name,
                        national_id: i.national_id || '',
                        phone: i.phone || '',
                        gender: i.gender || '',
                        wifeName: i.wifeName || '',
                        wifeNationalId: i.wifeNationalId || '',
                        age: i.age || 0,
                        marital_status: i.marital_status || '',
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        contact_method: i.contact_method || '',
                        has_disability: i.has_disability || '',
                        disability_type: i.disability_type || '',
                        original_governorate: i.original_governorate || '',
                        displacement_cause: i.displacement_cause || '',
                        displacement_date: i.displacement_date?.split('T')[0] || '',
                        camp_location: i.camp_location || '',
                        members_count: i.members_count || 0,
                        spouse_name: i.spouse_name || '',
                        spouse_id: i.spouse_id || '',
                        needs: Array.isArray(i.needs) ? i.needs.join(', ') : i.needs || '',
                        chronic_diseases: Array.isArray(i.chronic_diseases) ? i.chronic_diseases.join(', ') : i.chronic_diseases || '',
                    });
                    store.openEdit(i);
                }}
                onDelete={store.openDeleteModal}
                isLoading={isLoading}
            />
            <Pagination meta={store.meta} onPageChange={store.setPage} />
            <AdminModal isOpen={store.isModalOpen} onClose={store.closeModal} title={isViewMode ? 'تفاصيل السجل' : (store.editingItem ? 'تعديل السجل' : 'إضافة سجل جديد')} size="lg">
                {isViewMode && store.editingItem ? (
                    <div className="admin-info-grid">
                        <p><strong>اسم المخيم :</strong> <span>{store.editingItem.camp_name}</span></p>
                        <p><strong> الاسم كامل  :</strong> <span>{store.editingItem.family_name}</span></p>
                        <p><strong>رقم الهوية:</strong> <span>{store.editingItem.national_id || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>اسم الزوجة:</strong> <span>{store.editingItem.wifeName || '—'}</span></p>
                        <p><strong>رقم هوية الزوجة:</strong> <span>{store.editingItem.wifeNationalId || '—'}</span></p>
                        <p><strong>العمر:</strong> <span>{store.editingItem.age ?? '—'}</span></p>
                        <p><strong>الحالة الاجتماعية:</strong> <span>{store.editingItem.marital_status || '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>طريقة التواصل:</strong> <span>{store.editingItem.contact_method || '—'}</span></p>
                        <p><strong>يوجد إعاقة:</strong> <span>{store.editingItem.has_disability || '—'}</span></p>
                        <p><strong>نوع الإعاقة:</strong> <span>{store.editingItem.disability_type || '—'}</span></p>
                        <p><strong>المحافظة الأصلية:</strong> <span>{store.editingItem.original_governorate || '—'}</span></p>
                        <p><strong>سبب النزوح:</strong> <span>{store.editingItem.displacement_cause || '—'}</span></p>
                        <p><strong>تاريخ النزوح:</strong> <span>{store.editingItem.displacement_date ? new Date(store.editingItem.displacement_date).toLocaleDateString() : '—'}</span></p>
                        <p><strong>موقع المخيم:</strong> <span>{store.editingItem.camp_location || '—'}</span></p>
                        <p><strong>عدد أفراد الأسرة:</strong> <span>{store.editingItem.members_count ?? '—'}</span></p>
                        <p><strong>اسم الزوج/ة (طوارئ):</strong> <span>{store.editingItem.spouse_name || '—'}</span></p>
                        <p><strong>رقم هوية الزوج/ة (طوارئ):</strong> <span>{store.editingItem.spouse_id || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>الاحتياجات:</strong> <span>{Array.isArray(store.editingItem.needs) ? store.editingItem.needs.join('، ') : store.editingItem.needs || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>الأمراض المزمنة (إن وجدت):</strong> <span>{Array.isArray(store.editingItem.chronic_diseases) ? store.editingItem.chronic_diseases.join('، ') : store.editingItem.chronic_diseases || '—'}</span></p>
                        <div style={{ gridColumn: '1 / -1', marginTop: '15px', textAlign: 'left' }}>
                            <button className={styles.btnCancel} onClick={store.closeModal}>إغلاق</button>
                        </div>
                    </div>
                ) : (
                    <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                        <FormField label="اسم المخيم *"><input className={styles.input} {...register('camp_name')} required /></FormField>
                        <FormField label="الاسم كامل *"><input className={styles.input} {...register('family_name')} required /></FormField>
                        <FormField label="رقم الهوية *"><input className={styles.input} {...register('national_id')} required /></FormField>
                        <FormField label="رقم الهاتف *"><input className={styles.input} {...register('phone')} required /></FormField>
                        <FormField label="الجنس *"><select className={styles.input} {...register('gender')} required><option value="">اختر</option><option value="ذكر">ذكر</option><option value="أنثى">أنثى</option></select></FormField>
                        <FormField label="اسم الزوجة"><input className={styles.input} {...register('wifeName')} /></FormField>
                        <FormField label="رقم هوية الزوجة"><input className={styles.input} {...register('wifeNationalId')} /></FormField>
                        <FormField label="العمر"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} /></FormField>
                        <FormField label="الحالة الاجتماعية *"><select className={styles.input} {...register('marital_status')} required><option value="">اختر</option><option value="متزوج">متزوج</option><option value="مطلق">مطلق</option><option value="أرمل">أرمل</option><option value="منفصل">منفصل</option></select></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="طريقة التواصل *"><input className={styles.input} {...register('contact_method')} required /></FormField>
                        <FormField label="يوجد إعاقة"><select className={styles.input} {...register('has_disability')}><option value="">اختر</option><option value="نعم">نعم</option><option value="لا">لا</option></select></FormField>
                        <FormField label="نوع الإعاقة"><select className={styles.input} {...register('disability_type')}><option value="">اختر</option><option value="حركية">حركية</option><option value="سمعية">سمعية</option><option value="بصرية">بصرية</option><option value="ذهنية">ذهنية</option><option value="توحد">توحد</option></select></FormField>
                        <FormField label="المحافظة الأصلية"><input className={styles.input} {...register('original_governorate')} /></FormField>
                        <FormField label="سبب النزوح"><select className={styles.input} {...register('displacement_cause')}><option value="">اختر</option><option value="الحرب">الحرب</option><option value="الظواهر الطبيعية">الظواهر الطبيعية</option></select></FormField>
                        <FormField label="تاريخ النزوح"><input type="date" className={styles.input} {...register('displacement_date')} /></FormField>
                        <FormField label="موقع المخيم"><input className={styles.input} {...register('camp_location')} /></FormField>
                        <FormField label="عدد أفراد الأسرة"><input type="number" className={styles.input} {...register('members_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="اسم الزوج/ة (طوارئ)"><input className={styles.input} {...register('spouse_name')} /></FormField>
                        <FormField label="رقم هوية الزوج/ة (طوارئ)"><input className={styles.input} {...register('spouse_id')} /></FormField>
                        <FormField label="الاحتياجات (مفصولة بفاصلة)"><input className={styles.input} {...register('needs')} placeholder="مأوى، طعام، أغطية..." /></FormField>
                        <FormField label="الأمراض المزمنة (مفصولة بفاصلة)"><input className={styles.input} {...register('chronic_diseases')} placeholder="سكر، ضغط..." /></FormField>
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
