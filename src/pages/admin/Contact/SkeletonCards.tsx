
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import styles from '@/sass/admin/pages/contacts.module.scss';
export default function SkeletonCards() {


    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>رسائل التواصل</h2>
                    <p>رسائل الزوار والمهتمين من خلال نموذج التواصل</p>
                </div>
            </div>

            <div className={styles.cardsGrid}>
                {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className={styles.contactCard}>
                        <div className={styles.cardHeader}>
                            <div className={styles.cardInfo} style={{ width: '70%' }}>
                                <Skeleton width="80%" height={24} baseColor="#1e222d" highlightColor="#2a2f3e" style={{ marginBottom: '0.4rem' }} />
                                <Skeleton width="50%" height={16} baseColor="#1e222d" highlightColor="#2a2f3e" />
                            </div>
                            <div style={{ background: 'none', border: 'none', padding: '0.25rem', width: '28px' }}>
                                <Skeleton circle width={22} height={22} baseColor="#1e222d" highlightColor="#2a2f3e" />
                            </div>
                        </div>

                        <div className={styles.cardBody}>
                            <div className={styles.senderInfo}>
                                <Skeleton circle width={20} height={20} baseColor="#1e222d" highlightColor="#2a2f3e" />
                                <Skeleton width={120} height={16} baseColor="#1e222d" highlightColor="#2a2f3e" />
                            </div>
                            <div className={styles.messagePreview}>
                                <Skeleton count={2} height={14} baseColor="#1e222d" highlightColor="#2a2f3e" style={{ marginTop: '4px' }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
