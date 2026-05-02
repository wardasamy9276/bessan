import styles from "@/sass/pages/Home/statistics.module.scss";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import Counter from "@/components/common/Counter";
import useOurImpactStore from "@/store/client/OurImpactStore";
import { useQuery } from "@tanstack/react-query";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";

export default function Statistics() {
    const { t } = useTranslation("statisticsSection");
    const { lang } = useLanguageStore();
    const { handleGetOurImpact } = useOurImpactStore();

    const { data: impactData, isLoading } = useQuery({
        queryKey: ["our-impact", lang],
        queryFn: () => handleGetOurImpact(),
    });

    const stats = impactData?.data;

    return (
        <section className={styles.statistics} dir={lang === "ar" ? "rtl" : "ltr"}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <h2>{t("title")}</h2>
                    <p>{t("description")}</p>
                </div>
                {isLoading ? (
                    <div className={styles.loader}>
                        <SpinnerLoaderOne />
                    </div>
                ) : (
                    <div className={styles.statsContainer}>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.beneficiaries_count || 0} />+</strong>
                            <span>{t("beneficiaries")}</span>
                        </div>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.projects_count || 0} />+</strong>
                            <span>{t("projects")}</span>
                        </div>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.partners_count || 0} />+</strong>
                            <span>{t("partners")}</span>
                        </div>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.years_of_experience || 0} />+</strong>
                            <span>{t("years")}</span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}