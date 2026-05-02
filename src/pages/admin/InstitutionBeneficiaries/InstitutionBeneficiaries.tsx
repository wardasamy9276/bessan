import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useFieldArray } from 'react-hook-form';
import { MdAdd, MdClose, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useInstitutionBeneficiariesStore from '@/store/admin/InstitutionBeneficiariesStore';
import type { InstitutionBeneficiary, InstitutionBeneficiaryFormData } from '@/types/admin/institution-beneficiaries';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function InstitutionBeneficiariesPage() {
    const store = useInstitutionBeneficiariesStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        full_name: '',
        national_id: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-institution-beneficiaries', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: InstitutionBeneficiaryFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-institution-beneficiaries'] }) });

    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: InstitutionBeneficiaryFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-institution-beneficiaries'] }) });

    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-institution-beneficiaries'] }) });

    const { register, control, handleSubmit, reset, formState: { isSubmitting } } = useForm<InstitutionBeneficiaryFormData>();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "benefits",
    });
    const onSubmit = async (data: InstitutionBeneficiaryFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'الاسم الكامل', accessor: (i: InstitutionBeneficiary) => i.full_name },
        { header: 'رقم الهاتف', accessor: (i: InstitutionBeneficiary) => i.phone || '—' },
        { header: 'الجنس', accessor: (i: InstitutionBeneficiary) => i.gender || '—' },
        { header: 'الفئة العمرية', accessor: (i: InstitutionBeneficiary) => i.age_group || '—' },
        { header: 'الحالة الاجتماعية', accessor: (i: InstitutionBeneficiary) => i.marital_status || '—' },
        { header: 'تاريخ الاستفادة', accessor: (i: InstitutionBeneficiary) => i.benefit_date || '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesName = !filters.full_name || item.full_name.toLowerCase().includes(filters.full_name.toLowerCase());
        const matchesId = !filters.national_id || item.national_id?.toLowerCase().includes(filters.national_id.toLowerCase());

        return matchesName && matchesId;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>المستفيدون من المؤسسة</h2><p>إدارة سجلات المستفيدين من خدمات المؤسسة</p></div>
                <div className={styles.headerActions}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            family_members_count: 0,
                            benefit_date: new Date().toISOString().split('T')[0],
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
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            full_name: '',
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
                        phone: i.phone || '',
                        gender: i.gender || '',
                        date_of_birth: i.date_of_birth?.split('T')[0] || '',
                        age_group: i.age_group || '',
                        marital_status: i.marital_status || '',
                        family_members_count: i.family_members_count || 0,
                        has_disabilities: i.has_disabilities || '',
                        contact_method: i.contact_method || '',
                        benefit_date: i.benefit_date?.split('T')[0] || '',
                        shelter_type: i.shelter_type || '',
                        benefits: i.benefits || [],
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
                        <p><strong>رقم الهوية:</strong> <span>{store.editingItem.national_id || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>الجنس:</strong> <span>{store.editingItem.gender || '—'}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.date_of_birth ? new Date(store.editingItem.date_of_birth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>الفئة العمرية:</strong> <span>{store.editingItem.age_group || '—'}</span></p>
                        <p><strong>الحالة الاجتماعية:</strong> <span>{store.editingItem.marital_status || '—'}</span></p>
                        <p><strong>عدد أفراد الأسرة:</strong> <span>{store.editingItem.family_members_count ?? '—'}</span></p>
                        <p><strong>يوجد إعاقة:</strong> <span>{store.editingItem.has_disabilities || '—'}</span></p>
                        <p><strong>طريقة التواصل:</strong> <span>{store.editingItem.contact_method || '—'}</span></p>
                        <p><strong>تاريخ الاستفادة:</strong> <span>{store.editingItem.benefit_date ? new Date(store.editingItem.benefit_date).toLocaleDateString() : '—'}</span></p>
                        <p><strong>نوع المأوى:</strong> <span>{store.editingItem.shelter_type || '—'}</span></p>
                        <div className={styles.formSection}>
                            <div className={styles.sectionHeader}>
                                <RiFileExcel2Line className={styles.sectionIcon} />
                                <h3 className={styles.sectionTitle}>الخدمات والفوائد المستلمة</h3>
                            </div>
                            {store.editingItem.benefits && store.editingItem.benefits.length > 0 ? (
                                <div className={styles.tableContainer}>
                                    <table className={styles.benefitsTable}>
                                        <thead>
                                            <tr>
                                                <th>نوع الخدمة</th>
                                                <th>اسم المانح</th>
                                                <th>التاريخ</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {store.editingItem?.benefits?.map((b, idx) => (
                                                <tr key={idx}>
                                                    <td>{b.type || '—'}</td>
                                                    <td>{b.donner || '—'}</td>
                                                    <td>{b.date || '—'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className={styles.emptyState}>
                                    لا يوجد بيانات فوائد مسجلة لهذا المستفيد
                                </div>
                            )}
                        </div>
                        <div className={styles.viewActions}>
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
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('date_of_birth')} /></FormField>
                        <FormField label="الفئة العمرية">
                            <select className={styles.input} {...register('age_group')}>
                                <option value="">اختر</option>
                                <option value="6-13">6-13</option>
                                <option value="14-18">14-18</option>
                                <option value="19-59">19-59</option>
                                <option value="60+">60+</option>
                            </select>
                        </FormField>
                        <FormField label="الحالة الاجتماعية *">
                            <select className={styles.input} {...register('marital_status')} required>
                                <option value="">اختر</option>
                                <option value="متزوج">متزوج</option>
                                <option value="أرمل">أرمل</option>
                                <option value="مطلق">مطلق</option>
                            </select>
                        </FormField>
                        <FormField label="عدد أفراد الأسرة"><input type="number" className={styles.input} {...register('family_members_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="يوجد إعاقة">
                            <select className={styles.input} {...register('has_disabilities')}>
                                <option value="">اختر</option>
                                <option value="نعم">نعم</option>
                                <option value="لا">لا</option>
                            </select>
                        </FormField>
                        <FormField label="طريقة التواصل *"><input className={styles.input} {...register('contact_method')} required /></FormField>
                        <FormField label="تاريخ الاستفادة"><input type="date" className={styles.input} {...register('benefit_date')} /></FormField>
                        <FormField label="نوع المأوى"><input className={styles.input} {...register('shelter_type')} /></FormField>

                        <div className={`${styles.formSection} ${styles.largeMargin}`}>
                            <div className={`${styles.sectionHeader} ${styles.between}`}>
                                <div className={styles.headerActions} style={{ alignItems: 'center', gap: '0.75rem' }}>
                                    <RiFileExcel2Line className={styles.sectionIcon} />
                                    <h3 className={`${styles.sectionTitle} ${styles.bold}`}>سجل الاستفادة (الفوائد)</h3>
                                </div>
                                <button type="button" onClick={() => append({ type: '', donner: '', date: '' })} className={styles.btnAddService}>
                                    <MdAdd style={{ fontSize: '1.5rem' }} /> إضافة خدمة جديدة
                                </button>
                            </div>

                            <div className={styles.benefitsList}>
                                {fields.map((field, index) => (
                                    <div key={field.id} className={styles.benefitItem}>
                                        <FormField label="نوع الخدمة">
                                            <input className={styles.input} {...register(`benefits.${index}.type`)} placeholder="مثلاً: طرود غذائية" />
                                        </FormField>
                                        <FormField label="اسم المانح">
                                            <input className={styles.input} {...register(`benefits.${index}.donner`)} placeholder="اسم الجهة المانحة" />
                                        </FormField>
                                        <FormField label="تاريخ الاستلام">
                                            <input type="date" className={styles.input} {...register(`benefits.${index}.date`)} />
                                        </FormField>
                                        <button type="button" onClick={() => remove(index)} className={styles.btnRemoveService} title="حذف هذه الخدمة">

                                            <MdClose />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {fields.length === 0 && (
                                <div className={`${styles.emptyState} ${styles.large}`}>
                                    <RiFileExcel2Line className={`${styles.sectionIcon} ${styles.large}`} />
                                    <span>لم يتم إضافة أي خدمات أو فوائد لهذا المستفيد بعد. اضغط على الزر أعلاه للبدء.</span>
                                </div>
                            )}
                        </div>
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
