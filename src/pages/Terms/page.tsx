import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/store/languageStore";
import styles from "@/sass/components/common/legal-page.module.scss";
import termsStyles from "@/sass/pages/Terms/terms.module.scss";
import { FiCheckCircle, FiShield, FiFileText, FiAlertTriangle, FiHeart, FiUserCheck, FiGlobe, FiEdit } from "react-icons/fi";

interface Section {
    id: string;
    title: string;
    content?: string;
    list?: string[];
}

export default function TermsAndCondition() {
    const { lang } = useLanguageStore();
    const { t } = useTranslation("terms");

    const sections = t("sections", { returnObjects: true }) as Section[];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const renderIcon = (id: string) => {
        switch (id) {
            case "definitions": return <FiFileText />;
            case "eligibility": return <FiUserCheck />;
            case "intellectual_property": return <FiShield />;
            case "obligations": return <FiCheckCircle />;
            case "disclaimer": return <FiAlertTriangle />;
            case "donations": return <FiHeart />;
            case "termination": return <FiShield />;
            case "law": return <FiGlobe />;
            case "amendments": return <FiEdit />;
            default: return null;
        }
    };

    return (
        <div className={styles.pageWrapper} dir={lang === "ar" ? "rtl" : "ltr"}>
            {/* Hero Banner */}
            <motion.section
                className={`${styles.banner} ${termsStyles.termsBanner}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <motion.h1
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    {t("title")}
                </motion.h1>
                <motion.div
                    className={styles.lastUpdated}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                >
                    {t("lastUpdated")}
                </motion.div>
            </motion.section>

            <div className={styles.contentWrapper}>
                {/* Introduction */}
                <motion.section
                    className={styles.introCard}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>{t("introduction.title")}</h2>
                    <p>{t("introduction.content")}</p>
                </motion.section>

                {/* Main Sections */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {sections.map((section: Section, idx: number) => (
                        <motion.section
                            key={section.id || idx}
                            className={styles.section}
                            variants={itemVariants}
                            dir={lang === "ar" ? "rtl" : "ltr"}
                        >
                            <div className={styles.sectionHeader}>
                                <div className={styles.sectionIconWrapper}>
                                    {renderIcon(section.id)}
                                </div>
                                <h3 className={styles.sectionTitle}>{section.title}</h3>
                            </div>

                            <div className={styles.sectionBody}>
                                {section.content && <p>{section.content}</p>}

                                {section.list && (
                                    <ul className={styles.checkList}>
                                        {section.list.map((listItem: string, i: number) => (
                                            <li key={i}>
                                                <FiCheckCircle size={18} />
                                                <span>{listItem}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </motion.section>
                    ))}
                </motion.div>

                {/* Motto */}
                <motion.section
                    className={styles.mottoSection}
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <p>"{t("motto")}"</p>
                </motion.section>
            </div>
        </div>
    );
}