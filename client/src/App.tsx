import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { useEffect, type ComponentType } from "react";
import { getHubWebsite } from "@shared/hubWebsite";
import type { HubWebsiteContentKey } from "@shared/hubWebsiteContent";
import ErrorBoundary from "./components/ErrorBoundary";
import PublicPageInterestTracker from "./components/PublicPageInterestTracker";
import { ThemeProvider } from "./contexts/ThemeContext";
import { GeoProvider } from "./contexts/GeoContext";
import { BookmarksProvider } from "./contexts/BookmarksContext";
import ConditionDetailPage from "./pages/ConditionDetail";
import Home from "./pages/Home";
import SupportHubs from "./pages/SupportHubs";
import AdditionalHub from "./pages/AdditionalHub";
import CommunityParticipation from "./pages/CommunityParticipation";
import DirectoryPage from "./pages/Directory";
import ContinentDirectory from "./pages/ContinentDirectory";
import DentistryPage from "./pages/Dentistry";
import DentalAccessPetition from "./pages/DentalAccessPetition";
import DentalAccessPetitionEmbed from "./pages/DentalAccessPetitionEmbed";
import Gardening from "./pages/Gardening";
import HubPartnerWithUs from "./pages/HubPartnerWithUs";
import FosterCarePage from "./pages/FosterCare";
import AdvocatesPage from "./pages/Advocates";
import CaregiversPage from "./pages/Caregivers";
import ParentsPage from "./pages/Parents";
import VolunteersPage from "./pages/Volunteers";
import VeteransPage from "./pages/Veterans";
import SelfAdvocatesPage from "./pages/SelfAdvocates";
import TechnologyPage from "./pages/Technology";
import ConditionsPage from "./pages/Conditions";
import ResourcesPage from "./pages/Resources";
import ResourceSelectionStandards from "./pages/ResourceSelectionStandards";
import ResourceConcerns from "./pages/ResourceConcerns";
import MerchandisePage from "./pages/Merchandise";
import MedicalTourismPage from "./pages/MedicalTourism";
import HubCrisisSupport from "./pages/HubCrisisSupport";
import CommunityCrisisGuides from "./pages/CommunityCrisisGuides";
import ContactPage from "./pages/Contact";
import AboutPage from "./pages/About";
import ListYourPracticePage from "./pages/ListYourPractice";
import BlogPage from "./pages/Blog";
import BlogPostPage from "./pages/BlogPost";
import AbilityVillageMagazine from "./pages/AbilityVillageMagazine";
import AcrossTheMiles from "./pages/AcrossTheMiles";
import AccountPage from "./pages/Account";
import MemberSignup from "./pages/MemberSignup";
import MemberSignupConfirm from "./pages/MemberSignupConfirm";
import GivePage from "./pages/Give";
import AdminFundraising from "./pages/AdminFundraising";
import AdminOutrankIntegration from "./pages/AdminOutrankIntegration";
import AdminDashboardPage from "./pages/AdminDashboard";
import AdminCrashTelemetry from "./pages/AdminCrashTelemetry";
import AdminSiteNotifications from "./pages/AdminSiteNotifications";
import AdminOnePagerInsights from "./pages/AdminOnePagerInsights";
import AdminOnePagerLeads from "./pages/AdminOnePagerLeads";
import AdminHubTaskInsights from "./pages/AdminHubTaskInsights";
import AdminPageInterest from "./pages/AdminPageInterest";
import AdminMemberSignupRequests from "./pages/AdminMemberSignupRequests";
import AdminPetitionSupporters from "./pages/AdminPetitionSupporters";
import AdminVeteransDirectory from "./pages/AdminVeteransDirectory";
import AdminNewYorkDentalCandidates from "./pages/AdminNewYorkDentalCandidates";
import AdminBlogPage from "./pages/AdminBlog";
import EditorWorkspacePage from "./pages/EditorWorkspace";
import EditorResourceConcerns from "./pages/EditorResourceConcerns";
import EditorMagazineIntake from "./pages/EditorMagazineIntake";
import EditorDentalAccessCampaign from "./pages/EditorDentalAccessCampaign";
import EditorHubPathways from "./pages/EditorHubPathways";
import CMSWorkspacePage from "./pages/CMSWorkspace";
import CMSPublicPage, { CMSPreviewPage } from "./pages/CMSPublicPage";
import ClaimListingPage from "./pages/ClaimListing";
import MyListingPage from "./pages/MyListing";
import EventsPage from "./pages/Events";
import EventsCalendarPage from "./pages/EventsCalendar";
import EventDetailPage from "./pages/EventDetail";
import EventSubmitPage from "./pages/EventSubmit";
import FutureCarePage from "./pages/FutureCare";
import FutureCareAssessmentPage from "./pages/FutureCareAssessment";
import FutureCareStartPage from "./pages/FutureCareStart";
import FutureCareCirclePage from "./pages/FutureCareCircle";
import FutureCareNavigatorPage from "./pages/FutureCareNavigator";
import FutureCareDashboardPage from "./pages/FutureCareDashboard";
import FutureCareTrackerPage from "./pages/FutureCareTracker";
import GrantsPage from "./pages/Grants";
import AfterParentDiesPage from "./pages/AfterParentDies";
import FuturePlanningPage from "./pages/FuturePlanning";
import LetterOfIntentPage from "./pages/LetterOfIntent";
import SpeechTrackerLanding from "./pages/tools/SpeechTrackerLanding";
import SpeechTrackerAudioPrivacy from "./pages/tools/SpeechTrackerAudioPrivacy";
import SpeechTrackerConsentAcknowledgment from "./pages/tools/SpeechTrackerConsentAcknowledgment";
import SpeechTrackerDashboard from "./pages/tools/SpeechTrackerDashboard";
import SpeechTrackerPersonHub from "./pages/tools/SpeechTrackerPersonHub";
import SpeechTrackerSession from "./pages/tools/SpeechTrackerSession";
import SpeechTrackerReview from "./pages/tools/SpeechTrackerReview";
import SpeechTrackerProgress from "./pages/tools/SpeechTrackerProgress";
import SpeechTrackerPractice from "./pages/tools/SpeechTrackerPractice";
import SpeechTrackerWords from "./pages/tools/SpeechTrackerWords";
import SpeechTrackerExport from "./pages/tools/SpeechTrackerExport";
import SpeechTrackerAcceptInvite from "./pages/tools/SpeechTrackerAcceptInvite";
import SpeechTrackerSharedView from "./pages/tools/SpeechTrackerSharedView";
import PictureNamingSetup from "./pages/tools/PictureNamingSetup";
import PictureNamingSession from "./pages/tools/PictureNamingSession";
import ProfessionalsPage from "./pages/Professionals";
import CrisisPlaybookPage from "./pages/CrisisPlaybook";
import FinancialBenefitsPage from "./pages/FinancialBenefits";
import IEPGuidePage from "./pages/IEPGuide";
import SupportGroupsPage from "./pages/SupportGroups";
import PlaybooksPage from "./pages/Playbooks";
import PlaybookEarlyInterventionPage from "./pages/PlaybookEarlyIntervention";
import PlaybookSchoolAgePage from "./pages/PlaybookSchoolAge";
import PlaybookTransitionPage from "./pages/PlaybookTransition";
import PlaybookAdultPage from "./pages/PlaybookAdult";
import PlaybookSeniorPage from "./pages/PlaybookSenior";
import FeatureRequestsPage from "./pages/FeatureRequests";
import GetInvolvedPage from "./pages/GetInvolved";
import { AbilityVillageResourceGuide } from "./pages/OriginalSiteMigrationGuides";
import { MensHealthHub, WomensHealthHub } from "./pages/HealthHubs";
import PostpartumSupport from "./pages/womens/PostpartumSupport";
import PostpartumSupportChecklist from "./pages/womens/PostpartumSupportChecklist";
import AdminMigrationAudit from "./pages/AdminMigrationAudit";
import AdminCanadaCoverage from "./pages/AdminCanadaCoverage";
import AdminDirectoryCoverage from "./pages/AdminDirectoryCoverage";
import AdminDirectoryProvenance from "./pages/AdminDirectoryProvenance";
import CanadaBenefitsPathways from "./pages/CanadaBenefitsPathways";
import AdminApprovals from "./pages/AdminApprovals";
import ReportAbuseNeglect from "./pages/crisis/ReportAbuseNeglect";
import TopFiftyGoals from "./pages/parents/TopFiftyGoals";
import FindRepresentatives from "./pages/advocates/FindRepresentatives";
import EvaluationsAssessments from "./pages/education/EvaluationsAssessments";
import Stories from "./pages/parents/Stories";
import Employment from "./pages/Employment";
import AdminMigrationSubmissions from "./pages/AdminMigrationSubmissions";
import StartWithYourSituation from "./pages/StartWithYourSituation";
import AppointmentPreparation from "./pages/tools/AppointmentPreparation";
// Veterans Resource Hub sub-pages
import VeteransMentalHealth from "./pages/veterans/VeteransMentalHealth";
import VeteransBenefits from "./pages/veterans/VeteransBenefits";
import VeteransHousing from "./pages/veterans/VeteransHousing";
import VeteransAITransition from "./pages/veterans/VeteransAITransition";
import VeteransAcademyOverview from "./pages/veterans/VeteransAcademyOverview";
import VeteransAcademyLesson from "./pages/veterans/VeteransAcademyLesson";
import VeteransTransportation from "./pages/veterans/VeteransTransportation";
import VeteransEmployment from "./pages/veterans/VeteransEmployment";
import VeteransLegal from "./pages/veterans/VeteransLegal";
import VeteransWomen from "./pages/veterans/VeteransWomen";
import VeteransCaregivers from "./pages/veterans/VeteransCaregivers";
import VeteransInternational from "./pages/veterans/VeteransInternational";
import VeteransResourcePack from "./pages/veterans/VeteransResourcePack";
import VeteransCrisisSituations from "./pages/veterans/VeteransCrisisSituations";
import VeteransBenefitsBackPay from "./pages/veterans/VeteransBenefitsBackPay";
import VeteransTransitionGuide from "./pages/veterans/VeteransTransitionGuide";
import VeteransStateBenefitsNavigator from "./pages/veterans/VeteransStateBenefitsNavigator";
import VeteransCivilianTransitionLibrary from "./pages/veterans/VeteransCivilianTransitionLibrary";
import VeteransCivilianTransitionGuide from "./pages/veterans/VeteransCivilianTransitionGuide";
import VeteransFamilyReintegrationLibrary from "./pages/veterans/VeteransFamilyReintegrationLibrary";
import VeteransFamilyReintegrationGuide from "./pages/veterans/VeteransFamilyReintegrationGuide";
import VeteransExtendedSupportLibrary from "./pages/veterans/VeteransExtendedSupportLibrary";
import VeteransExtendedSupportGuide from "./pages/veterans/VeteransExtendedSupportGuide";
import VeteransDirectorySubmission from "./pages/VeteransDirectorySubmission";
import VeteransPartnerWithUs from "./pages/veterans/VeteransPartnerWithUs";
// Foster Care Resource Hub sub-pages
import FosterParents from "./pages/foster-care/FosterParents";
import FosterChildrenDisabilities from "./pages/foster-care/FosterChildrenDisabilities";
import FosterCareFinancial from "./pages/foster-care/FosterCareFinancial";
import FosterCareTransition from "./pages/foster-care/FosterCareTransition";
import FosterCareLegal from "./pages/foster-care/FosterCareLegal";
import FosterCareAdoption from "./pages/foster-care/FosterCareAdoption";
import FosterCareAgencies from "./pages/foster-care/FosterCareAgencies";
import FosterCareInternational from "./pages/foster-care/FosterCareInternational";
// Parents Resource Hub sub-pages
import FosterCareSupport from "./pages/foster-care/FosterCareSupport";
import FosterCareTrauma from "./pages/foster-care/FosterCareTrauma";
import FosterCareMentalHealth from "./pages/foster-care/FosterCareMentalHealth";
import FosterCareResourcePack from "./pages/foster-care/FosterCareResourcePack";
import ParentsNewlyDiagnosed from "./pages/parents/ParentsNewlyDiagnosed";
import ParentsSchoolRights from "./pages/parents/ParentsSchoolRights";
import ParentsTherapy from "./pages/parents/ParentsTherapy";
import ParentsFinancial from "./pages/parents/ParentsFinancial";
import ParentsEmotional from "./pages/parents/ParentsEmotional";
import ParentsSiblings from "./pages/parents/ParentsSiblings";
import ParentsSingleParents from "./pages/parents/ParentsSingleParents";
import ParentsInternational from "./pages/parents/ParentsInternational";
import ParentsResourcePack from "./pages/parents/ParentsResourcePack";
// Caregivers Resource Hub sub-pages
import CaregiversFamily from "./pages/caregivers/CaregiversFamily";
import CaregiversProfessional from "./pages/caregivers/CaregiversProfessional";
import CaregiversBurnout from "./pages/caregivers/CaregiversBurnout";
import CaregiversRespite from "./pages/caregivers/CaregiversRespite";
import CaregiversLegalFinancial from "./pages/caregivers/CaregiversLegalFinancial";
import CaregiversPaidPrograms from "./pages/caregivers/CaregiversPaidPrograms";
import CaregiversEndOfLife from "./pages/caregivers/CaregiversEndOfLife";
import CaregiversInternational from "./pages/caregivers/CaregiversInternational";
import CaregiversResourcePack from "./pages/caregivers/CaregiversResourcePack";
// Self-Advocates Resource Hub sub-pages
import SelfAdvocatesRights from "./pages/self-advocates/SelfAdvocatesRights";
import SelfAdvocatesEmployment from "./pages/self-advocates/SelfAdvocatesEmployment";
import SelfAdvocatesHousing from "./pages/self-advocates/SelfAdvocatesHousing";
import SelfAdvocatesHealthcare from "./pages/self-advocates/SelfAdvocatesHealthcare";
import SelfAdvocatesVoting from "./pages/self-advocates/SelfAdvocatesVoting";
import SelfAdvocatesCollege from "./pages/self-advocates/SelfAdvocatesCollege";
import SelfAdvocatesInternational from "./pages/self-advocates/SelfAdvocatesInternational";
import MyLifePlanOrganizer from "./pages/MyLifePlanOrganizer";
import CaregiverRespitePlanner from "./pages/CaregiverRespitePlanner";
import FosterCareTransitionPlanner from "./pages/FosterCareTransitionPlanner";
// Advocates & Legal Resource Hub sub-pages
import AdvocatesIEP from "./pages/advocates/AdvocatesIEP";
import AdvocatesADA from "./pages/advocates/AdvocatesADA";
import AdvocatesEmployment from "./pages/advocates/AdvocatesEmployment";
import AdvocatesHousing from "./pages/advocates/AdvocatesHousing";
import AdvocatesLegalAid from "./pages/advocates/AdvocatesLegalAid";
import AdvocatesInternational from "./pages/advocates/AdvocatesInternational";
import LegalRightsResources from "./pages/advocates/LegalRightsResources";
// Assistive Technology Resource Hub sub-pages
import TechAAC from "./pages/technology/TechAAC";
import TechHearing from "./pages/technology/TechHearing";
import TechFunding from "./pages/technology/TechFunding";
import TechApps from "./pages/technology/TechApps";
import FundingHub from "./pages/FundingHub";
import NewRoots from "./pages/NewRoots";
import FundingPathwayFinder from "./pages/FundingPathwayFinder";
import FundingMeetingChecklist from "./pages/FundingMeetingChecklist";
import EducationPlanningTemplate from "./pages/EducationPlanningTemplate";
import HousingComparisonPlanner from "./pages/HousingComparisonPlanner";
import AssistiveTechnologyNeedsGuide from "./pages/AssistiveTechnologyNeedsGuide";
import FundingFederal from "./pages/funding/FundingFederal";
import FundingStates from "./pages/funding/FundingStates";
import FundingWaivers from "./pages/funding/FundingWaivers";
import FundingAbleTrusts from "./pages/funding/FundingAbleTrusts";
import FundingGrants from "./pages/funding/FundingGrants";
import FundingCanada from "./pages/funding/FundingCanada";
import FundingUKEurope from "./pages/funding/FundingUKEurope";
import FundingInternational from "./pages/funding/FundingInternational";
import EducationHub from "./pages/EducationHub";
import EducationEarlyIntervention from "./pages/education/EducationEarlyIntervention";
import EducationIEP from "./pages/education/EducationIEP";
import Education504 from "./pages/education/Education504";
import EducationCollege from "./pages/education/EducationCollege";
import EducationVocational from "./pages/education/EducationVocational";
import EducationHomeschooling from "./pages/education/EducationHomeschooling";
import EducationInternational from "./pages/education/EducationInternational";
import HousingHub from "./pages/HousingHub";
import HousingSection8 from "./pages/housing/HousingSection8";
import HousingSupportedLiving from "./pages/housing/HousingSupportedLiving";
import HousingGroupHomes from "./pages/housing/HousingGroupHomes";
import HousingAgingOut from "./pages/housing/HousingAgingOut";
import HousingVeterans from "./pages/housing/HousingVeterans";
import HousingSenior from "./pages/housing/HousingSenior";
import HousingModifications from "./pages/housing/HousingModifications";
import FindHelp from "./pages/FindHelp";
import Sponsors from "./pages/Sponsors";
import AdminSponsorships from "./pages/AdminSponsorships";
import AdminHubDescriptionExperiment from "./pages/AdminHubDescriptionExperiment";
import HousingInternational from "./pages/housing/HousingInternational";
import TechSchools from "./pages/technology/TechSchools";
import TechVisionPage from "./pages/technology/TechVision";
import TechMobilityPage from "./pages/technology/TechMobility";
import FlyerPage from "./pages/Flyer";
import GeoDetectionToast from "./components/GeoDetectionToast";
import FloatingAskAI from "./components/FloatingAskAI";
import GlobalBackToTop from "./components/GlobalBackToTop";
import NativeFormFieldFeedback from "./components/NativeFormFieldFeedback";
import BenefitsCalculatorPage from "./pages/BenefitsCalculator";
import IEPPrepWizardPage from "./pages/IEPPrepWizard";
import TransitionTimelinePage from "./pages/TransitionTimeline";
import SpanishHubPage from "./pages/SpanishHub";
import IEPAnalyzerPage from "./pages/IEPAnalyzer";
import ConditionComparePage from "./pages/ConditionCompare";
import ToolkitPage from "./pages/Toolkit";
import CommunityAskPage from "./pages/CommunityAsk";
import ConditionResourcePackPage from "./pages/ConditionResourcePack";
import SelfAdvocatesResourcePackPage from "./pages/self-advocates/SelfAdvocatesResourcePack";
import AdvocatesResourcePackPage from "./pages/advocates/AdvocatesResourcePack";
import TechResourcePackPage from "./pages/technology/TechResourcePack";
import HousingResourcePackPage from "./pages/housing/HousingResourcePack";
import EducationResourcePackPage from "./pages/education/EducationResourcePack";
import SchoolOptionsGuide from "./pages/education/SchoolOptionsGuide";
import SchoolQuestionsChecklist from "./pages/education/SchoolQuestionsChecklist";
import SchoolSafetyEmergencyGuide from "./pages/education/SchoolSafetyEmergencyGuide";
import TherapistQuestionsChecklist from "./pages/education/TherapistQuestionsChecklist";
import TherapistComparisonExport from "./pages/education/TherapistComparisonExport";
import HousingProviderChecklist from "./pages/housing/HousingProviderChecklist";
import DentrySensoryFriendlyPage from "./pages/dentistry/DentrySensoryFriendly";
import DentrySedationPage from "./pages/dentistry/DentrySedation";
import DentryOralHealthPage from "./pages/dentistry/DentryOralHealth";
import DentryInsurancePage from "./pages/dentistry/DentryInsurance";
import DentryInternationalPage from "./pages/dentistry/DentryInternational";
import DentistryResourcePackPage from "./pages/dentistry/DentistryResourcePack";
import NewYorkDentalWorkbookPage from "./pages/dentistry/NewYorkDentalWorkbook";
import ParentResourceLibraryPage from "./pages/ParentResourceLibrary";
import FactSheetPage from "./pages/FactSheet";
import DisabilityBenefitsGuidePage from "./pages/DisabilityBenefitsGuide";
import BenefitsAppealReadiness from "./pages/BenefitsAppealReadiness";
import CaregiverBenefitsGuidePage from "./pages/caregivers/CaregiverBenefitsGuide";
import VeteransBenefitsGuidePage from "./pages/veterans/VeteransBenefitsGuide";
import MedicalVsEducationalDisability from "./pages/MedicalVsEducationalDisability";
import PubertySupportGuide from "./pages/PubertySupportGuide";
import HistoryHub from "./pages/HistoryHub";
import History911 from "./pages/History911";
import AbilityVillageOnePager from "./pages/AbilityVillageOnePager";
import AudienceOnePager from "./pages/AudienceOnePager";
import PodcastLibrary, { PodcastShowDetail } from "./pages/PodcastLibrary";
import PodcastSubmit from "./pages/PodcastSubmit";
import AdminPodcasts from "./pages/AdminPodcasts";
import AdminPodcastEpisodes from "./pages/AdminPodcastEpisodes";
import AdminPodcastArtwork from "./pages/AdminPodcastArtwork";
import PodcastEpisodePage from "./pages/PodcastEpisodePage";
import NewsletterConfirm from "./pages/NewsletterConfirm";
import CareInformationSheet from "./pages/CareInformationSheet";
import CareTeamQuestionBuilder from "./pages/CareTeamQuestionBuilder";
import CaregiverMedicationTracker from "./pages/CaregiverMedicationTracker";
import CaregiverPlanSharing from "./pages/CaregiverPlanSharing";
import SharedCaregiverPlan from "./pages/SharedCaregiverPlan";
import SiteAnnouncements from "./components/SiteAnnouncements";
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

