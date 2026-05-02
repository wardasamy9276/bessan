import styles from "@/sass/pages/About/about.module.scss";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/store/languageStore";
import SectionName from "@/components/common/SectionName";
import { FiHeart, FiEye, FiTarget } from "react-icons/fi";
import { GiThreeLeaves } from "react-icons/gi";
import { GrEmptyCircle } from "react-icons/gr";
import type { IconType } from "react-icons";
import { useQuery } from "@tanstack/react-query";
import { getAboutUs } from "@/actions/client/about";
import DOMPurify from "dompurify";


interface ValueItemProps {
    icon: IconType;
    title: string;
    highlight: string;
    reverse?: boolean;
}

const ValueItem = ({ icon: Icon, title, highlight, reverse = false }: ValueItemProps) => {
    return (
        <motion.div
            className={`${styles.valueItem} ${reverse ? styles.reverse : ""}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className={styles.iconContainer}>
                <Icon className={styles.mainIcon} size={120} />
            </div>
            <div className={styles.info}>
                <h3>{title}</h3>
                <strong>{highlight}</strong>
            </div>
        </motion.div>
    );
};

const ValueCard = ({ icon: Icon, title, description, index }: { icon: IconType; title: string; description: string; index: number }) => {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
        >
            <div className={styles.iconWrapper}>
                <Icon size={30} />
            </div>
            <h4>{title}</h4>
            <p>{description}</p>
        </motion.div>
    );
};


import Team from "./Team";

export default function AboutPage() {
    const { lang } = useLanguageStore();
    const { t } = useTranslation("about");

    const { data: aboutData } = useQuery({
        queryKey: ["about-us-client", lang],
        queryFn: () => getAboutUs(lang).then((res) => res.data),
    });


    const valuesData = [
        {
            icon: FiHeart,
            title: t("values.humanity.title"),
            description: t("values.humanity.description"),
        },
        {
            icon: GiThreeLeaves,
            title: t("values.sustainability.title"),
            description: t("values.sustainability.description"),
        },
        {
            icon: GrEmptyCircle,
            title: t("values.transparency.title"),
            description: t("values.transparency.description"),
        },
    ];

    return (
        <div className={styles.about} dir={lang === "ar" ? "rtl" : "ltr"}>
            <section
                className={styles.banner}
                style={{
                    backgroundImage: aboutData?.image ? `url(${aboutData.image})` : undefined,
                }}
            >
                <h2>{t("banner.title")}</h2>
                <div
                    className={styles.bannerDescription}
                    dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(lang === "ar" ? aboutData?.description_ar : aboutData?.description_en)
                    }}
                />
            </section>

            {/* vision and message */}
            <section className={styles.vision_and_message}>
                <div className={styles.container}>
                    <ValueItem
                        icon={FiEye}
                        title={t("vision.title")}
                        highlight={t("vision.highlight")}

                    />

                    <ValueItem
                        icon={FiTarget}
                        title={t("message.title")}
                        highlight={t("message.highlight")}

                        reverse
                    />
                </div>
            </section>

            {/* values */}
            <section className={styles.values}>
                <div className={styles.container}>
                    <SectionName title={t("values.title")} />
                    <div className={styles.cards}>
                        {valuesData.map((item, index) => (
                            <ValueCard
                                key={index}
                                index={index}
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <Team />
        </div>
    );
}
