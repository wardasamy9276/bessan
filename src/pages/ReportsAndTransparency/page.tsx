import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import Banner from "@/components/common/Banner";
import SectionName from "@/components/common/SectionName";
import { motion, AnimatePresence } from "framer-motion";
import { FiFileText, FiEye, FiBarChart2, FiDollarSign, FiCalendar } from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import useReportsClientStore from "@/store/client/ReportsStore";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import { Link } from "react-router";
import Pagination from "@/components/common/Pagination";
import { formatDate } from "@/utils/dateUtils";
import DOMPurify from "dompurify";
import styles from "@/sass/pages/ReportsAndTransparency/reports.module.scss";

export default function ReportsAndTransparencyPage() {
    const { t } = useTranslation("reports");
    const { lang } = useLanguageStore();

    const reportTypes = [
        { id: "annual", title: t("types.annual.title"), icon: <FiFileText />, desc: t("types.annual.desc") },
        { id: "financial", title: t("types.financial.title"), icon: <FiDollarSign />, desc: t("types.financial.desc") },
        { id: "performance", title: t("types.performance.title"), icon: <FiBarChart2 />, desc: t("types.performance.desc") },
    ];

    const { reports, meta, handleGetReports, setPage } = useReportsClientStore();

    const { isLoading } = useQuery({
        queryKey: ["reports", lang, meta.current_page],
        queryFn: () => handleGetReports(meta.current_page || 1),
    });

    return (
        <div className={styles.reportsPage} dir={lang === "ar" ? "rtl" : "ltr"}>
            <section className={styles.banner}>
                <Banner banner="reports" />
            </section>

            <section className={styles.types}>
                <div className={styles.container}>
                    <div className={styles.typeGrid}>
                        {reportTypes.map((type, index) => (
                            <motion.div
                                key={type.id}
                                className={styles.typeCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className={styles.icon}>{type.icon}</div>
                                <h3>{type.title}</h3>
                                <p>{type.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.downloadList}>
                <div className={styles.container}>
                    <SectionName title={t("download.title")} description={t("download.description")} />

                    {isLoading ? (
                        <div className={styles.loadingWrapper}>
                            <SpinnerLoaderOne />
                        </div>
                    ) : (
                        <>
                            <motion.div layout className={styles.reportGrid}>
                                <AnimatePresence mode="popLayout">
                                    {reports?.map((report) => (
                                        <motion.div
                                            key={report.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.3 }}
                                            className={styles.reportCard}
                                        >
                                            <div className={styles.cardHeader}>
                                                <div className={styles.fileIcon}>
                                                    <FiFileText size={30} />
                                                </div>
                                                <span className={styles.fileType}>PDF</span>
                                            </div>
                                            <div className={styles.cardBody}>
                                                <h4>{report.name}</h4>
                                                <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(report.details) }} className={styles.details} />
                                                <div className={styles.meta}>
                                                    <span>
                                                        <FiCalendar size={18} /> {formatDate(report.created_at, lang)}
                                                    </span>
                                                    <span>{report.size}</span>
                                                </div>
                                            </div>
                                            <Link
                                                to={`${report.file}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={styles.downloadBtn}
                                            >
                                                <FiEye size={20} /> {t("download.btn")}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>

                            <Pagination
                                meta={meta}
                                onPageChange={setPage}
                            />
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
