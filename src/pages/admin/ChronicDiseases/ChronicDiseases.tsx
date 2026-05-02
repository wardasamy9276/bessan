import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useChronicDiseasesStore from '@/store/admin/ChronicDiseasesStore';
import type { ChronicDisease, ChronicDiseaseFormData } from '@/types/admin/chronic-diseases';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function ChronicDiseasesPage() {
    const store = useChronicDiseasesStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        national_id: '',
        disease_type: '',
        gender: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-chronic-diseases', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: ChronicDiseaseFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-chronic-diseases'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: ChronicDiseaseFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-chronic-diseases'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-chronic-diseases'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ChronicDiseaseFormData>();
    const onSubmit = async (data: ChronicDiseaseFormData) => {
        const payload = { ...data };
        if (payload.additional_needs && typeof payload.additional_needs === 'string') payload.additional_needs = JSON.stringify(payload.additional_needs.split(',').map(s => s.trim()));

        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data: payload })
            : await createMutation.mutateAsync(payload);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: ChronicDisease) => i.full_name },
        { header: 'رقم الهوية', accessor: (i: ChronicDisease) => i.national_id || '—' },
        { header: 'عدد الأفراد', accessor: (i: ChronicDisease) => i.numberOfIndividuals || '—' },
        { header: 'نوع المرض', accessor: (i: ChronicDisease) => i.disease_type || '—' },
        { header: 'مستوى المرض', accessor: (i: ChronicDisease) => i.disease_level || '—' },
        { header: 'الأدوية', accessor: (i: ChronicDisease) => i.medications || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());
        const matchesType = !filters.disease_type || item.disease_type?.toLowerCase().includes(filters.disease_type.toLowerCase());
        const matchesGender = !filters.gender || item.gender === filters.gender;

        return matchesName && matchesId && matchesType && matchesGender;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>الأمراض المزمنة</h2><p>إدارة سجلات مرضى الأمراض المزمنة</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            age: 0,
                            numberOfIndividuals: '0',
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
                    <label>نوع المرض</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="نوع المرض..."
                        value={filters.disease_type}
                        onChange={(e) => setFilters({ ...filters, disease_type: e.target.value })}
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
                            disease_type: '',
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
                        numberOfIndividuals: i.numberOfIndividuals || '',
                        wifeName: i.wifeName || '',
                        wifeNationalId: i.wifeNationalId || '',
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        age: i.age || 0,
                        gender: i.gender || '',
                        phone: i.phone || '',
                        disease_type: i.disease_type || '',
                        disease_level: i.disease_level || '',
                        medications: i.medications || '',
                        additional_needs: Array.isArray(i.additional_needs) ? i.additional_needs.join(', ') : i.additional_needs || '',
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
                        <p><strong>عدد الأفراد:</strong> <span>{store.editingItem.numberOfIndividuals || '—'}</span></p>
                        <p><strong>اسم الزوجة:</strong> <span>{store.editingItem.wifeName || '—'}</span></p>
                        <p><strong>رقم هوية الزوجة:</strong> <span>{store.editingItem.wifeNationalId || '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>العمر:</strong> <span>{store.editingItem.age ?? '—'}</span></p>
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>نوع المرض:</strong> <span>{store.editingItem.disease_type || '—'}</span></p>
                        <p><strong>مستوى المرض:</strong> <span>{store.editingItem.disease_level || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>الاحتياجات الإضافية:</strong> <span>{Array.isArray(store.editingItem.additional_needs) ? store.editingItem.additional_needs.join('، ') : store.editingItem.additional_needs || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>الأدوية:</strong> <span>{store.editingItem.medications || '—'}</span></p>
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
                        <FormField label="عدد الأفراد *"><input className={styles.input} {...register('numberOfIndividuals')} required /></FormField>
                        <FormField label="اسم الزوجة"><input className={styles.input} {...register('wifeName')} /></FormField>
                        <FormField label="رقم هوية الزوجة"><input className={styles.input} {...register('wifeNationalId')} /></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="العمر *"><input type="number" className={styles.input} {...register('age', { valueAsNumber: true })} required /></FormField>
                        <FormField label="الجنس *">
                            <select className={styles.input} {...register('gender')} required>
                                <option value="">اختر</option>
                                <option value="ذكر">ذكر</option>
                                <option value="أنثى">أنثى</option>
                            </select>
                        </FormField>
                        <FormField label="نوع المرض"><input className={styles.input} {...register('disease_type')} placeholder="سكري / ضغط / سرطان / كلى..." /></FormField>
                        <FormField label="مستوى المرض">
                            <select className={styles.input} {...register('disease_level')}>
                                <option value="">اختر</option>
                                <option value="بسيط">بسيط</option>
                                <option value="متوسط">متوسط</option>
                                <option value="شديد">شديد</option>
                            </select>
                        </FormField>
                        <FormField label="الأدوية"><textarea className={styles.input} {...register('medications')} rows={3} /></FormField>
                        <FormField label="الاحتياجات الإضافية (تحاليل ، جلسات..)"><input className={styles.input} {...register('additional_needs')} placeholder="مثال: تحاليل دم، جلسات تنظيم..." /></FormField>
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
