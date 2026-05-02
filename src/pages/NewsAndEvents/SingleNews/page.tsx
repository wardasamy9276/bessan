import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import useNewsClientStore from "@/store/client/NewsStore";
import Banner from "@/components/common/Banner";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import { FiCalendar, FiImage, FiVideo } from "react-icons/fi";
import DOMPurify from "dompurify";
import styles from "@/sass/pages/NewsAndEvents/SingleNews/singleNews.module.scss";

export default function SingleNewsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t } = useTranslation("news");
    const { lang } = useLanguageStore();
    const { newsDetail, handleGetSingleNews } = useNewsClientStore();
    const isRtl = lang === "ar";

    const { isLoading, error } = useQuery({
        queryKey: ["news", id, lang],
        queryFn: () => handleGetSingleNews(id!),
        enabled: !!id,
    });


    if (isLoading) {
        return (
            <SpinnerLoaderOne />
        );
    }

    if (error || !newsDetail) {
        return (
            <div className={styles.singleNewsPage} dir={isRtl ? "rtl" : "ltr"}>
                <div className={styles.container}>
                    <div className={styles.errorState}>
                        <h2>{t("notFound")}</h2>
                        <button onClick={() => navigate("/news")} className={styles.errorBtn}>
                            {t("backToNews")}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.singleNewsPage} dir={isRtl ? "rtl" : "ltr"}>
            <section className={styles.banner}>
                <Banner banner="news" />
            </section>

            <div className={styles.container}>

                <motion.article
                    className={styles.article}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <header className={styles.header}>
                        <div className={styles.date}>
                            <FiCalendar />
                            <span>{newsDetail.published_at}</span>
                        </div>
                        <h1>{newsDetail.title}</h1>
                    </header>

                    <img
                        src={newsDetail.main_image}
                        alt={newsDetail.title}
                        className={styles.mainImage}
                    />

                    <div
                        className={styles.content}
                        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(newsDetail.content) }}
                    />


                    {(newsDetail.gallery && newsDetail.gallery.length > 0) || newsDetail.video ? (
                        <div className={styles.mediaSection}>
                            {newsDetail.gallery && newsDetail.gallery.length > 0 && (
                                <>
                                    <h2><FiImage /> {t("gallery")}</h2>
                                    <div className={styles.gallery}>
                                        {newsDetail.gallery.map((img, index) => (
                                            <motion.div
                                                key={index}
                                                className={styles.galleryImage}
                                                whileHover={{ scale: 1.02 }}
                                            >
                                                <img src={img} alt={`${newsDetail.title} gallery ${index + 1}`} />
                                            </motion.div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {newsDetail.video && (
                                <>
                                    <h2><FiVideo /> {t("video")}</h2>
                                    <div className={styles.videoWrapper}>
                                        <video controls src={newsDetail.video}>
                                            Your browser does not support the video.
                                        </video>
                                    </div>
                                </>
                            )}
                        </div>
                    ) : null}
                </motion.article>
            </div>
        </div>
    );
}
