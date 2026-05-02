import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/store/languageStore";
import styles from "@/sass/components/common/legal-page.module.scss";
import faqStyles from "@/sass/pages/FrequentlyAskedQuestions/questions.module.scss";
import { FiHelpCircle, FiCheckCircle } from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import { getFaqs } from "@/actions/client/faqs";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface FAQItem {
    id: number;
    question: string;
    answer: string;
    list?: string[];
    subAnswer?: string;
}

export default function FrequentlyAskedQuestions() {
    const { lang } = useLanguageStore();
    const { t } = useTranslation("faq");

    const { data: faqsData, isLoading } = useQuery({
        queryKey: ["client-faqs", lang],
        queryFn: () => getFaqs(lang),
    });

    const faqs = (faqsData?.data || []) as FAQItem[];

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

    return (
        <div className={`${styles.pageWrapper} ${faqStyles.pageWrapper}`} dir={lang === "ar" ? "rtl" : "ltr"}>
            {/* Hero Banner */}
            <motion.section
                className={`${styles.banner} ${faqStyles.faqBanner}`}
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
            </motion.section>

            <div className={styles.contentWrapper}>
                {isLoading ? (
                    <div className={faqStyles.skeletonWrapper}>
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} height={200} borderRadius={16} baseColor="#f3f4f6" highlightColor="#e5e7eb" />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {faqs.map((faq: FAQItem) => (
                            <motion.section
                                key={faq.id}
                                className={styles.section}
                                variants={itemVariants}
                                dir={lang === "ar" ? "rtl" : "ltr"}
                            >
                                <div className={faqStyles.faqHeader}>
                                    <div className={faqStyles.iconWrapper}>
                                        <FiHelpCircle size={24} />
                                    </div>
                                    <h3 className={faqStyles.questionTitle}>
                                        {faq.question}
                                    </h3>
                                </div>

                                <div className={`${styles.sectionBody} ${faqStyles.sectionBodyPadding}`}>
                                    {faq.answer && <p className={faqStyles.answerText}>{faq.answer}</p>}

                                    {faq.list && faq.list.length > 0 && (
                                        <ul className={styles.checkList}>
                                            {faq.list.map((listItem: string, i: number) => (
                                                <li key={i} className={faqStyles.listItem}>
                                                    <FiCheckCircle size={18} style={{ flexShrink: 0 }} />
                                                    <span>{listItem}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {faq.subAnswer && <p className={faqStyles.answerText}>{faq.subAnswer}</p>}
                                </div>
                            </motion.section>
                        ))}
                    </motion.div>
                )}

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