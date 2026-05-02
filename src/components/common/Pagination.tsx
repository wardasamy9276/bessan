import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import styles from "@/sass/components/common/pagination.module.scss";

import type { Meta } from "@/types/pagination";

interface PaginationProps {
    meta: Meta;
    onPageChange: (page: number) => void;
}

export default function Pagination({ meta, onPageChange }: PaginationProps) {
    const { t } = useTranslation("reports");
    const { current_page, last_page } = meta;

    if (last_page <= 1) return null;

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 7;

        if (last_page <= maxVisible) {
            return Array.from({ length: last_page }, (_, i) => i + 1);
        }

        pages.push(1);

        const leftSiblingIndex = Math.max(current_page - 1, 2);
        const rightSiblingIndex = Math.min(current_page + 1, last_page - 1);

        const shouldShowLeftEllipsis = leftSiblingIndex > 2;
        const shouldShowRightEllipsis = rightSiblingIndex < last_page - 1;

        if (!shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
            for (let i = 2; i < last_page; i++) {
                pages.push(i);
            }
        }
        else if (!shouldShowLeftEllipsis && shouldShowRightEllipsis) {
            for (let i = 2; i <= Math.min(5, last_page - 1); i++) {
                pages.push(i);
            }
            pages.push("...");
        }
        else if (shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
            pages.push("...");
            for (let i = Math.max(last_page - 4, 2); i < last_page; i++) {
                pages.push(i);
            }
        }
        else {
            pages.push("...");
            for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
                pages.push(i);
            }
            pages.push("...");
        }

        pages.push(last_page);

        return pages;
    };

    const pages = getPageNumbers();

    return (
        <div className={styles.pagination}>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${styles.pageBtn} ${styles.navBtn} ${current_page === 1 ? styles.disabled : ''}`}
                onClick={() => current_page > 1 && onPageChange(current_page - 1)}
                disabled={current_page === 1}
            >
                {t("pagination.previous")}
            </motion.button>

            <AnimatePresence mode='wait'>
                {pages.map((page, index) => (
                    page === "..." ? (
                        <span key={`ellipsis-${index}`} className={styles.ellipsis}>...</span>
                    ) : (
                        <motion.button
                            key={page}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`${styles.pageBtn} ${current_page === page ? styles.active : ''}`}
                            onClick={() => onPageChange(page as number)}
                        >
                            {page}
                        </motion.button>
                    )
                ))}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${styles.pageBtn} ${styles.navBtn} ${current_page === last_page ? styles.disabled : ''}`}
                onClick={() => current_page < last_page && onPageChange(current_page + 1)}
                disabled={current_page === last_page}
            >
                {t("pagination.next")}
            </motion.button>
        </div>
    );
}
