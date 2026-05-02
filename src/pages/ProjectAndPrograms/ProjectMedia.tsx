import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import SectionName from "@/components/common/SectionName";
import { motion } from "framer-motion";
import useDocumentariesClientStore from "@/store/client/Documentaries";
import { useQuery } from "@tanstack/react-query";
import Pagination from "@/components/common/Pagination";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import styles from "@/sass/pages/ProjectAndPrograms/media.module.scss";

export default function ProjectMedia() {
    const { t } = useTranslation("projects");
    const { lang } = useLanguageStore();
    const { documentaries, meta, handleGetDocumentaries, setPage } = useDocumentariesClientStore();

    const { isLoading } = useQuery({
        queryKey: ["documentaries", lang],
        queryFn: () => handleGetDocumentaries(1),
    })

    if (isLoading) {
        return <SpinnerLoaderOne />
    }

    if (!documentaries) {
        return null
    }

    return (
        <>
            <section className={styles.media} dir={lang === "ar" ? "rtl" : "ltr"}>
                <div className={styles.container}>
                    <SectionName title={t("media.title")} description={t("media.description")} />
                    <div className={styles.grid}>
                        {documentaries.map((item, index) => (
                            <motion.div
                                key={item.id}
                                className={styles.item}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <img src={item.image} alt={"img"} />
                            </motion.div>
                        ))}
                    </div>
                </div>
                <Pagination meta={meta} onPageChange={setPage} />
            </section>
        </>
    );
}
