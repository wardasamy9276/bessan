import { Accordion, Span } from "@chakra-ui/react"
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/store/languageStore";
import { useTranslation } from "react-i18next";
import useProgramsClientStore from "@/store/client/ProgramsStore";
import { FiMapPin, FiUsers, FiCalendar, FiTarget, FiBriefcase, FiActivity } from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import DOMPurify from "dompurify";
import { IoMdCheckmarkCircleOutline, IoMdCheckmarkCircle } from "react-icons/io";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import styles from "@/sass/pages/ProjectAndPrograms/ProjectDetails/projectDetail.module.scss";
import Pagination from "@/components/common/Pagination";


export default function ProjectDetail() {
    const { t } = useTranslation("singlePrograms");
    const { id } = useParams();
    const { lang } = useLanguageStore();
    const { programDetail, programDetailMeta, handleGetProgram } = useProgramsClientStore();
    const isAr = lang === "ar";

    const [currentPage, setCurrentPage] = useState(1);

    const { isLoading } = useQuery({
        queryKey: ["program", id, lang, currentPage],
        queryFn: () => handleGetProgram(id!, currentPage),
        enabled: !!id,
    });

    if (isLoading || !programDetail) return (
        <SpinnerLoaderOne />
    );




    return (
        <div className={styles.project_detail} dir={isAr ? "rtl" : "ltr"}>
            <section className={styles.header}>
                <div className={styles.background_image}>
                    <img src={programDetail.image} alt={programDetail.name} />
                </div>
                <motion.div
                    className={styles.header_content}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.badge}>{t("badge")}</span>
                    <h1>{programDetail.name}</h1>
                </motion.div>
            </section>

            <div className={styles.container}>

                <div className={styles.first_section}>
                    <div className={styles.right}>
                        <h2><FiTarget size={20} /> {t("aboutSection")}</h2>
                        <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(programDetail.description) }} className={styles.description} />


                    </div>
                    <div className={styles.left}>
                        {programDetail.over_goal && (
                            <>
                                <h3><FiTarget size={20} /> {t("overGoal")}</h3>
                                <p>{programDetail.over_goal}</p>
                            </>
                        )}
                    </div>
                </div>


                {programDetail.target_group && programDetail.target_group.length > 0 && (
                    <section className={styles.target_group}>
                        <h3><FiUsers size={20} /> {t("targetGroup")}</h3>
                        <div className={styles.target_groups_list}>
                            <Swiper
                                key={lang}
                                spaceBetween={30}
                                centeredSlides={true}
                                loop={programDetail.target_group.length > 1}
                                slidesPerView={"auto"}
                                autoplay={{
                                    delay: 2500,
                                    disableOnInteraction: false,
                                }}

                                modules={[Autoplay]}
                                className={styles.swiper}

                            >
                                {programDetail.target_group.map((group, index) => (
                                    <SwiperSlide key={index} className={styles.target_group_item}>
                                        <strong>{group.category}</strong>
                                        <span>{group.description}</span>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </section>
                )}



                <div className={styles.details_grid}>
                    {programDetail.sub_goals && programDetail.sub_goals.length > 0 && (
                        <section className={styles.detail_section}>
                            <h3><FiTarget size={20} /> {t("subGoals")}</h3>
                            <ul>
                                {programDetail.sub_goals.map((goal, index) => (
                                    <li key={index}>{goal}</li>
                                ))}
                            </ul>
                        </section>
                    )}


                    {programDetail.program_components && programDetail.program_components.length > 0 && (
                        <section className={styles.detail_section}>
                            <h3><FiActivity size={20} /> {t("programComponents")}</h3>
                            <Accordion.Root collapsible defaultValue={[programDetail.program_components[0].title]}>
                                {programDetail.program_components.map((component, index) => (
                                    <Accordion.Item key={index} value={component.title}>
                                        <Accordion.ItemTrigger>
                                            <Span flex="1">{component.title}</Span>
                                            <Accordion.ItemIndicator />
                                        </Accordion.ItemTrigger>
                                        <Accordion.ItemContent>
                                            <ul className={styles.component_items}>
                                                {component.items.map((item, iIndex) => (
                                                    <li key={iIndex}>
                                                        <IoMdCheckmarkCircle className={styles.check_icon} />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </Accordion.ItemContent>
                                    </Accordion.Item>
                                ))}
                            </Accordion.Root>
                        </section>
                    )}


                </div>
                <div className={styles.steps_and_results}>
                    {programDetail.expected_results && programDetail.expected_results.length > 0 && (
                        <section className={`${styles.detail_section} ${styles.expected_results}`}>
                            <h3><FiActivity size={20} /> {t("expectedResults")}</h3>
                            <ul>
                                {programDetail.expected_results.map((result, index) => (
                                    <li key={index}>
                                        <IoMdCheckmarkCircleOutline size={20} /> {result}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {programDetail.implementation_methodology && programDetail.implementation_methodology.length > 0 && (
                        <section className={styles.detail_section}>
                            <h3><FiBriefcase size={20} /> {t("methodology")}</h3>
                            <ul>
                                {programDetail.implementation_methodology.map((meth, index) => (
                                    <li key={index}>
                                        <IoMdCheckmarkCircleOutline size={20} />
                                        {meth}

                                    </li>

                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                {programDetail.importance && (
                    <div className={styles.importance_box}>
                        <h3><FiBriefcase size={20} /> {t("importance")}</h3>
                        <p>{programDetail.importance}</p>
                    </div>
                )}

                <h2 className={styles.title}><FiBriefcase size={20} /> {t("projects")}</h2>
                <div className={styles.projects_list}>
                    {programDetail.projects?.map((project) => (
                        <motion.div
                            key={project.id}
                            className={styles.project_card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: project.id * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.card_header}>
                                <h2><FiTarget size={20} /> {project.name}</h2>
                            </div>

                            <div className={styles.card_body}>
                                <div
                                    className={styles.description}
                                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(project.description) }}
                                />

                                <div className={styles.info_grid_compact}>
                                    <div className={styles.info_item}>
                                        <FiBriefcase size={20} />
                                        <div className={styles.info_content}>
                                            <h4>{t("donor")}</h4>
                                            <p>{project.donor_name}</p>
                                        </div>
                                    </div>
                                    <div className={styles.info_item}>
                                        <FiMapPin size={20} />
                                        <div className={styles.info_content}>
                                            <h4>{t("targetArea")}</h4>
                                            <p>{project.target_area}</p>
                                        </div>
                                    </div>
                                    <div className={styles.info_item}>
                                        <FiCalendar size={20} />
                                        <div className={styles.info_content}>
                                            <h4>{t("duration")}</h4>
                                            <p>{project.duration}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.card_footer}>
                                <Link to={`/projects/item/${project.id}`} className={styles.view_button}>
                                    {t("readMore")} <FiActivity size={20} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
                {programDetailMeta && programDetailMeta.last_page > 1 && (
                    <Pagination
                        meta={programDetailMeta}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
        </div>
    );
}
