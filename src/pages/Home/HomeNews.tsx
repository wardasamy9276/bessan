import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import SectionName from "@/components/common/SectionName";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import NewsCard from "@/components/common/NewsCard";
import { useQuery } from "@tanstack/react-query";
import useNewsClientStore from "@/store/client/NewsStore";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import styles from "@/sass/pages/Home/news.module.scss";

export default function HomeNews() {
    const { t } = useTranslation("home");
    const { lang } = useLanguageStore();
    const { news, meta, handleGetNews } = useNewsClientStore();

    const { isLoading } = useQuery({
        queryKey: ["news", lang, meta.current_page],
        queryFn: () => handleGetNews(meta.current_page),
    });

    const computedPrograms = useMemo(() => {
        return news.slice(0, 4);
    }, [news]);



    return (
        <section className={styles.news} dir={lang === "ar" ? "rtl" : "ltr"}>
            <div className={styles.container}>
                <SectionName
                    title={t("news.title")}
                    description={t("news.description")}
                />
                {
                    isLoading ? <SpinnerLoaderOne /> :

                        <div className={styles.grid}>
                            {computedPrograms.map((item, index) => (
                                <NewsCard
                                    key={item.id}
                                    id={item.id}
                                    title={item.title}
                                    date={item.published_at}
                                    image={item.main_image}
                                    readMoreText={t("news.readMore")}
                                    index={index}
                                />
                            ))}
                        </div>
                }
                <div className={styles.center}>
                    <Link to="/news" className={styles.btn}>
                        {t("news.viewAll")}
                    </Link>
                </div>
            </div>
        </section>
    );
}
