import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useFamilyDataStore from '@/store/admin/FamilyDataStore';
import type { FamilyData, FamilyDataFormData } from '@/types/admin/family-data';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';

import styles from '@/sass/admin/pages/partners.module.scss';

export default function FamilyDataPage() {
    const store = useFamilyDataStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        national_id: '',
        family_name: '',
        family_members_count: '',
        housing_type: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-family-data', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({
        mutationFn: (data: FamilyDataFormData) => store.handleCreateItem(data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-family-data'] }),
    });
    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: FamilyDataFormData }) => store.handleUpdateItem(id, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-family-data'] }),
    });
    const deleteMutation = useMutation({
        mutationFn: (id: number) => store.handleDeleteItem(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-family-data'] }),
    });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<FamilyDataFormData>();

    const onSubmit = async (data: FamilyDataFormData) => {
        const res = store.editingItem
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: FamilyData) => i.full_name },
        { header: 'اسم العائلة', accessor: (i: FamilyData) => i.family_name || '—' },
        { header: 'رقم الهوية', accessor: (i: FamilyData) => i.national_id || '—' },
        { header: 'الهاتف', accessor: (i: FamilyData) => i.phone || '—' },
        { header: 'المحافظة', accessor: (i: FamilyData) => i.governorate || '—' },
        { header: 'أفراد الأسرة', accessor: (i: FamilyData) => i.family_members_count ?? '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());
        const matchesFamilyName = !filters.family_name || item.family_name?.toLowerCase().includes(filters.family_name.toLowerCase());
        const matchesMembers = !filters.family_members_count || item.family_members_count?.toString() === filters.family_members_count;
        const matchesHousing = !filters.housing_type || item.housing_type === filters.housing_type;

        return matchesName && matchesId && matchesFamilyName && matchesMembers && matchesHousing;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>بيانات الأسر</h2>
                    <p>إدارة بيانات رؤساء الأسر والوضع الأسري</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            monthly_income: 0,
                            rent_cost: 0,
                            family_members_count: 0,
                            children_count: 0,
                            disabled_count: 0,
                            patients_count: 0,
                            students_count: 0,
                            is_displaced: "لا",
                        });
                        store.openAdd();
                    }}>
                        <MdAdd /> إضافة سجل
                    </button>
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
                        placeholder="بحث بالهوية..."
                        value={filters.national_id}
                        onChange={(e) => setFilters({ ...filters, national_id: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>اسم العائلة</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="اسم العائلة..."
                        value={filters.family_name}
                        onChange={(e) => setFilters({ ...filters, family_name: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>نوع السكن</label>
                    <select
                        className={styles.input}
                        value={filters.housing_type}
                        onChange={(e) => setFilters({ ...filters, housing_type: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="ملك">ملك</option>
                        <option value="إيجار">إيجار</option>
                        <option value="مؤقت">مؤقت</option>
                        <option value="خيمة">خيمة</option>
                        <option value="مأوى">مأوى</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>أفراد الأسرة</label>
                    <input
                        type="number"
                        className={styles.input}
                        placeholder="عدد الأفراد..."
                        value={filters.family_members_count}
                        onChange={(e) => setFilters({ ...filters, family_members_count: e.target.value })}
                    />
                </div>
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            full_name: '',
                            national_id: '',
                            family_name: '',
                            family_members_count: '',
                            housing_type: '',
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
                    store.openEdit(i); // Reuse edit state for viewing
                }}
                onEdit={(i) => {
                    setIsViewMode(false);
                    reset({
                        full_name: i.full_name,
                        family_name: i.family_name || '',
                        national_id: i.national_id || '',
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        age: i.age || 0,
                        gender: i.gender || '',
                        wife_name: i.wife_name || '',
                        wife_id: i.wife_id || '',
                        phone: i.phone || '',
                        marital_status: i.marital_status || '',
                        education_level: i.education_level || '',
                        profession: i.profession || '',
                        monthly_income: i.monthly_income || 0,
                        governorate: i.governorate || '',
                        district: i.district || '',
                        address: i.address || '',
                        housing_type: i.housing_type || '',
                        rent_cost: i.rent_cost || 0,
                        housing_condition: i.housing_condition || '',
                        family_members_count: i.family_members_count || 0,
                        children_count: i.children_count || 0,
                        disabled_count: i.disabled_count || 0,
                        patients_count: i.patients_count || 0,
                        students_count: i.students_count || 0,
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
                        <p><strong>الاسم الكامل:</strong> <span>{store.editingItem.full_name}</span></p>
                        <p><strong>اسم العائلة:</strong> <span>{store.editingItem.family_name || '—'}</span></p>
                        <p><strong>رقم الهوية:</strong> <span>{store.editingItem.national_id || '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>العمر:</strong> <span>{store.editingItem.age ?? '—'}</span></p>
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>اسم الزوجة:</strong> <span>{store.editingItem.wife_name || '—'}</span></p>
                        <p><strong>رقم هوية الزوجة:</strong> <span>{store.editingItem.wife_id || '—'}</span></p>
                        <p><strong>رقم الجوال:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>الحالة الاجتماعية:</strong> <span>{store.editingItem.marital_status || '—'}</span></p>
                        <p><strong>المؤهل العلمي:</strong> <span>{store.editingItem.education_level || '—'}</span></p>
                        <p><strong>المهنة:</strong> <span>{store.editingItem.profession || '—'}</span></p>
                        <p><strong>الدخل الشهري:</strong> <span>{store.editingItem.monthly_income || '—'}</span></p>
                        <p><strong>المحافظة:</strong> <span>{store.editingItem.governorate || '—'}</span></p>
                        <p><strong>الحي / المنطقة:</strong> <span>{store.editingItem.district || '—'}</span></p>
                        <p><strong>العنوان:</strong> <span>{store.editingItem.address || '—'}</span></p>
                        <p><strong>نوع السكن:</strong> <span>{store.editingItem.housing_type || '—'}</span></p>
                        <p><strong>تكلفة الإيجار:</strong> <span>{store.editingItem.rent_cost || '—'}</span></p>
                        <p><strong>حالة السكن:</strong> <span>{store.editingItem.housing_condition || '—'}</span></p>
                        <p><strong>عدد أفراد الأسرة:</strong> <span>{store.editingItem.family_members_count ?? '—'}</span></p>
                        <p><strong>عدد الأطفال:</strong> <span>{store.editingItem.children_count ?? '—'}</span></p>
                        <p><strong>عدد ذوي الاحتياجات:</strong> <span>{store.editingItem.disabled_count ?? '—'}</span></p>
                        <p><strong>عدد المرضى:</strong> <span>{store.editingItem.patients_count ?? '—'}</span></p>
                        <p><strong>عدد الطلاب:</strong> <span>{store.editingItem.students_count ?? '—'}</span></p>
                        {store.editingItem.id_image && (
                            <div className="admin-view-image-preview">
                                <strong>صورة الهوية:</strong>
                                <img src={store.editingItem.id_image} alt="صورة الهوية" />
                            </div>
                        )}
                        {store.editingItem.housing_proof_image && (
                            <div className="admin-view-image-preview">
                                <strong>وثيقة السكن:</strong>
                                <img src={store.editingItem.housing_proof_image} alt="وثيقة السكن" />
                            </div>
                        )}
                        <div style={{ gridColumn: '1 / -1', marginTop: '15px', textAlign: 'left' }}>
                            <button className={styles.btnCancel} onClick={store.closeModal}>إغلاق</button>
                        </div>
                    </div>
                ) : (
                    <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                        <FormField label="الاسم الكامل *"><input className={styles.input} {...register('full_name', { required: "مطلوب" })} required /></FormField>
                        <FormField label="اسم العائلة *"><input className={styles.input} {...register('family_name', { required: "مطلوب" })} required /></FormField>
                        <FormField label="رقم الهوية *"><input className={styles.input} {...register('national_id', { required: "مطلوب" })} required /></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="العمر"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} /></FormField>
                        <FormField label="الجنس *">
                            <select className={styles.input} {...register('gender', { required: "مطلوب" })} required>
                                <option value="">اختر</option>
                                <option value="ذكر">ذكر</option>
                                <option value="أنثى">أنثى</option>
                            </select>
                        </FormField>
                        <FormField label="اسم الزوجة"><input className={styles.input} {...register('wife_name')} /></FormField>
                        <FormField label="رقم هوية الزوجة"><input className={styles.input} {...register('wife_id')} /></FormField>
                        <FormField label="رقم الجوال *"><input className={styles.input} {...register('phone', { required: "مطلوب" })} required /></FormField>
                        <FormField label="الحالة الاجتماعية *">
                            <select className={styles.input} {...register('marital_status', { required: "مطلوب" })} required>
                                <option value="">اختر</option>
                                <option value="أعزب">أعزب</option>
                                <option value="متزوج">متزوج</option>
                                <option value="مطلق">مطلق</option>
                                <option value="أرمل">أرمل</option>
                            </select>
                        </FormField>
                        <FormField label="المؤهل العلمي"><input className={styles.input} {...register('education_level')} /></FormField>
                        <FormField label="المهنة"><input className={styles.input} {...register('profession')} /></FormField>
                        <FormField label="الدخل الشهري"><input type="number" className={styles.input} {...register('monthly_income', { valueAsNumber: true })} /></FormField>
                        <FormField label="المحافظة"><input className={styles.input} {...register('governorate')} /></FormField>
                        <FormField label="الحي / المنطقة"><input className={styles.input} {...register('district')} /></FormField>
                        <FormField label="العنوان *"><input className={styles.input} {...register('address', { required: "مطلوب" })} required /></FormField>
                        <FormField label="نوع السكن">
                            <select className={styles.input} {...register('housing_type')}>
                                <option value="">اختر</option>
                                <option value="ملك">ملك</option>
                                <option value="إيجار">إيجار</option>
                                <option value="مؤقت">مؤقت</option>
                                <option value="خيمة">خيمة</option>
                                <option value="مأوى">مأوى</option>
                            </select>
                        </FormField>
                        <FormField label="تكلفة الإيجار"><input type="number" className={styles.input} {...register('rent_cost', { valueAsNumber: true })} /></FormField>
                        <FormField label="حالة السكن">
                            <select className={styles.input} {...register('housing_condition')}>
                                <option value="">اختر</option>
                                <option value="متضرر">متضرر</option>
                                <option value="جيد">جيد</option>
                                <option value="متوسط">متوسط</option>
                            </select>
                        </FormField>
                        <FormField label="عدد أفراد الأسرة *"><input type="number" className={styles.input} {...register('family_members_count', { required: "مطلوب", valueAsNumber: true })} required /></FormField>
                        <FormField label="عدد الأطفال"><input type="number" className={styles.input} {...register('children_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="عدد ذوي الاحتياجات"><input type="number" className={styles.input} {...register('disabled_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="عدد المرضى"><input type="number" className={styles.input} {...register('patients_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="عدد الطلاب"><input type="number" className={styles.input} {...register('students_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="صورة الهوية"><input type="file" accept="image/*" {...register('id_image')} /></FormField>
                        <FormField label="وثيقة السكن"><input type="file" accept="image/*" {...register('housing_proof_image')} /></FormField>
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
