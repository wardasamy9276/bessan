import { Route, Routes, Navigate } from "react-router-dom"
import ScrollToTopButton from "./components/ui/ScrollToTopButton"
import Footer from "./layout/client/Footer"
import Header from "./layout/client/Header"
import Home from "./pages/Home/page"
import About from "./pages/About/page"
import Contact from "./pages/Contact/page"
import NewsAndEvents from "./pages/NewsAndEvents/page"
import ProjectAndPrograms from "./pages/ProjectAndPrograms/page"
import ReportsAndTransparency from "./pages/ReportsAndTransparency/page"
import Services from "./pages/Services/page"
import ProjectDetail from "./pages/ProjectAndPrograms/ProjectDetail/page"
import SingleProjectDetail from "./pages/ProjectAndPrograms/ProjectDetail/SingleProjectDetail"
import PrivacyPolicy from "./pages/Privacy-Policy/page"


// Admin Imports
import AdminLayout from "./layout/admin/AdminLayout"
import {
  AdminDashboard,
  AdminPrograms,
  AdminProjects,
  AdminActivities,
  AdminReports,
  AdminTeam,
  AdminPartners,
  AdminPhotos,
  AdminNews,
  AdminContacts,
  AdminLogin,
  AdminFamilyData,
  AdminOrphans,
  AdminWidowsDivorced,
  AdminElderly,
  AdminDamageAssessments,
  AdminDisplacementCamps,
  AdminMartyrs,
  AdminInjured,
  AdminDisabledPersons,
  AdminInstitutionBeneficiaries,
  AdminBkuPatients,
  AdminChronicDiseases,
  AdminAbout,
  AdminAlertJob,
  AdminChildrensDepartment,
  AdminFaqs,
  AdminUsers,
} from "./pages/admin"
import SingleNewsPage from "./pages/NewsAndEvents/SingleNews/page"
import UsagePolicy from "./pages/Usage-Policy/page"
import TermsAndCondition from "./pages/Terms/page"
import FrequentlyAskedQuestions from "./pages/Frequently-Asked-Questions/page"
import ScrollToTopNavigation from "./components/common/ScrollToTopNavigation"


function App() {


  return (
    <>
      <ScrollToTopNavigation />
      <Routes>
        {/* Client Routes */}
        <Route path="/" element={<Navigate to="/bessan" replace />} />
        <Route path="/bessan" element={<><Header /><Home /><Footer /></>} />
        <Route path="/about" element={<><Header /><About /><Footer /></>} />
        <Route path="/contact" element={<><Header /><Contact /><Footer /></>} />
        <Route path="/news" element={<><Header /><NewsAndEvents /><Footer /></>} />
        <Route path="/news/:id" element={<><Header /><SingleNewsPage />
          <Footer />
        </>} />
        <Route path="/projects" element={<><Header /><ProjectAndPrograms /><Footer /></>} />
        <Route path="/projects/:id" element={<><Header /><ProjectDetail /><Footer /></>} />
        <Route path="/projects/item/:id" element={<><Header /><SingleProjectDetail /><Footer /></>} />
        <Route path="/reports" element={<><Header /><ReportsAndTransparency /><Footer /></>} />
        <Route path="/services" element={<><Header /><Services /><Footer /></>} />
        <Route path="/privacy-policy" element={<><Header /><PrivacyPolicy /><Footer /></>} />
        <Route path="/usage-policy" element={<><Header /><UsagePolicy /><Footer /></>} />
        <Route path="/terms-and-conditions" element={<><Header /><TermsAndCondition /><Footer /></>} />
        <Route path="/faq" element={<><Header /><FrequentlyAskedQuestions /><Footer /></>} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="programs" element={<AdminPrograms />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="activities" element={<AdminActivities />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="team" element={<AdminTeam />} />
          <Route path="partners" element={<AdminPartners />} />
          <Route path="photos" element={<AdminPhotos />} />
          <Route path="news" element={<AdminNews />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="alert-job" element={<AdminAlertJob />} />
          <Route path="faqs" element={<AdminFaqs />} />
          {/* Data Routes */}
          <Route path="data/family-data" element={<AdminFamilyData />} />
          <Route path="data/orphans" element={<AdminOrphans />} />
          <Route path="data/widows-divorced" element={<AdminWidowsDivorced />} />
          <Route path="data/elderly" element={<AdminElderly />} />
          <Route path="data/damage-assessments" element={<AdminDamageAssessments />} />
          <Route path="data/displacement-camps" element={<AdminDisplacementCamps />} />
          <Route path="data/martyrs" element={<AdminMartyrs />} />
          <Route path="data/injured" element={<AdminInjured />} />
          <Route path="data/disabled-persons" element={<AdminDisabledPersons />} />
          <Route path="data/institution-beneficiaries" element={<AdminInstitutionBeneficiaries />} />
          <Route path="data/bku-patients" element={<AdminBkuPatients />} />
          <Route path="data/chronic-diseases" element={<AdminChronicDiseases />} />
          <Route path="data/childrens-department" element={<AdminChildrensDepartment />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>
      </Routes>
      <ScrollToTopButton />
    </>
  )
}

export default App

