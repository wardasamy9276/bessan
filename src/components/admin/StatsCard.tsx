import styles from '@/sass/components/admin/statsCard.module.scss';
import type { StatsCardProps } from '@/types/admin/statistics';



const StatsCard = ({ label, value, icon, color, bgColor }: StatsCardProps) => {

    return (
        <div
            className={styles.card}
            style={{ '--card-color': color, '--card-bg': bgColor } as React.CSSProperties}
        >
            <div className={styles.top}>
                <div className={styles.iconWrapper}>{icon}</div>
            </div>
            <div className={styles.bottom}>
                <div className={styles.value}>{value}</div>
                <div className={styles.label}>{label}</div>
            </div>
        </div>
    );
};

export default StatsCard;
