import React from 'react';
import { MdDeleteOutline } from 'react-icons/md';
import AdminModal from './AdminModal';
import styles from '@/sass/components/admin/deleteModal.module.scss';

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
    isLoading?: boolean;
    itemName?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title = 'تأكيد الحذف',
    description = 'هل أنت متأكد أنك تريد حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.',
    confirmText = 'حذف',
    cancelText = 'إلغاء',
    isLoading = false,
    itemName
}) => {
    return (
        <AdminModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            size="sm"
        >
            <div className={styles.container}>
                <div className={styles.iconWrapper}>
                    <div className={styles.iconCircle}>
                        <MdDeleteOutline className={styles.icon} />
                    </div>
                </div>

                <div className={styles.content}>
                    <p className={styles.message}>
                        {itemName ? (
                            <>
                                هل أنت متأكد أنك تريد حذف "{<strong>{itemName}</strong>}"؟
                                <br />
                                لا يمكن التراجع عن هذا الإجراء.
                            </>
                        ) : description}
                    </p>
                </div>

                <div className={styles.actions}>
                    <button
                        className={styles.btnCancel}
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        {cancelText}
                    </button>
                    <button
                        className={styles.btnConfirm}
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? 'جارٍ الحذف...' : confirmText}
                    </button>
                </div>
            </div>
        </AdminModal>
    );
};

export default DeleteModal;
