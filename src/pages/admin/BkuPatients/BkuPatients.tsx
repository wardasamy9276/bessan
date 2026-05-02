import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useBkuPatientsStore from '@/store/admin/BkuPatientsStore';
import type { BkuPatient, BkuPatientFormData } from '@/types/admin/bku-patients';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function BkuPatientsPage() {
    const store = useBkuPatientsStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        national_id: '',
        gender: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-bku-patients', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: BkuPatientFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-bku-patients'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: BkuPatientFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-bku-patients'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-bku-patients'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<BkuPatientFormData>();
    const onSubmit = async (data: BkuPatientFormData) => {
        const res = store.editingItem
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: BkuPatient) => i.full_name },
        { header: 'العمر', accessor: (i: BkuPatient) => i.age ?? '—' },
        { header: 'الجنس', accessor: (i: BkuPatient) => i.gender || '—' },
        { header: 'نوع الحمية', accessor: (i: BkuPatient) => i.diet_type || '—' },
        { header: 'تاريخ التشخيص', accessor: (i: BkuPatient) => i.diagnosis_date || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());
        const matchesGender = !filters.gender || item.gender === filters.gender;

        return matchesName && matchesId && matchesGender;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>مرضى حساسية القمح</h2><p>إدارة سجلات مرضى حساسية القمح BKU</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            diagnosis_date: new Date().toISOString().split('T')[0],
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
                        diagnosis_date: i.diagnosis_date?.split('T')[0] || '',
                        diet_type: i.diet_type || '',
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
                        <p><strong>تاريخ التشخيص:</strong> <span>{store.editingItem.diagnosis_date ? new Date(store.editingItem.diagnosis_date).toLocaleDateString() : '—'}</span></p>
                        <p><strong>نوع الحمية:</strong> <span>{store.editingItem.diet_type || '—'}</span></p>
                        {store.editingItem.medical_diagnosis_image && (
                            <div className="admin-view-image-preview">
                                <strong>صورة التشخيص:</strong>
                                <img src={store.editingItem.medical_diagnosis_image} alt="صورة التشخيص" />
                            </div>
                        )}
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
                        <FormField label="العمر *"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} required /></FormField>
                        <FormField label="الجنس *">
                            <select className={styles.input} {...register('gender')} required>
                                <option value="">اختر</option>
                                <option value="ذكر">ذكر</option>
                                <option value="أنثى">أنثى</option>
                            </select>
                        </FormField>
                        <FormField label="تاريخ التشخيص"><input type="date" className={styles.input} {...register('diagnosis_date')} /></FormField>
                        <FormField label="نوع الحمية الغذائية">
                            <select className={styles.input} {...register('diet_type')}>
                                <option value="">اختر</option>
                                <option value="خضار">خضار</option>
                                <option value="لحوم">لحوم</option>
                            </select>
                        </FormField>
                        <FormField label="صورة التشخيص"><input type="file" accept="image/*" {...register('medical_diagnosis_image')} /></FormField>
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
