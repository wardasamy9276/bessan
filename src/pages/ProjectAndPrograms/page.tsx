import Banner from "@/components/common/Banner";
import { useLanguageStore } from "@/store/languageStore";
import heroImg from "@/assets/projects/projects-banner.webp";
import { motion } from "framer-motion";
import SectionName from "@/components/common/SectionName";
import { useTranslation } from "react-i18next";
import Counter from "@/components/common/Counter";
import Projects from "@/components/common/Projects";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useProgramsClientStore from "@/store/client/ProgramsStore";
import ProjectMedia from "./ProjectMedia";
import Pagination from "@/components/common/Pagination";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import DOMPurify from "dompurify";
import useOurImpactStore from "@/store/client/OurImpactStore";
import styles from "@/sass/pages/ProjectAndPrograms/projectAndPrograms.module.scss";

export default function ProjectAndPrograms() {
    const { lang } = useLanguageStore();
    const navigate = useNavigate();
    const { t: tProjects } = useTranslation("projects");
    const { t: tSection } = useTranslation("projectsAndProgramsSection");
    const { programs, meta, handleGetPrograms, setPage } = useProgramsClientStore();
    const isAr = lang === "ar";

    const { isLoading } = useQuery({
        queryKey: ["programs", lang, meta.current_page],
        queryFn: () => handleGetPrograms(meta.current_page || 1),
    });


    const { handleGetOurImpact } = useOurImpactStore();

    const { data: impactData, isLoading: isImpactLoading } = useQuery({
        queryKey: ["our-impact", lang],
        queryFn: () => handleGetOurImpact(),
    });

    const stats = impactData?.data;

    return (
        <div className={styles.project_and_programs} dir={isAr ? "rtl" : "ltr"}>
            <section className={styles.banner}>
                <Banner banner="projects" />
            </section>
            <section className={styles.hero}>
                <motion.img
                    src={heroImg}
                    alt="hero"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                />
            </section>

            <Projects dir={isAr ? "rtl" : "ltr"}>
                <Projects.Header title={tSection("title")} description={tSection("description")} />
                {isLoading ? (
                    <SpinnerLoaderOne />
                ) : (
                    <Projects.List>
                        {programs.map((program) => (
                            <Projects.Card key={program.id}>
                                <Projects.Image src={program.image} alt={program.name} />
                                <Projects.Title>{program.name}</Projects.Title>
                                <Projects.Description>
                                    {DOMPurify.sanitize(program.description, { ALLOWED_TAGS: [] }).substring(0, 100)}...
                                </Projects.Description>
                                <Projects.Details
                                    label={tSection("details")}
                                    onClick={() => navigate(`/projects/${program.id}`)}
                                />
                            </Projects.Card>
                        ))}
                    </Projects.List>
                )}
            </Projects>

            <Pagination meta={meta} onPageChange={setPage} />

            <ProjectMedia />

            <section className={styles.influence}>
                <SectionName title={tProjects("influence.title")} />
                {isImpactLoading ? (
                    <SpinnerLoaderOne />
                ) : (
                    <div className={styles.cards}>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.projects_count || 0} />+</strong>
                            <span>{tProjects("influence.projects")}</span>
                        </div>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.beneficiaries_count || 0} />+</strong>
                            <span>{tProjects("influence.beneficiaries")}</span>
                        </div>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.partners_count || 0} />+</strong>
                            <span>{tProjects("influence.partners")}</span>
                        </div>
                        <div className={styles.statistic}>
                            <strong><Counter value={stats?.years_of_experience || 0} />+</strong>
                            <span>{tProjects("influence.years")}</span>
                        </div>
                    </div>
                )}
            </section>
        </div>
    )
}