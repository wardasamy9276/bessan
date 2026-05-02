import { useTranslation } from "react-i18next";
import SectionName from "@/components/common/SectionName";
import styles from "@/sass/pages/Home/partners.module.scss";
import FreemodeSwiper from "@/components/common/FreemodeSwiper";
import usePartnersClientStore from "@/store/client/PartnersStore";
import { useQuery } from "@tanstack/react-query";
import SpinnerLoaderOne from "@/components/ui/SpinnerLoaderOne";



export default function HomePartners() {
    const { t } = useTranslation("home");
    const { handleGetPartners } = usePartnersClientStore();

    const { data: partners, isLoading } = useQuery({
        queryKey: ["partners"],
        queryFn: () => handleGetPartners(),
    });

    const partnersData = partners?.data.map((partner) => partner.image) || [];


    return (
        <section className={styles.partners}>
            <div className={styles.container}>
                <SectionName
                    title={t("partners.title")}
                    description={t("partners.description")}
                />
                {isLoading ? (
                    <div className={styles.loader}>
                        <SpinnerLoaderOne />
                    </div>
                ) : (
                    <FreemodeSwiper data={partnersData} />
                )}
            </div>
        </section>
    );
}
