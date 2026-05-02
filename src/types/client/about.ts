import type { AboutUs, AboutUsResponse } from "../admin/about";

export interface AboutClientStore {
    aboutData: AboutUs | null;
    handleGetAboutUs: () => Promise<AboutUsResponse>;
}