/** Third-party iframe cards must remain compact and cannot carry sitewide floating controls. */
function SiteOverlays() {
  const [location] = useLocation();
  if (location.startsWith("/embed/")) return null;
  return <>
    {!location.startsWith("/admin") && <SiteAnnouncements />}
    <NativeFormFieldFeedback />
    <GeoDetectionToast />
    <FloatingAskAI />
    <GlobalBackToTop />
  </>;
}

function CanonicalRoute() {
  const [location] = useLocation();

  useEffect(() => {
    const browserPath = (location.split("?")[0] || "/").replace(/\/$/, "") || "/";
    const hubWebsite = getHubWebsite(window.location.hostname);
    const path = browserPath === "/" ? hubWebsite?.rootPath ?? browserPath : browserPath;
    const canonicalUrl = `https://abilityvillage.com${path}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);
  }, [location]);

  return null;
}

function RedirectTo({ to }: { to: string }) {
  const [, navigate] = useLocation();
  useEffect(() => {
    navigate(to, { replace: true });
  }, [navigate, to]);
  return null;
}

function ChildrensEducationHub() { return <AdditionalHub hubId="childrens-education" />; }
function AutismNeurodiversityHub() { return <AdditionalHub hubId="autism-neurodiversity" />; }
function FitnessMovementHub() { return <AdditionalHub hubId="fitness-movement" />; }
function HealthNutritionHub() { return <AdditionalHub hubId="health-nutrition" />; }
function MentalHealthTraumaHub() { return <AdditionalHub hubId="mental-health-trauma" />; }
function SantaKindnessHub() { return <AdditionalHub hubId="santa-kindness" />; }
function TravelRecreationHub() { return <AdditionalHub hubId="travel-recreation" />; }
function WanderingSafetyHub() { return <AdditionalHub hubId="wandering-safety" />; }
function CommunicationAccessibilityHub() { return <AdditionalHub hubId="communication-accessibility" />; }
function BrainHealthHub() { return <AdditionalHub hubId="brain-health" />; }
function KinshipCareHub() { return <AdditionalHub hubId="kinship-care" />; }
function EmotionalSensorySupportHub() { return <AdditionalHub hubId="emotional-sensory-support" />; }

/** Every approved alias root renders its existing hub; guides keep their own routes. */
const hubRootPages = {
  parents: ParentsPage,
  caregivers: CaregiversPage,
  "self-advocates": SelfAdvocatesPage,
  "foster-care": FosterCarePage,
  veterans: VeteransPage,
  education: EducationHub,
  funding: FundingHub,
  advocates: AdvocatesPage,
  dentistry: DentistryPage,
  "womens-health": WomensHealthHub,
  "mens-health": MensHealthHub,
  "medical-tourism": MedicalTourismPage,
  housing: HousingHub,
  technology: TechnologyPage,
  volunteers: VolunteersPage,
  history: HistoryHub,
  "new-roots": NewRoots,
  gardening: Gardening,
  "childrens-education": ChildrensEducationHub,
  "autism-neurodiversity": AutismNeurodiversityHub,
  "fitness-movement": FitnessMovementHub,
  "health-nutrition": HealthNutritionHub,
  "mental-health-trauma": MentalHealthTraumaHub,
  "santa-kindness": SantaKindnessHub,
  "travel-recreation": TravelRecreationHub,
  "wandering-safety": WanderingSafetyHub,
  "communication-accessibility": CommunicationAccessibilityHub,
  "brain-health": BrainHealthHub,
  "kinship-care": KinshipCareHub,
  "emotional-sensory-support": EmotionalSensorySupportHub,
} satisfies Record<HubWebsiteContentKey, ComponentType>;

function Router() {
  // make sure to consider if you need authentication for certain routes
  const hubWebsite = getHubWebsite(typeof window === "undefined" ? "" : window.location.hostname);
  const RootPage = hubWebsite ? hubRootPages[hubWebsite.key] : Home;
  return (
    <Switch>
      <Route path="/" component={RootPage} />
      <Route path="/directory/africa" component={ContinentDirectory} />
      <Route path="/directory/south-america" component={ContinentDirectory} />
      <Route path="/directory/middle-east" component={ContinentDirectory} />
      <Route path="/directory/asia-pacific" component={ContinentDirectory} />
      <Route path="/directory/central-america" component={ContinentDirectory} />
      <Route path="/directory/caribbean" component={ContinentDirectory} />
      <Route path="/directory" component={DirectoryPage} />
      <Route path="/hubs" component={SupportHubs} />
      <Route path="/support-hubs" component={SupportHubs} />
      <Route path="/new-roots" component={NewRoots} />
      <Route path="/childrens-education" component={ChildrensEducationHub} />
      <Route path="/autism-neurodiversity" component={AutismNeurodiversityHub} />
      <Route path="/fitness-movement" component={FitnessMovementHub} />
      <Route path="/health-nutrition" component={HealthNutritionHub} />
      <Route path="/mental-health-trauma" component={MentalHealthTraumaHub} />
      <Route path="/santa-kindness" component={SantaKindnessHub} />
      <Route path="/travel-recreation" component={TravelRecreationHub} />
      <Route path="/wandering-safety" component={WanderingSafetyHub} />
      <Route path="/communication-accessibility" component={CommunicationAccessibilityHub} />
      <Route path="/brain-health" component={BrainHealthHub} />
      <Route path="/kinship-care" component={KinshipCareHub} />
      <Route path="/emotional-sensory-support" component={EmotionalSensorySupportHub} />
      <Route path="/community-participation" component={CommunityParticipation} />
      <Route path="/conditions" component={ConditionsPage} />
      <Route path="/parents/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/caregivers/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/funding/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/education/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/self-advocates/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/housing/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/foster-care/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/dentistry/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/advocates/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/technology/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/medical-tourism/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/mens-health/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/womens-health/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/volunteers/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/history/partner-with-us" component={HubPartnerWithUs} />
      <Route path="/dentistry" component={DentistryPage} />
      <Route path="/gardening" component={Gardening} />
      <Route path="/petiton_for_dental_care" component={DentalAccessPetition} />
      <Route path="/embed/dental-access-petition" component={DentalAccessPetitionEmbed} />
      <Route path="/foster-care" component={FosterCarePage} />
      <Route path="/advocates" component={AdvocatesPage} />
      <Route path="/caregivers" component={CaregiversPage} />
      <Route path="/parents" component={ParentsPage} />
      <Route path="/volunteers" component={VolunteersPage} />
      <Route path="/veterans/directory/submit" component={VeteransDirectorySubmission} />
      <Route path="/veterans/partner-with-us" component={VeteransPartnerWithUs} />
      <Route path="/veterans/ai-transition/academy/:moduleId">{({ moduleId }) => <VeteransAcademyLesson key={moduleId} moduleId={moduleId} />}</Route>
      <Route path="/veterans/ai-transition/academy" component={VeteransAcademyOverview} />
      <Route path="/veterans/ai-transition" component={VeteransAITransition} />
      <Route path="/veterans" component={VeteransPage} />
      <Route path="/self-advocates" component={SelfAdvocatesPage} />
      <Route path="/technology" component={TechnologyPage} />
      <Route path="/resources" component={ResourcesPage} />
      <Route path="/resource-standards" component={ResourceSelectionStandards} />
      <Route path="/resource-concerns" component={ResourceConcerns} />
      <Route path="/shop" component={MerchandisePage} />
      <Route path="/history" component={HistoryHub} />
      <Route path="/history/what-was-9-11" component={History911} />
      <Route path="/podcasts" component={PodcastLibrary} />
      <Route path="/podcasts/submit" component={PodcastSubmit} />
      <Route path="/podcasts/:slug" component={PodcastShowDetail} />
      <Route path="/podcasts/:showSlug/episodes/:episodeSlug" component={PodcastEpisodePage} />
      <Route path="/newsletter/confirm" component={NewsletterConfirm} />
      <Route path="/signup/confirm" component={MemberSignupConfirm} />
      <Route path="/signup" component={MemberSignup} />
      <Route path="/tools/care-information-sheet" component={CareInformationSheet} />
      <Route path="/tools/care-team-question-builder" component={CareTeamQuestionBuilder} />
      <Route path="/tools/medication-change-tracker" component={CaregiverMedicationTracker} />
      <Route path="/caregivers/plan/sharing" component={CaregiverPlanSharing} />
      <Route path="/caregivers/plan/shared/:token" component={SharedCaregiverPlan} />
      <Route path="/crisis"><RedirectTo to="/crisis-support" /></Route>
      <Route path="/crisis-support" component={CommunityCrisisGuides} />
      <Route path="/crisis/report-abuse-neglect" component={ReportAbuseNeglect} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/about/one-pager/:audience" component={AudienceOnePager} />
      <Route path="/about/one-pager" component={AbilityVillageOnePager} />
      <Route path="/list-your-practice" component={ListYourPracticePage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/magazine/across-the-miles" component={AcrossTheMiles} />
      <Route path="/magazine" component={AbilityVillageMagazine} />
      <Route path="/account" component={AccountPage} />
      <Route path="/give" component={GivePage} />
      <Route path="/give/build-the-village" component={GivePage} />
      <Route path="/give/monthly" component={GivePage} />
      <Route path="/give/fundraise" component={GivePage} />
      <Route path="/give/tribute" component={GivePage} />
      <Route path="/give/corporate" component={GivePage} />
      <Route path="/give/impact" component={GivePage} />
      <Route path="/give/village-wall" component={GivePage} />
      <Route path="/admin" component={AdminDashboardPage} />
      <Route path="/admin/petition-supporters" component={AdminPetitionSupporters} />
      <Route path="/admin/veterans-directory" component={AdminVeteransDirectory} />
      <Route path="/admin/dental-candidates/new-york" component={AdminNewYorkDentalCandidates} />
      <Route path="/admin/fundraising" component={AdminFundraising} />
      <Route path="/admin/integrations/outrank" component={AdminOutrankIntegration} />
      <Route path="/admin/migration-audit" component={AdminMigrationAudit} />
      <Route path="/admin/canada-coverage" component={AdminCanadaCoverage} />
      <Route path="/admin/directory-coverage" component={AdminDirectoryCoverage} />
      <Route path="/admin/directory-source-review" component={AdminDirectoryProvenance} />
      <Route path="/admin/crash-telemetry" component={AdminCrashTelemetry} />
      <Route path="/admin/site-notifications" component={AdminSiteNotifications} />
      <Route path="/admin/one-pager-insights" component={AdminOnePagerInsights} />
      <Route path="/admin/one-pager-leads" component={AdminOnePagerLeads} />
      <Route path="/admin/hub-task-insights" component={AdminHubTaskInsights} />
      <Route path="/admin/page-interest" component={AdminPageInterest} />
      <Route path="/admin/member-signups" component={AdminMemberSignupRequests} />
      <Route path="/admin/approvals" component={AdminApprovals} />
      <Route path="/admin/migration-submissions" component={AdminMigrationSubmissions} />
      <Route path="/admin/blog" component={AdminBlogPage} />
      <Route path="/admin/podcasts" component={AdminPodcasts} />
      <Route path="/admin/podcasts/episodes" component={AdminPodcastEpisodes} />
      <Route path="/admin/podcasts/artwork" component={AdminPodcastArtwork} />
      <Route path="/admin/cms" component={CMSWorkspacePage} />
      <Route path="/editors" component={CMSWorkspacePage} />
      <Route path="/editors/articles" component={AdminBlogPage} />
      <Route path="/editors/hub-pathways" component={EditorHubPathways} />
      <Route path="/editors/resource-concerns" component={EditorResourceConcerns} />
      <Route path="/editors/magazine-intake" component={EditorMagazineIntake} />
      <Route path="/editors/dental-access" component={EditorDentalAccessCampaign} />
      <Route path="/cms-preview/:id" component={CMSPreviewPage} />
      <Route path="/claim-listing" component={ClaimListingPage} />
      <Route path="/claim-listing/:id" component={ClaimListingPage} />
      <Route path="/my-listing" component={MyListingPage} />
      <Route path="/events" component={EventsCalendarPage} />
      <Route path="/conferences"><RedirectTo to="/events" /></Route>
      <Route path="/events/submit" component={EventSubmitPage} />
      <Route path="/events/:id" component={EventDetailPage} />
      <Route path="/future-care-plan" component={FutureCarePage} />
      <Route path="/future-care-plan/assessment" component={FutureCareAssessmentPage} />
      <Route path="/future-care-plan/start" component={FutureCareStartPage} />
      <Route path="/future-care-plan/circle" component={FutureCareCirclePage} />
      <Route path="/future-care-plan/navigator" component={FutureCareNavigatorPage} />
      <Route path="/future-care-plan/dashboard" component={FutureCareDashboardPage} />
      <Route path="/future-care-plan/track" component={FutureCareTrackerPage} />
      <Route path="/grants" component={GrantsPage} />
      <Route path="/planning-ahead" component={AfterParentDiesPage} />
      <Route path="/after-parent-dies"><RedirectTo to="/planning-ahead" /></Route>
      <Route path="/future-planning" component={FuturePlanningPage} />
      <Route path="/letter-of-intent" component={LetterOfIntentPage} />
      <Route path="/professionals" component={ProfessionalsPage} />
      <Route path="/crisis-playbook" component={CrisisPlaybookPage} />
      <Route path="/critical-incident-report"><RedirectTo to="/crisis/report-abuse-neglect" /></Route>
      <Route path="/financial-benefits" component={FinancialBenefitsPage} />
      <Route path="/iep" component={IEPGuidePage} />
      <Route path="/support-groups" component={SupportGroupsPage} />
      <Route path="/playbooks" component={PlaybooksPage} />
      <Route path="/playbooks/early-intervention" component={PlaybookEarlyInterventionPage} />
      <Route path="/playbooks/school-age" component={PlaybookSchoolAgePage} />
      <Route path="/playbooks/transition" component={PlaybookTransitionPage} />
      <Route path="/playbooks/adult" component={PlaybookAdultPage} />
      <Route path="/playbooks/senior" component={PlaybookSeniorPage} />
      <Route path="/feature-requests" component={FeatureRequestsPage} />
      <Route path="/get-involved" component={GetInvolvedPage} />
      <Route path="/start-with-your-situation" component={StartWithYourSituation} />
      <Route path="/guides/getting-started">{() => <AbilityVillageResourceGuide guideKey="start-here" />}</Route>
      <Route path="/guides/using-ability-village">{() => <AbilityVillageResourceGuide guideKey="how-to-use" />}</Route>
      <Route path="/advocates/legal-navigator">{() => <AbilityVillageResourceGuide guideKey="legal-advocacy" />}</Route>
      <Route path="/guides/taxes-credits-records">{() => <AbilityVillageResourceGuide guideKey="taxes" />}</Route>
      <Route path="/guides/communication-choices">{() => <AbilityVillageResourceGuide guideKey="communication" />}</Route>
      <Route path="/guides/community-health-centers">{() => <AbilityVillageResourceGuide guideKey="community-health-centers" />}</Route>
      <Route path="/employment/readiness">{() => <AbilityVillageResourceGuide guideKey="readiness" />}</Route>
      <Route path="/guides/international-rights">{() => <AbilityVillageResourceGuide guideKey="international-rights-benefits" />}</Route>
      <Route path="/start-here"><RedirectTo to="/guides/getting-started" /></Route>
      <Route path="/how-to-use"><RedirectTo to="/guides/using-ability-village" /></Route>
      <Route path="/legal-advocacy"><RedirectTo to="/advocates/legal-navigator" /></Route>
      <Route path="/law"><RedirectTo to="/advocates/legal-navigator" /></Route>
      <Route path="/taxes"><RedirectTo to="/guides/taxes-credits-records" /></Route>
      <Route path="/communication-choices"><RedirectTo to="/guides/communication-choices" /></Route>
      <Route path="/spelling-typing-to-communicate"><RedirectTo to="/guides/communication-choices" /></Route>
      <Route path="/behavioral-assessments"><RedirectTo to="/education/evaluations-assessments" /></Route>
      <Route path="/government-reps"><RedirectTo to="/advocates/find-representatives" /></Route>
      <Route path="/top-50-goals"><RedirectTo to="/parents/top-50-goals" /></Route>
      <Route path="/community-health-centers"><RedirectTo to="/guides/community-health-centers" /></Route>
      <Route path="/readiness"><RedirectTo to="/employment/readiness" /></Route>
      <Route path="/international-rights-benefits"><RedirectTo to="/guides/international-rights" /></Route>
      <Route path="/business-directory"><RedirectTo to="/employment" /></Route>
      <Route path="/store"><RedirectTo to="/shop" /></Route>
      <Route path="/donate"><RedirectTo to="/sponsors" /></Route>
      <Route path="/sponsor"><RedirectTo to="/sponsors" /></Route>
      <Route path="/register"><RedirectTo to="/account" /></Route>
      <Route path="/professionals/:specialty">{({ specialty }) => <RedirectTo to={`/directory?type=Professional&specialty=${encodeURIComponent(specialty.replaceAll("-", " "))}`} />}</Route>
      <Route path="/organization/:slug">{({ slug }) => <RedirectTo to={`/directory?q=${encodeURIComponent(slug.replaceAll("-", " "))}`} />}</Route>
      <Route path="/condition/:slug/directory/:type">{({ slug, type }) => <RedirectTo to={`/directory?condition=${encodeURIComponent(slug.replaceAll("-", " "))}&type=${encodeURIComponent(type)}`} />}</Route>
      <Route path="/health/mens"><RedirectTo to="/mens-health" /></Route>
      <Route path="/mens-health" component={MensHealthHub} />
      <Route path="/tools/appointment-preparation" component={AppointmentPreparation} />
      <Route path="/health/womens"><RedirectTo to="/womens-health" /></Route>
      <Route path="/womens-health/postpartum-checklist" component={PostpartumSupportChecklist} />
      <Route path="/womens-health/postpartum" component={PostpartumSupport} />
      <Route path="/womens-health" component={WomensHealthHub} />
      {/* Veterans Resource Hub sub-pages */}
      <Route path="/veterans/mental-health" component={VeteransMentalHealth} />
      <Route path="/veterans/benefits" component={VeteransBenefits} />
      <Route path="/veterans/housing" component={VeteransHousing} />
      <Route path="/veterans/transportation" component={VeteransTransportation} />
      <Route path="/veterans/employment" component={VeteransEmployment} />
      <Route path="/veterans/legal" component={VeteransLegal} />
      <Route path="/veterans/women" component={VeteransWomen} />
      <Route path="/veterans/caregivers" component={VeteransCaregivers} />
      <Route path="/veterans/international" component={VeteransInternational} />
      <Route path="/veterans/resource-pack" component={VeteransResourcePack} />
      <Route path="/veterans/crisis-situations" component={VeteransCrisisSituations} />
      <Route path="/veterans/benefits-back-pay" component={VeteransBenefitsBackPay} />
      <Route path="/veterans/before-discharge" component={() => <VeteransTransitionGuide slug="before-discharge" />} />
      <Route path="/veterans/after-discharge" component={() => <VeteransTransitionGuide slug="after-discharge" />} />
      <Route path="/veterans/dd214" component={() => <VeteransTransitionGuide slug="dd214" />} />
      <Route path="/veterans/first-va-claim" component={() => <VeteransTransitionGuide slug="first-va-claim" />} />
      <Route path="/veterans/va-healthcare" component={() => <VeteransTransitionGuide slug="va-healthcare" />} />
      <Route path="/veterans/benefits-review" component={() => <VeteransTransitionGuide slug="benefits-review" />} />
      <Route path="/veterans/state-benefits" component={VeteransStateBenefitsNavigator} />
      <Route path="/veterans/civilian-transition" component={VeteransCivilianTransitionLibrary} />
      <Route path="/veterans/civilian-transition/:slug">{({ slug }) => <VeteransCivilianTransitionGuide slug={slug} />}</Route>
      <Route path="/veterans/family-reintegration" component={VeteransFamilyReintegrationLibrary} />
      <Route path="/veterans/family-reintegration/:slug">{({ slug }) => <VeteransFamilyReintegrationGuide slug={slug} />}</Route>
      <Route path="/veterans/everyday-support" component={VeteransExtendedSupportLibrary} />
      <Route path="/veterans/everyday-support/:slug" component={VeteransExtendedSupportGuide} />
      <Route path="/:hub/crisis-support" component={HubCrisisSupport} />
      <Route path="/:hub/crisis-situations" component={HubCrisisSupport} />
      {/* Foster Care Resource Hub sub-pages */}
      <Route path="/foster-care/parents" component={FosterParents} />
      <Route path="/foster-care/children-with-disabilities"><RedirectTo to="/foster-care/children-disabilities" /></Route>
      <Route path="/foster-care/children-disabilities" component={FosterChildrenDisabilities} />
      <Route path="/foster-care/financial" component={FosterCareFinancial} />
      <Route path="/foster-care/transition" component={FosterCareTransition} />
      <Route path="/foster-care/legal" component={FosterCareLegal} />
      <Route path="/foster-care/adoption" component={FosterCareAdoption} />
      <Route path="/foster-care/agencies" component={FosterCareAgencies} />
      <Route path="/foster-care/international" component={FosterCareInternational} />
      {/* Parents Resource Hub sub-pages */}
      <Route path="/foster-care/support" component={FosterCareSupport} />
      <Route path="/foster-care/trauma" component={FosterCareTrauma} />
      <Route path="/foster-care/mental-health" component={FosterCareMentalHealth} />
      <Route path="/foster-care/resource-pack" component={FosterCareResourcePack} />
      <Route path="/parents/newly-diagnosed" component={ParentsNewlyDiagnosed} />
      <Route path="/parents/school-rights" component={ParentsSchoolRights} />
      <Route path="/parents/therapy" component={ParentsTherapy} />
      <Route path="/parents/financial" component={ParentsFinancial} />
      <Route path="/parents/emotional" component={ParentsEmotional} />
      <Route path="/parents/siblings" component={ParentsSiblings} />
      <Route path="/parents/single-parents" component={ParentsSingleParents} />
      <Route path="/parents/international" component={ParentsInternational} />
      <Route path="/parents/resource-pack" component={ParentsResourcePack} />
      <Route path="/parents/top-50-goals" component={TopFiftyGoals} />
      <Route path="/parents/stories" component={Stories} />
      {/* Caregivers Resource Hub sub-pages */}
      <Route path="/caregivers/family" component={CaregiversFamily} />
      <Route path="/caregivers/professional" component={CaregiversProfessional} />
      <Route path="/caregivers/burnout" component={CaregiversBurnout} />
      <Route path="/caregivers/respite" component={CaregiversRespite} />
      <Route path="/caregivers/legal-financial" component={CaregiversLegalFinancial} />
      <Route path="/caregivers/paid-programs" component={CaregiversPaidPrograms} />
      <Route path="/caregivers/end-of-life" component={CaregiversEndOfLife} />
      <Route path="/caregivers/international" component={CaregiversInternational} />
      <Route path="/caregivers/resource-pack" component={CaregiversResourcePack} />
      {/* Self-Advocates Resource Hub sub-pages */}
      <Route path="/self-advocates/rights" component={SelfAdvocatesRights} />
      <Route path="/self-advocates/employment" component={SelfAdvocatesEmployment} />
      <Route path="/self-advocates/housing" component={SelfAdvocatesHousing} />
      <Route path="/self-advocates/healthcare" component={SelfAdvocatesHealthcare} />
      <Route path="/self-advocates/voting" component={SelfAdvocatesVoting} />
      <Route path="/self-advocates/college" component={SelfAdvocatesCollege} />
      <Route path="/self-advocates/international" component={SelfAdvocatesInternational} />
      {/* Advocates & Legal Resource Hub sub-pages */}
      <Route path="/advocates/iep" component={AdvocatesIEP} />
      <Route path="/advocates/ada" component={AdvocatesADA} />
      <Route path="/advocates/employment" component={AdvocatesEmployment} />
      <Route path="/advocates/housing" component={AdvocatesHousing} />
      <Route path="/advocates/legal-aid" component={AdvocatesLegalAid} />
      <Route path="/advocates/international" component={AdvocatesInternational} />
      <Route path="/advocates/legal-rights-resources" component={LegalRightsResources} />
      <Route path="/advocates/find-representatives" component={FindRepresentatives} />
      {/* Housing Resource Hub */}
      <Route path="/housing" component={HousingHub} />
      <Route path="/tools/housing-comparison-planner" component={HousingComparisonPlanner} />
      <Route path="/housing/section-8" component={HousingSection8} />
      <Route path="/housing/supported-living" component={HousingSupportedLiving} />
      <Route path="/housing/group-homes" component={HousingGroupHomes} />
      <Route path="/housing/aging-out" component={HousingAgingOut} />
      <Route path="/housing/veterans" component={HousingVeterans} />
      <Route path="/housing/senior" component={HousingSenior} />
      <Route path="/housing/modifications" component={HousingModifications} />
      <Route path="/find-help" component={FindHelp} />
      <Route path="/sponsors" component={Sponsors} />
      <Route path="/admin/sponsorships" component={AdminSponsorships} />
      <Route path="/admin/analytics/hub-description-experiment" component={AdminHubDescriptionExperiment} />
      <Route path="/medical-tourism" component={MedicalTourismPage} />
      <Route path="/employment" component={Employment} />
      <Route path="/business-directory">{() => { if (typeof window !== "undefined") window.location.replace("/employment"); return null; }}</Route>
      <Route path="/store">{() => { if (typeof window !== "undefined") window.location.replace("/shop"); return null; }}</Route>
      <Route path="/housing/international" component={HousingInternational} />
      {/* Funding & Grants Resource Hub */}
      <Route path="/funding" component={FundingHub} />
      <Route path="/tools/funding-pathway-finder" component={FundingPathwayFinder} />
      <Route path="/tools/funding-meeting-checklist" component={FundingMeetingChecklist} />
      <Route path="/tools/education-planning-template" component={EducationPlanningTemplate} />
      <Route path="/tools/assistive-technology-needs-guide" component={AssistiveTechnologyNeedsGuide} />
      <Route path="/tools/my-life-plan" component={MyLifePlanOrganizer} />
      <Route path="/tools/caregiver-respite-planner" component={CaregiverRespitePlanner} />
      <Route path="/tools/foster-care-transition-plan" component={FosterCareTransitionPlanner} />
      <Route path="/funding/federal" component={FundingFederal} />
      <Route path="/funding/states" component={FundingStates} />
      <Route path="/funding/waivers" component={FundingWaivers} />
      <Route path="/funding/able-trusts" component={FundingAbleTrusts} />
      <Route path="/funding/grants" component={FundingGrants} />
      <Route path="/funding/canada" component={FundingCanada} />
      <Route path="/guides/canada-benefits" component={CanadaBenefitsPathways} />
      <Route path="/funding/uk-europe" component={FundingUKEurope} />
      <Route path="/funding/international" component={FundingInternational} />
      {/* Education Resource Hub */}
      <Route path="/education" component={EducationHub} />
      <Route path="/education/early-intervention" component={EducationEarlyIntervention} />
      <Route path="/education/iep" component={EducationIEP} />
      <Route path="/education/504" component={Education504} />
      <Route path="/education/college" component={EducationCollege} />
      <Route path="/education/vocational" component={EducationVocational} />
      <Route path="/education/homeschooling" component={EducationHomeschooling} />
      <Route path="/education/international" component={EducationInternational} />
      <Route path="/education/evaluations-assessments" component={EvaluationsAssessments} />
      {/* Assistive Technology Resource Hub sub-pages */}
      <Route path="/technology/aac" component={TechAAC} />
      <Route path="/technology/hearing" component={TechHearing} />
      <Route path="/technology/funding" component={TechFunding} />
      <Route path="/technology/apps" component={TechApps} />
      <Route path="/technology/vision" component={TechVisionPage} />
      <Route path="/technology/mobility" component={TechMobilityPage} />
      <Route path="/technology/schools" component={TechSchools} />
      <Route path="/tools/speech-progress-tracker" component={SpeechTrackerLanding} />
      <Route path="/tools/speech-progress-tracker/audio-privacy" component={SpeechTrackerAudioPrivacy} />
      <Route path="/tools/speech-progress-tracker/consent-acknowledgment" component={SpeechTrackerConsentAcknowledgment} />
      <Route path="/tools/speech-progress-tracker/dashboard" component={SpeechTrackerDashboard} />
      <Route path="/tools/speech-progress-tracker/person/:personId/track" component={SpeechTrackerSession} />
      <Route path="/tools/speech-progress-tracker/person/:personId/review/:sessionId" component={SpeechTrackerReview} />
      <Route path="/tools/speech-progress-tracker/person/:personId/progress" component={SpeechTrackerProgress} />
      <Route path="/tools/speech-progress-tracker/person/:personId/practice" component={SpeechTrackerPractice} />
      <Route path="/tools/speech-progress-tracker/person/:personId/words" component={SpeechTrackerWords} />
      <Route path="/tools/speech-progress-tracker/person/:personId/export" component={SpeechTrackerExport} />
      <Route path="/tools/speech-progress-tracker/person/:personId/picture-naming/session" component={PictureNamingSession} />
      <Route path="/tools/speech-progress-tracker/person/:personId/picture-naming" component={PictureNamingSetup} />
      <Route path="/tools/speech-progress-tracker/person/:personId" component={SpeechTrackerPersonHub} />
      <Route path="/tools/speech-progress-tracker/invite/:token" component={SpeechTrackerAcceptInvite} />
      <Route path="/tools/speech-progress-tracker/share/:token" component={SpeechTrackerSharedView} />
      <Route path="/conditions/:slug" component={ConditionDetailPage} />
      <Route path="/condition/:slug">{({ slug }) => <RedirectTo to={`/conditions/${slug}`} />}</Route>
      <Route path="/conditions/:slug/resource-pack" component={ConditionResourcePackPage} />
      <Route path="/flyer" component={FlyerPage} />
      <Route path="/es" component={SpanishHubPage} />
      <Route path="/iep-analyzer" component={IEPAnalyzerPage} />
      <Route path="/benefits-calculator" component={BenefitsCalculatorPage} />
      <Route path="/iep-prep" component={IEPPrepWizardPage} />
      <Route path="/transition-timeline" component={TransitionTimelinePage} />
      <Route path="/compare" component={ConditionComparePage} />
      <Route path="/toolkit" component={ToolkitPage} />
      <Route path="/community/ask" component={CommunityAskPage} />
      <Route path="/self-advocates/resource-pack" component={SelfAdvocatesResourcePackPage} />
      <Route path="/advocates/resource-pack" component={AdvocatesResourcePackPage} />
      <Route path="/technology/resource-pack" component={TechResourcePackPage} />
      <Route path="/housing/resource-pack" component={HousingResourcePackPage} />
      <Route path="/education/resource-pack" component={EducationResourcePackPage} />
      <Route path="/education/school-options-guide" component={SchoolOptionsGuide} />
      <Route path="/education/school-questions-checklist" component={SchoolQuestionsChecklist} />
      <Route path="/education/school-safety-emergency-guide" component={SchoolSafetyEmergencyGuide} />
          <Route path="/education/therapist-questions-checklist" component={TherapistQuestionsChecklist} />
          <Route path="/education/therapist-questions-checklist/export" component={TherapistComparisonExport} />
          <Route path="/housing/provider-checklist" component={HousingProviderChecklist} />
      <Route path="/resources/parent-library" component={ParentResourceLibraryPage} />
      <Route path="/about/fact-sheet" component={FactSheetPage} />
      <Route path="/benefits-guide" component={DisabilityBenefitsGuidePage} />
      <Route path="/benefits/appeal-readiness" component={BenefitsAppealReadiness} />
      <Route path="/caregivers/benefits-guide" component={CaregiverBenefitsGuidePage} />
      <Route path="/veterans/benefits-guide" component={VeteransBenefitsGuidePage} />
      <Route path="/guides/medical-vs-educational-disability" component={MedicalVsEducationalDisability} />
      <Route path="/guides/puberty-support" component={PubertySupportGuide} />
      <Route path="/dentistry/sensory-friendly" component={DentrySensoryFriendlyPage} />
      <Route path="/dentistry/sedation" component={DentrySedationPage} />
      <Route path="/dentistry/oral-health" component={DentryOralHealthPage} />
      <Route path="/dentistry/insurance" component={DentryInsurancePage} />
      <Route path="/dentistry/international" component={DentryInternationalPage} />
      <Route path="/dentistry/resource-pack" component={DentistryResourcePackPage} />
      <Route path="/dentistry/new-york" component={NewYorkDentalWorkbookPage} />
      <Route path="/:slug" component={CMSPublicPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <GeoProvider>
          <BookmarksProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
              <ScrollToTop />
              <CanonicalRoute />
              <PublicPageInterestTracker />
              <SiteOverlays />
            </TooltipProvider>
          </BookmarksProvider>
        </GeoProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
