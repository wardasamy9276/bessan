import SectionName from "@/components/common/SectionName";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/languageStore";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import Projects from "@/components/common/Projects";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import useProgramsClientStore from "@/store/client/ProgramsStore";
import DOMPurify from "dompurify";
import styles from "@/sass/pages/Home/projectsAndPrograms.module.scss";

export default function ProjectsAndPrograms() {
    const { t } = useTranslation("projectsAndProgramsSection");
    const { lang } = useLanguageStore();
    const isAr = lang === "ar";
    const navigate = useNavigate();
    const { programs, meta, handleGetPrograms } = useProgramsClientStore();

    const { isLoading } = useQuery({
        queryKey: ["programs", lang, meta.current_page],
        queryFn: () => handleGetPrograms(meta.current_page || 1),
    });

    const computedPrograms = useMemo(() => {
        return programs.slice(0, 4);
    }, [programs]);

    return (
        <section className={styles.projectAndPrograms} dir={lang === "ar" ? "rtl" : "ltr"}>
            <SectionName title={t("title")} description={t("description")} />

            <motion.div
                className={styles.cards}
            >
                <Projects dir={isAr ? "rtl" : "ltr"}>

                    {isLoading ? (
                        <SpinnerLoaderOne />
                    ) : (
                        <Projects.List>
                            {computedPrograms.map((program) => (
                                <Projects.Card key={program.id}>
                                    <Projects.Image src={program.image} alt={program.name} />
                                    <Projects.Title>{program.name}</Projects.Title>
                                    <Projects.Description>
                                        {DOMPurify.sanitize(program.description, { ALLOWED_TAGS: [] }).substring(0, 100)}...
                                    </Projects.Description>
                                    <Projects.Details
                                        label={t("details")}
                                        onClick={() => navigate(`/projects/${program.id}`)}
                                    />
                                </Projects.Card>
                            ))}
                        </Projects.List>
                    )}
                </Projects>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
            >
                <Link to="/projects" className={styles.btn}>
                    {t("btn")}
                </Link>
            </motion.div>
        </section >
    );
}