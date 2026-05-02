import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MdEmail, MdDeleteOutline, MdOutlinePersonOutline, MdCalendarToday } from 'react-icons/md';
import useContactAdminStore from '@/store/admin/ContactStore';
import type { AdminContact } from '@/types/admin/contacts';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import { formatDate } from '@/utils/dateUtils';
import { Link } from 'react-router';
import styles from '@/sass/admin/pages/contacts.module.scss';
import SkeletonCards from './SkeletonCards';

export default function Contacts() {
    const {
        contacts,
        selected,
        isDeleteModalOpen,
        itemToDelete,
        setSelected,
        openDeleteModal,
        closeDeleteModal,
        handleGetContacts,
        handleDeleteContact,
    } = useContactAdminStore();

    const queryClient = useQueryClient();

    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading, isError } = useQuery({
        queryKey: ['admin-contacts'],
        queryFn: handleGetContacts,
    });

    // ── Mutations ──────────────────────────────────────────────
    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteContact(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-contacts'] });
        },
    });

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    if (isLoading) {
        return (
            <SkeletonCards />
        );
    }

    if (isError) {
        return <div className={styles.container}><div className="error">حدث خطأ في تحميل الرسائل</div></div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>
                        رسائل التواصل
                        {contacts.length > 0 && (
                            <span className={styles.badge}>
                                {contacts.length} إجمالي
                            </span>
                        )}
                    </h2>
                    <p>رسائل الزوار والمهتمين من خلال نموذج التواصل</p>
                </div>
            </div>

            <div className={styles.cardsGrid}>
                {contacts.length === 0 ? (
                    <div className={styles.emptyState}>لا توجد رسائل حالياً</div>
                ) : (
                    contacts.map((contact: AdminContact) => (
                        <div key={contact.id} className={styles.contactCard}>
                            <div className={styles.cardHeader}>
                                <div className={styles.cardInfo}>
                                    <h4>{contact.subject}</h4>
                                    <span className={styles.cardDate}><MdCalendarToday size={18} /> {formatDate(contact.created_at)}</span>
                                </div>
                                <button
                                    className={styles.deleteBtn}
                                    onClick={(e) => { e.stopPropagation(); openDeleteModal(contact); }}
                                    title="حذف الرسالة"
                                >
                                    <MdDeleteOutline size={20} />
                                </button>
                            </div>

                            <div className={styles.cardBody} onClick={() => setSelected(contact)}>
                                <div className={styles.senderInfo}>
                                    <MdOutlinePersonOutline size={20} />
                                    <span>{contact.name}</span>
                                </div>
                                <p className={styles.messagePreview}>{contact.message}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Message Detail Modal */}
            <AdminModal
                isOpen={!!selected}
                onClose={() => setSelected(null)}
                title="تفاصيل الرسالة"
                size="md"
            >
                {selected && (
                    <div>
                        <div className={styles.modalMetaGrid}>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>الاسم</span>
                                <span className={styles.metaValue}>{selected.name}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>البريد الإلكتروني</span>
                                <span className={styles.metaValue}>{selected.email}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>التاريخ</span>
                                <span className={styles.metaValue}>{formatDate(selected.created_at)}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>الموضوع</span>
                                <span className={styles.metaValue}>{selected.subject}</span>
                            </div>
                        </div>

                        <div className={styles.messageBodyBox}>
                            {selected.message}
                        </div>

                        <div className={styles.modalActions}>
                            <button
                                onClick={() => setSelected(null)}
                                className={styles.btnCancel}
                            >
                                إغلاق
                            </button>
                            <Link
                                to={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                                className={styles.btnSubmit}
                            >
                                <MdEmail /> رد بالبريد
                            </Link>
                        </div>
                    </div>
                )}
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={itemToDelete?.subject}
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
}
