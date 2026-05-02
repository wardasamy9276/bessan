import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { MdAdd } from "react-icons/md";
import { useEffect } from 'react';
import { QUICK } from '@/data/statisticsAdminData';
import { getStatistics, getLatestItems } from '@/actions/admin/statistics';
import Skeleton from 'react-loading-skeleton';
import StatsCard from '@/components/admin/StatsCard';
import useStatisticsAdminStore from '@/store/admin/StatisticsStore';
import 'react-loading-skeleton/dist/skeleton.css';
import styles from '@/sass/pages/Admin/dashboard.module.scss';


export default function Dashboard() {
    const now = new Date();
    const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

    const { stats, latestActivities, setStats, setLatestActivities } = useStatisticsAdminStore();

    const { data: statsData, isLoading: statsLoading } = useQuery({
        queryKey: ['admin-statistics'],
        queryFn: getStatistics,
    });

    const { data: latestItemsData, isLoading: latestLoading } = useQuery({
        queryKey: ['admin-latest-items'],
        queryFn: getLatestItems,
    });

    useEffect(() => {
        setStats(statsData);
    }, [statsData, setStats]);

    useEffect(() => {
        setLatestActivities(latestItemsData);
    }, [latestItemsData, setLatestActivities]);

    return (
        <div className={styles.container}>
            {/* Welcome Banner */}
            <div className={styles.welcomeBanner}>
                <div className={styles.welcomeText}>
                    <h1>مرحباً، لوحة التحكم 👋</h1>
                    <p>هذه نظرة عامة على نشاط مؤسسة بيسان</p>
                </div>
                <div className={styles.welcomeDate}>
                    <div className={styles.dateDay}>{now.getDate()}</div>
                    <div className={styles.dateMonth}>
                        {dayNames[now.getDay()]}، {monthNames[now.getMonth()]} {now.getFullYear()}
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                {statsLoading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className={styles.skeletonWrapper}>
                            <Skeleton height={140} borderRadius={16} baseColor="#1e222d" highlightColor="#2a2f3e" />
                        </div>
                    ))
                ) : (
                    stats.map((s) => (
                        <StatsCard key={s.label} {...s} />
                    ))
                )}
            </div>

            {/* Main grid: Activity + Quick Actions */}
            <div className={styles.mainGrid}>
                {/* Recent Activity */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h3>آخر الأنشطة</h3>

                    </div>
                    <div className={styles.panelBody}>
                        {latestLoading ? (
                            <div className={styles.loadingWrapper}>
                                <Skeleton count={5} height={50} className={styles.skeletonLine} baseColor="#1e222d" highlightColor="#2a2f3e" />
                            </div>
                        ) : (
                            <div className={styles.activityList}>
                                {latestActivities.length > 0 ? (
                                    latestActivities.map((a) => (
                                        <div key={a.id} className={styles.activityItem}>
                                            <span className={`${styles.activityDot} ${styles[a.color]}`} />
                                            <div className={styles.activityContent}>
                                                <p>{a.text}</p>

                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className={styles.emptyText}>لا توجد بيانات حالياً</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h3>إجراءات سريعة</h3>
                    </div>
                    <div className={styles.panelBody}>
                        <div className={styles.quickActions}>
                            {QUICK.map((q) => (
                                <Link
                                    key={q.label}
                                    to={q.to}
                                    className={styles.quickAction}
                                >
                                    <span
                                        className={styles.qaIcon}
                                        style={{ background: q.bg, color: q.color }}
                                    >
                                        {q.icon}
                                    </span>
                                    <span>{q.label}</span>
                                    <MdAdd style={{ marginRight: 'auto', opacity: 0.4 }} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};



