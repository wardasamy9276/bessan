import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguageStore } from "@/store/languageStore";
import { useTranslation } from "react-i18next";
import useProjectsClientStore from "@/store/client/ProjectsStore";
import { FiMapPin, FiUsers, FiCalendar, FiTarget, FiBriefcase, FiActivity, FiImage } from "react-icons/fi";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { useQuery } from "@tanstack/react-query";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import DOMPurify from "dompurify";
import 'swiper/css';
import defaultImage from "@/assets/projects/hero.webp"
import styles from "@/sass/pages/ProjectAndPrograms/ProjectDetails/singleProject.module.scss";
import Pagination from "@/components/common/Pagination";

export default function SingleProjectDetail() {
    const { t } = useTranslation("singlePrograms");
    const { id } = useParams();
    const { lang } = useLanguageStore();
    const { project, projectDetailMeta, handleGetProject } = useProjectsClientStore();
    const isAr = lang === "ar";

    const [currentPage, setCurrentPage] = useState(1);

    const { isLoading } = useQuery({
        queryKey: ["project", id, lang, currentPage],
        queryFn: () => handleGetProject(id!, currentPage),
        enabled: !!id,
    });

    if (isLoading || !project) return <SpinnerLoaderOne />;

    return (
        <div className={styles.project_detail} dir={isAr ? "rtl" : "ltr"}>
            <section className={styles.header}>
                <div className={styles.background_image}>
                    <img src={project.images?.[0] || defaultImage} alt={project.name} onError={(e) => {
                        e.currentTarget.src = defaultImage;
                    }} />
                </div>
                <motion.div
                    className={styles.header_content}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.badge}>{t("projects")}</span>
                    <h1>{project.name}</h1>
                </motion.div>
            </section>

            <div className={styles.container}>
                <div className={styles.content_wrapper}>
                    <motion.main
                        className={styles.main_content}
                        initial={{ opacity: 0, x: isAr ? 30 : -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <section className={styles.card_section}>
                            <h2><FiTarget /> {t("aboutProject")}</h2>
                            <div
                                className={styles.description}
                                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(project.description) }}
                            />
                        </section>

                        <section className={styles.card_section}>
                            <h2><FiUsers /> {t("targetGroup")}</h2>
                            <p className={styles.description}>{project.target_group}</p>
                        </section>
                    </motion.main>

                    <motion.aside
                        className={styles.sidebar}
                        initial={{ opacity: 0, x: isAr ? -30 : 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className={styles.info_card}>
                            <h3><FiCalendar /> {t("duration")}</h3>
                            <p>{project.duration}</p>
                        </div>
                        <div className={styles.info_card}>
                            <h3><FiMapPin /> {t("targetArea")}</h3>
                            <p>{project.target_area}</p>
                        </div>
                        <div className={styles.info_card}>
                            <h3><FiBriefcase /> {t("donor")}</h3>
                            <p>{project.donor_name}</p>
                        </div>
                    </motion.aside>
                </div>

                {project.activities && project.activities.length > 0 && (
                    <>

                        <section className={styles.activities_section}>
                            <div className={styles.section_title}>
                                <h2><FiActivity /> {t("activities")}</h2>
                            </div>
                            <div className={styles.activities_grid}>
                                {project.activities.map((activity, index) => (
                                    <motion.div
                                        key={activity.id}
                                        className={styles.activity_card}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                    >
                                        <Link to={`/news`}>
                                            <div className={styles.image_box}>
                                                <Swiper
                                                    spaceBetween={30}
                                                    centeredSlides={true}
                                                    loop={true}
                                                    autoplay={{
                                                        delay: 2500,
                                                        disableOnInteraction: false,
                                                    }}
                                                    pagination={{
                                                        clickable: true,
                                                    }}
                                                    modules={[Autoplay]}

                                                >
                                                    {activity.images?.map((img, iIndex) => (
                                                        <SwiperSlide key={iIndex}>
                                                            <img src={img} alt={activity.name} style={{ borderRadius: '0' }} />
                                                        </SwiperSlide>
                                                    ))}

                                                </Swiper>
                                            </div>
                                        </Link>
                                        <div className={styles.info_box}>
                                            <h4>{activity.name}</h4>
                                            <div
                                                className={styles.activity_desc}
                                                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(activity.description) }}
                                            />
                                            <span className={styles.duration}><FiCalendar /> {activity.duration}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                        {projectDetailMeta && projectDetailMeta.last_page > 1 && (
                            <Pagination
                                meta={projectDetailMeta}
                                onPageChange={setCurrentPage}
                            />
                        )}
                    </>
                )}

                {project.images && project.images.length > 0 && (
                    <section className={styles.gallery_section}>
                        <h2><FiImage /> {t("photoGallery")}</h2>
                        <div className={styles.gallery_grid}>
                            {project.images.map((img, iIndex) => (
                                <motion.div
                                    key={iIndex}
                                    className={styles.gallery_item}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: iIndex * 0.05 }}
                                    viewport={{ once: true }}
                                >
                                    <img src={img} alt={`${project.name} ${iIndex + 1}`} />
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
