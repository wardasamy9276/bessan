
import Pagination from "@/components/common/Pagination";
import SectionName from "@/components/common/SectionName";
import TeamCard from "@/components/common/TeamCard";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";
import styles from "@/sass/pages/About/about.module.scss";
import useTeamClientStore from "@/store/client/TeamStore";
import { useLanguageStore } from "@/store/languageStore";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
export default function Team() {
    const { t } = useTranslation("about");
    const { lang } = useLanguageStore();
    const { team, handleGetTeam, meta, setPage } = useTeamClientStore();

    const { isLoading } = useQuery({
        queryKey: ["team", lang],
        queryFn: () => handleGetTeam(1),
    });



    return (
        <section className={styles.team}>
            <div className={styles.container}>
                <SectionName title={t("team.title")} />
                {
                    isLoading ? <SpinnerLoaderOne />
                        :
                        <div className={styles.members}>
                            {team.map((member, index) => (
                                <TeamCard
                                    key={index}
                                    name={member.name}
                                    position={member.position}
                                    degree={member.degree}
                                    job_title={member.job_title}
                                    image={member.image}
                                    index={index}
                                />
                            ))}
                        </div>
                }
                <Pagination meta={meta} onPageChange={setPage} />
            </div>
        </section>
    );
}