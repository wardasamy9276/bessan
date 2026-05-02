import Banner from "@/components/common/Banner";
import SectionName from "@/components/common/SectionName";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import { useQuery } from "@tanstack/react-query";
import useNewsClientStore from "@/store/client/NewsStore";
import NewsCard from "@/components/common/NewsCard";
import Pagination from "@/components/common/Pagination";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import styles from "@/sass/pages/NewsAndEvents/news.module.scss";

export default function NewsAndEventsPage() {
    const { t } = useTranslation("news");
    const { lang } = useLanguageStore();
    const { news, meta, handleGetNews, setPage } = useNewsClientStore();
    const isRtl = lang === "ar";
    const { isLoading } = useQuery({
        queryKey: ["news", lang, meta.current_page],
        queryFn: () => handleGetNews(meta.current_page),
    });



    return (
        <div className={styles.newsPage} dir={isRtl ? "rtl" : "ltr"}>
            <section className={styles.banner}>
                <Banner banner="news" />
            </section>

            <div className={styles.mainContent}>
                <div className={styles.container}>
                    <SectionName
                        title={t("updates.title")}
                        description={t("updates.description")}
                    />

                    {isLoading ? (
                        <div className={styles.loaderWrapper}>
                            <SpinnerLoaderOne />
                        </div>
                    ) : news.length > 0 ? (
                        <>
                            <div className={styles.grid}>
                                {news.map((item, index) => (
                                    <NewsCard
                                        key={item.id}
                                        id={item.id}
                                        title={item.title}
                                        date={item.published_at}
                                        image={item.main_image}
                                        readMoreText={t("readMore")}
                                        index={index}
                                    />
                                ))}
                            </div>
                            <Pagination
                                meta={meta}
                                onPageChange={setPage}
                            />
                        </>
                    ) : (
                        <div className={styles.noNews}>
                            <p>{t("noNews")}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
