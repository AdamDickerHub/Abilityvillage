const Toaster = lazy(() => import("@/components/ui/sonner").then(module => ({ default: module.Toaster })));
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { lazy, Suspense, useEffect, type ComponentType } from "react";
import { getHubWebsite } from "@shared/hubWebsite";
import type { HubWebsiteContentKey } from "@shared/hubWebsiteContent";
import { getCanonicalUrl } from "@shared/canonicalUrl";
import { getRobotsPolicy } from "@shared/publicIndexingPolicy";
import ErrorBoundary from "./components/ErrorBoundary";
import PublicPageInterestTracker from "./components/PublicPageInterestTracker";
import { ThemeProvider } from "./contexts/ThemeContext";
import { GeoProvider } from "./contexts/GeoContext";
import { BookmarksProvider } from "./contexts/BookmarksContext";
const ConditionDetailPage = lazy(() => import("./pages/ConditionDetail"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const PrivacyPage = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.TermsPage })));
const AccessibilityPage = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.AccessibilityPage })));
const EditorialStandardsPage = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.EditorialStandardsPage })));
const LoginPage = lazy(() => import("./pages/AuthPages").then(m => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import("./pages/AuthPages").then(m => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() => import("./pages/AuthPages").then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import("./pages/AuthPages").then(m => ({ default: m.ResetPasswordPage })));
import Home from "./pages/Home";
const SupportHubs = lazy(() => import("./pages/SupportHubs"));
const AdditionalHub = lazy(() => import("./pages/AdditionalHub"));
const FaithHub = lazy(() => import("./pages/FaithHub"));
const FaithBeforeYouVisit = lazy(() => import("./pages/FaithBeforeYouVisit"));
const FinanceHub = lazy(() => import("./pages/FinanceHub"));
const CommunityParticipation = lazy(() => import("./pages/CommunityParticipation"));
const DirectoryPage = lazy(() => import("./pages/Directory"));
const BrandResourceCenter = lazy(() => import("./pages/BrandResourceCenter"));
const BrandGuidelines = lazy(() => import("./pages/BrandGuidelines"));
const BrandVerification = lazy(() => import("./pages/BrandVerification"));
const AdminBrandAuthorizations = lazy(() => import("./pages/AdminBrandAuthorizations"));
const ContinentDirectory = lazy(() => import("./pages/ContinentDirectory"));
const ListingDetail = lazy(() => import("./pages/ListingDetail"));
const DirectoryBrowse = lazy(() => import("./pages/DirectoryBrowse"));
const DentistryPage = lazy(() => import("./pages/Dentistry"));
const DentalAccessPetition = lazy(() => import("./pages/DentalAccessPetition"));
const DentalAccessPetitionEmbed = lazy(() => import("./pages/DentalAccessPetitionEmbed"));
const Gardening = lazy(() => import("./pages/Gardening"));
const HubPartnerWithUs = lazy(() => import("./pages/HubPartnerWithUs"));
const FosterCarePage = lazy(() => import("./pages/FosterCare"));
const AdvocatesPage = lazy(() => import("./pages/Advocates"));
const CaregiversPage = lazy(() => import("./pages/Caregivers"));
const ParentsPage = lazy(() => import("./pages/Parents"));
const VolunteersPage = lazy(() => import("./pages/Volunteers"));
const VeteransPage = lazy(() => import("./pages/Veterans"));
const SelfAdvocatesPage = lazy(() => import("./pages/SelfAdvocates"));
const TechnologyPage = lazy(() => import("./pages/Technology"));
const ConditionsPage = lazy(() => import("./pages/Conditions"));
const ResourcesPage = lazy(() => import("./pages/Resources"));
const ResourceSelectionStandards = lazy(() => import("./pages/ResourceSelectionStandards"));
const ResourceConcerns = lazy(() => import("./pages/ResourceConcerns"));
const MerchandisePage = lazy(() => import("./pages/Merchandise"));
const MedicalTourismPage = lazy(() => import("./pages/MedicalTourism"));
const HubCrisisSupport = lazy(() => import("./pages/HubCrisisSupport"));
const CommunityCrisisGuides = lazy(() => import("./pages/CommunityCrisisGuides"));
const ContactPage = lazy(() => import("./pages/Contact"));
const AboutPage = lazy(() => import("./pages/About"));
const ListYourPracticePage = lazy(() => import("./pages/ListYourPractice"));
const BlogPage = lazy(() => import("./pages/Blog"));
const BlogPostPage = lazy(() => import("./pages/BlogPost"));
const AbilityVillageMagazine = lazy(() => import("./pages/AbilityVillageMagazine"));
const AcrossTheMiles = lazy(() => import("./pages/AcrossTheMiles"));
const AccountPage = lazy(() => import("./pages/Account"));
const MemberSignupConfirm = lazy(() => import("./pages/MemberSignupConfirm"));
const GivePage = lazy(() => import("./pages/Give"));
const AdminFundraising = lazy(() => import("./pages/AdminFundraising"));
const AdminOutrankIntegration = lazy(() => import("./pages/AdminOutrankIntegration"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboard"));
const AdminCrashTelemetry = lazy(() => import("./pages/AdminCrashTelemetry"));
const AdminSiteNotifications = lazy(() => import("./pages/AdminSiteNotifications"));
const AdminOnePagerInsights = lazy(() => import("./pages/AdminOnePagerInsights"));
const AdminOnePagerLeads = lazy(() => import("./pages/AdminOnePagerLeads"));
const AdminHubTaskInsights = lazy(() => import("./pages/AdminHubTaskInsights"));
const AdminPageInterest = lazy(() => import("./pages/AdminPageInterest"));
const AdminMemberSignupRequests = lazy(() => import("./pages/AdminMemberSignupRequests"));
const AdminPetitionSupporters = lazy(() => import("./pages/AdminPetitionSupporters"));
const AdminVeteransDirectory = lazy(() => import("./pages/AdminVeteransDirectory"));
const AdminNewYorkDentalCandidates = lazy(() => import("./pages/AdminNewYorkDentalCandidates"));
const AdminBlogPage = lazy(() => import("./pages/AdminBlog"));
const EditorWorkspacePage = lazy(() => import("./pages/EditorWorkspace"));
const EditorResourceConcerns = lazy(() => import("./pages/EditorResourceConcerns"));
const EditorMagazineIntake = lazy(() => import("./pages/EditorMagazineIntake"));
const EditorDentalAccessCampaign = lazy(() => import("./pages/EditorDentalAccessCampaign"));
const EditorHubPathways = lazy(() => import("./pages/EditorHubPathways"));
const CMSWorkspacePage = lazy(() => import("./pages/CMSWorkspace"));
const CMSPublicPage = lazy(() => import("./pages/CMSPublicPage"));
const CMSPreviewPage = lazy(() => import("./pages/CMSPublicPage").then(m => ({ default: m.CMSPreviewPage })));
const ClaimListingPage = lazy(() => import("./pages/ClaimListing"));
const MyListingPage = lazy(() => import("./pages/MyListing"));
const EventsPage = lazy(() => import("./pages/Events"));
const EventsCalendarPage = lazy(() => import("./pages/EventsCalendar"));
const EventDetailPage = lazy(() => import("./pages/EventDetail"));
const EventSubmitPage = lazy(() => import("./pages/EventSubmit"));
const FutureCarePage = lazy(() => import("./pages/FutureCare"));
const FutureCareAssessmentPage = lazy(() => import("./pages/FutureCareAssessment"));
const FutureCareStartPage = lazy(() => import("./pages/FutureCareStart"));
const FutureCareCirclePage = lazy(() => import("./pages/FutureCareCircle"));
const FutureCareNavigatorPage = lazy(() => import("./pages/FutureCareNavigator"));
const FutureCareDashboardPage = lazy(() => import("./pages/FutureCareDashboard"));
const FutureCareTrackerPage = lazy(() => import("./pages/FutureCareTracker"));
const GrantsPage = lazy(() => import("./pages/Grants"));
const AfterParentDiesPage = lazy(() => import("./pages/AfterParentDies"));
const FuturePlanningPage = lazy(() => import("./pages/FuturePlanning"));
const LetterOfIntentPage = lazy(() => import("./pages/LetterOfIntent"));
const SpeechTrackerLanding = lazy(() => import("./pages/tools/SpeechTrackerLanding"));
const SpeechTrackerAudioPrivacy = lazy(() => import("./pages/tools/SpeechTrackerAudioPrivacy"));
const SpeechTrackerConsentAcknowledgment = lazy(() => import("./pages/tools/SpeechTrackerConsentAcknowledgment"));
const SpeechTrackerDashboard = lazy(() => import("./pages/tools/SpeechTrackerDashboard"));
const SpeechTrackerPersonHub = lazy(() => import("./pages/tools/SpeechTrackerPersonHub"));
const SpeechTrackerSession = lazy(() => import("./pages/tools/SpeechTrackerSession"));
const SpeechTrackerReview = lazy(() => import("./pages/tools/SpeechTrackerReview"));
const SpeechTrackerProgress = lazy(() => import("./pages/tools/SpeechTrackerProgress"));
const SpeechTrackerPractice = lazy(() => import("./pages/tools/SpeechTrackerPractice"));
const SpeechTrackerWords = lazy(() => import("./pages/tools/SpeechTrackerWords"));
const SpeechTrackerExport = lazy(() => import("./pages/tools/SpeechTrackerExport"));
const SpeechTrackerAcceptInvite = lazy(() => import("./pages/tools/SpeechTrackerAcceptInvite"));
const SpeechTrackerSharedView = lazy(() => import("./pages/tools/SpeechTrackerSharedView"));
const PictureNamingSetup = lazy(() => import("./pages/tools/PictureNamingSetup"));
const PictureNamingSession = lazy(() => import("./pages/tools/PictureNamingSession"));
const ProfessionalsPage = lazy(() => import("./pages/Professionals"));
const CrisisPlaybookPage = lazy(() => import("./pages/CrisisPlaybook"));
const FinancialBenefitsPage = lazy(() => import("./pages/FinancialBenefits"));
const IEPGuidePage = lazy(() => import("./pages/IEPGuide"));
const SupportGroupsPage = lazy(() => import("./pages/SupportGroups"));
const PlaybooksPage = lazy(() => import("./pages/Playbooks"));
const PlaybookEarlyInterventionPage = lazy(() => import("./pages/PlaybookEarlyIntervention"));
const PlaybookSchoolAgePage = lazy(() => import("./pages/PlaybookSchoolAge"));
const PlaybookTransitionPage = lazy(() => import("./pages/PlaybookTransition"));
const PlaybookAdultPage = lazy(() => import("./pages/PlaybookAdult"));
const PlaybookSeniorPage = lazy(() => import("./pages/PlaybookSenior"));
const FeatureRequestsPage = lazy(() => import("./pages/FeatureRequests"));
const GetInvolvedPage = lazy(() => import("./pages/GetInvolved"));
const AbilityVillageResourceGuide = lazy(() => import("./pages/OriginalSiteMigrationGuides").then(m => ({ default: m.AbilityVillageResourceGuide })));
const MensHealthHub = lazy(() => import("./pages/HealthHubs").then(m => ({ default: m.MensHealthHub })));
const WomensHealthHub = lazy(() => import("./pages/HealthHubs").then(m => ({ default: m.WomensHealthHub })));
const PostpartumSupport = lazy(() => import("./pages/womens/PostpartumSupport"));
const PostpartumSupportChecklist = lazy(() => import("./pages/womens/PostpartumSupportChecklist"));
const AdminMigrationAudit = lazy(() => import("./pages/AdminMigrationAudit"));
const AdminCanadaCoverage = lazy(() => import("./pages/AdminCanadaCoverage"));
const AdminDirectoryCoverage = lazy(() => import("./pages/AdminDirectoryCoverage"));
const AdminDirectoryProvenance = lazy(() => import("./pages/AdminDirectoryProvenance"));
const CanadaBenefitsPathways = lazy(() => import("./pages/CanadaBenefitsPathways"));
const AdminApprovals = lazy(() => import("./pages/AdminApprovals"));
const ReportAbuseNeglect = lazy(() => import("./pages/crisis/ReportAbuseNeglect"));
const TopFiftyGoals = lazy(() => import("./pages/parents/TopFiftyGoals"));
const FindRepresentatives = lazy(() => import("./pages/advocates/FindRepresentatives"));
const EvaluationsAssessments = lazy(() => import("./pages/education/EvaluationsAssessments"));
const Stories = lazy(() => import("./pages/parents/Stories"));
const ShareYourStory = lazy(() => import("./pages/ShareYourStory"));
const WithdrawStory = lazy(() => import("./pages/WithdrawStory"));
const AdminStoryStudio = lazy(() => import("./pages/AdminStoryStudio"));
const Employment = lazy(() => import("./pages/Employment"));
const AdminMigrationSubmissions = lazy(() => import("./pages/AdminMigrationSubmissions"));
const StartWithYourSituation = lazy(() => import("./pages/StartWithYourSituation"));
const AppointmentPreparation = lazy(() => import("./pages/tools/AppointmentPreparation"));
// Veterans Resource Hub sub-pages
const VeteransMentalHealth = lazy(() => import("./pages/veterans/VeteransMentalHealth"));
const VeteransBenefits = lazy(() => import("./pages/veterans/VeteransBenefits"));
const VeteransHousing = lazy(() => import("./pages/veterans/VeteransHousing"));
const VeteransAITransition = lazy(() => import("./pages/veterans/VeteransAITransition"));
const VeteransEntrepreneurship = lazy(() => import("./pages/veterans/VeteransEntrepreneurship"));
const VeteransAcademyOverview = lazy(() => import("./pages/veterans/VeteransAcademyOverview"));
const VeteransAcademyLesson = lazy(() => import("./pages/veterans/VeteransAcademyLesson"));
const VeteransTransportation = lazy(() => import("./pages/veterans/VeteransTransportation"));
const VeteransEmployment = lazy(() => import("./pages/veterans/VeteransEmployment"));
const VeteransLegal = lazy(() => import("./pages/veterans/VeteransLegal"));
const VeteransWomen = lazy(() => import("./pages/veterans/VeteransWomen"));
const VeteransCaregivers = lazy(() => import("./pages/veterans/VeteransCaregivers"));
const VeteransInternational = lazy(() => import("./pages/veterans/VeteransInternational"));
const VeteransResourcePack = lazy(() => import("./pages/veterans/VeteransResourcePack"));
const VeteransCrisisSituations = lazy(() => import("./pages/veterans/VeteransCrisisSituations"));
const VeteransBenefitsBackPay = lazy(() => import("./pages/veterans/VeteransBenefitsBackPay"));
const VeteransTransitionGuide = lazy(() => import("./pages/veterans/VeteransTransitionGuide"));
const VeteransStateBenefitsNavigator = lazy(() => import("./pages/veterans/VeteransStateBenefitsNavigator"));
const VeteransCivilianTransitionLibrary = lazy(() => import("./pages/veterans/VeteransCivilianTransitionLibrary"));
const VeteransCivilianTransitionGuide = lazy(() => import("./pages/veterans/VeteransCivilianTransitionGuide"));
const VeteransFamilyReintegrationLibrary = lazy(() => import("./pages/veterans/VeteransFamilyReintegrationLibrary"));
const VeteransFamilyReintegrationGuide = lazy(() => import("./pages/veterans/VeteransFamilyReintegrationGuide"));
const VeteransExtendedSupportLibrary = lazy(() => import("./pages/veterans/VeteransExtendedSupportLibrary"));
const VeteransExtendedSupportGuide = lazy(() => import("./pages/veterans/VeteransExtendedSupportGuide"));
const VeteransDirectorySubmission = lazy(() => import("./pages/VeteransDirectorySubmission"));
const VeteransPartnerWithUs = lazy(() => import("./pages/veterans/VeteransPartnerWithUs"));
// Foster Care Resource Hub sub-pages
const FosterParents = lazy(() => import("./pages/foster-care/FosterParents"));
const FosterChildrenDisabilities = lazy(() => import("./pages/foster-care/FosterChildrenDisabilities"));
const FosterCareFinancial = lazy(() => import("./pages/foster-care/FosterCareFinancial"));
const FosterCareTransition = lazy(() => import("./pages/foster-care/FosterCareTransition"));
const FosterCareLegal = lazy(() => import("./pages/foster-care/FosterCareLegal"));
const FosterCareAdoption = lazy(() => import("./pages/foster-care/FosterCareAdoption"));
const FosterCareAgencies = lazy(() => import("./pages/foster-care/FosterCareAgencies"));
const FosterCareInternational = lazy(() => import("./pages/foster-care/FosterCareInternational"));
// Parents Resource Hub sub-pages
const FosterCareSupport = lazy(() => import("./pages/foster-care/FosterCareSupport"));
const FosterCareTrauma = lazy(() => import("./pages/foster-care/FosterCareTrauma"));
const FosterCareMentalHealth = lazy(() => import("./pages/foster-care/FosterCareMentalHealth"));
const FosterCareResourcePack = lazy(() => import("./pages/foster-care/FosterCareResourcePack"));
const ParentsNewlyDiagnosed = lazy(() => import("./pages/parents/ParentsNewlyDiagnosed"));
const ParentsSchoolRights = lazy(() => import("./pages/parents/ParentsSchoolRights"));
const ParentsTherapy = lazy(() => import("./pages/parents/ParentsTherapy"));
const ParentsFinancial = lazy(() => import("./pages/parents/ParentsFinancial"));
const ParentsEmotional = lazy(() => import("./pages/parents/ParentsEmotional"));
const ParentsSiblings = lazy(() => import("./pages/parents/ParentsSiblings"));
const ParentsSingleParents = lazy(() => import("./pages/parents/ParentsSingleParents"));
const ParentsInternational = lazy(() => import("./pages/parents/ParentsInternational"));
const ParentsResourcePack = lazy(() => import("./pages/parents/ParentsResourcePack"));
// Caregivers Resource Hub sub-pages
const CaregiversFamily = lazy(() => import("./pages/caregivers/CaregiversFamily"));
const CaregiversProfessional = lazy(() => import("./pages/caregivers/CaregiversProfessional"));
const CaregiversBurnout = lazy(() => import("./pages/caregivers/CaregiversBurnout"));
const CaregiversRespite = lazy(() => import("./pages/caregivers/CaregiversRespite"));
const CaregiversLegalFinancial = lazy(() => import("./pages/caregivers/CaregiversLegalFinancial"));
const CaregiversPaidPrograms = lazy(() => import("./pages/caregivers/CaregiversPaidPrograms"));
const CaregiversEndOfLife = lazy(() => import("./pages/caregivers/CaregiversEndOfLife"));
const CaregiversInternational = lazy(() => import("./pages/caregivers/CaregiversInternational"));
const CaregiversResourcePack = lazy(() => import("./pages/caregivers/CaregiversResourcePack"));
// Self-Advocates Resource Hub sub-pages
const SelfAdvocacyLearning = lazy(() => import("./pages/self-advocates/SelfAdvocacyLearning"));
const SelfAdvocacyLearningChapter = lazy(() => import("./pages/self-advocates/SelfAdvocacyLearningChapter"));
const SelfAdvocatesRights = lazy(() => import("./pages/self-advocates/SelfAdvocatesRights"));
const SelfAdvocatesEmployment = lazy(() => import("./pages/self-advocates/SelfAdvocatesEmployment"));
const SelfAdvocatesHousing = lazy(() => import("./pages/self-advocates/SelfAdvocatesHousing"));
const SelfAdvocatesHealthcare = lazy(() => import("./pages/self-advocates/SelfAdvocatesHealthcare"));
const SelfAdvocatesVoting = lazy(() => import("./pages/self-advocates/SelfAdvocatesVoting"));
const SelfAdvocatesCollege = lazy(() => import("./pages/self-advocates/SelfAdvocatesCollege"));
const SelfAdvocatesInternational = lazy(() => import("./pages/self-advocates/SelfAdvocatesInternational"));
const MyLifePlanOrganizer = lazy(() => import("./pages/MyLifePlanOrganizer"));
const CaregiverRespitePlanner = lazy(() => import("./pages/CaregiverRespitePlanner"));
const FosterCareTransitionPlanner = lazy(() => import("./pages/FosterCareTransitionPlanner"));
// Advocates & Legal Resource Hub sub-pages
const AdvocatesIEP = lazy(() => import("./pages/advocates/AdvocatesIEP"));
const AdvocatesADA = lazy(() => import("./pages/advocates/AdvocatesADA"));
const AdvocatesEmployment = lazy(() => import("./pages/advocates/AdvocatesEmployment"));
const AdvocatesHousing = lazy(() => import("./pages/advocates/AdvocatesHousing"));
const AdvocatesLegalAid = lazy(() => import("./pages/advocates/AdvocatesLegalAid"));
const AdvocatesInternational = lazy(() => import("./pages/advocates/AdvocatesInternational"));
const LegalRightsResources = lazy(() => import("./pages/advocates/LegalRightsResources"));
// Assistive Technology Resource Hub sub-pages
const TechAAC = lazy(() => import("./pages/technology/TechAAC"));
const TechHearing = lazy(() => import("./pages/technology/TechHearing"));
const TechFunding = lazy(() => import("./pages/technology/TechFunding"));
const TechApps = lazy(() => import("./pages/technology/TechApps"));
const FundingHub = lazy(() => import("./pages/FundingHub"));
const NewRoots = lazy(() => import("./pages/NewRoots"));
const FundingPathwayFinder = lazy(() => import("./pages/FundingPathwayFinder"));
const FundingMeetingChecklist = lazy(() => import("./pages/FundingMeetingChecklist"));
const EducationPlanningTemplate = lazy(() => import("./pages/EducationPlanningTemplate"));
const HousingComparisonPlanner = lazy(() => import("./pages/HousingComparisonPlanner"));
const AssistiveTechnologyNeedsGuide = lazy(() => import("./pages/AssistiveTechnologyNeedsGuide"));
const FundingFederal = lazy(() => import("./pages/funding/FundingFederal"));
const FundingStates = lazy(() => import("./pages/funding/FundingStates"));
const FundingWaivers = lazy(() => import("./pages/funding/FundingWaivers"));
const FundingAbleTrusts = lazy(() => import("./pages/funding/FundingAbleTrusts"));
const FundingGrants = lazy(() => import("./pages/funding/FundingGrants"));
const FundingCanada = lazy(() => import("./pages/funding/FundingCanada"));
const FundingUKEurope = lazy(() => import("./pages/funding/FundingUKEurope"));
const FundingInternational = lazy(() => import("./pages/funding/FundingInternational"));
const EducationHub = lazy(() => import("./pages/EducationHub"));
const EducationEarlyIntervention = lazy(() => import("./pages/education/EducationEarlyIntervention"));
const EducationIEP = lazy(() => import("./pages/education/EducationIEP"));
const Education504 = lazy(() => import("./pages/education/Education504"));
const EducationCollege = lazy(() => import("./pages/education/EducationCollege"));
const EducationVocational = lazy(() => import("./pages/education/EducationVocational"));
const EducationHomeschooling = lazy(() => import("./pages/education/EducationHomeschooling"));
const EducationInternational = lazy(() => import("./pages/education/EducationInternational"));
const HousingHub = lazy(() => import("./pages/HousingHub"));
const HousingSection8 = lazy(() => import("./pages/housing/HousingSection8"));
const HousingSupportedLiving = lazy(() => import("./pages/housing/HousingSupportedLiving"));
const HousingGroupHomes = lazy(() => import("./pages/housing/HousingGroupHomes"));
const HousingAgingOut = lazy(() => import("./pages/housing/HousingAgingOut"));
const HousingVeterans = lazy(() => import("./pages/housing/HousingVeterans"));
const HousingSenior = lazy(() => import("./pages/housing/HousingSenior"));
const HousingModifications = lazy(() => import("./pages/housing/HousingModifications"));
const FindHelp = lazy(() => import("./pages/FindHelp"));
const Sponsors = lazy(() => import("./pages/Sponsors"));
const AdminSponsorships = lazy(() => import("./pages/AdminSponsorships"));
const AdminHubDescriptionExperiment = lazy(() => import("./pages/AdminHubDescriptionExperiment"));
const HousingInternational = lazy(() => import("./pages/housing/HousingInternational"));
const TechSchools = lazy(() => import("./pages/technology/TechSchools"));
const TechVisionPage = lazy(() => import("./pages/technology/TechVision"));
const TechMobilityPage = lazy(() => import("./pages/technology/TechMobility"));
const FlyerPage = lazy(() => import("./pages/Flyer"));
import GeoDetectionToast from "./components/GeoDetectionToast";
import GlobalBackToTop from "./components/GlobalBackToTop";
import NativeFormFieldFeedback from "./components/NativeFormFieldFeedback";
const BenefitsCalculatorPage = lazy(() => import("./pages/BenefitsCalculator"));
const IEPPrepWizardPage = lazy(() => import("./pages/IEPPrepWizard"));
const TransitionTimelinePage = lazy(() => import("./pages/TransitionTimeline"));
const SpanishHubPage = lazy(() => import("./pages/SpanishHub"));
const IEPAnalyzerPage = lazy(() => import("./pages/IEPAnalyzer"));
const ConditionComparePage = lazy(() => import("./pages/ConditionCompare"));
const ToolkitPage = lazy(() => import("./pages/Toolkit"));
const CommunityAskPage = lazy(() => import("./pages/CommunityAsk"));
const ConditionResourcePackPage = lazy(() => import("./pages/ConditionResourcePack"));
const SelfAdvocatesResourcePackPage = lazy(() => import("./pages/self-advocates/SelfAdvocatesResourcePack"));
const AdvocatesResourcePackPage = lazy(() => import("./pages/advocates/AdvocatesResourcePack"));
const TechResourcePackPage = lazy(() => import("./pages/technology/TechResourcePack"));
const HousingResourcePackPage = lazy(() => import("./pages/housing/HousingResourcePack"));
const EducationResourcePackPage = lazy(() => import("./pages/education/EducationResourcePack"));
const SchoolOptionsGuide = lazy(() => import("./pages/education/SchoolOptionsGuide"));
const SchoolQuestionsChecklist = lazy(() => import("./pages/education/SchoolQuestionsChecklist"));
const SchoolSafetyEmergencyGuide = lazy(() => import("./pages/education/SchoolSafetyEmergencyGuide"));
const TherapistQuestionsChecklist = lazy(() => import("./pages/education/TherapistQuestionsChecklist"));
const TherapistComparisonExport = lazy(() => import("./pages/education/TherapistComparisonExport"));
const HousingProviderChecklist = lazy(() => import("./pages/housing/HousingProviderChecklist"));
const DentrySensoryFriendlyPage = lazy(() => import("./pages/dentistry/DentrySensoryFriendly"));
const DentrySedationPage = lazy(() => import("./pages/dentistry/DentrySedation"));
const DentryOralHealthPage = lazy(() => import("./pages/dentistry/DentryOralHealth"));
const DentryInsurancePage = lazy(() => import("./pages/dentistry/DentryInsurance"));
const DentryInternationalPage = lazy(() => import("./pages/dentistry/DentryInternational"));
const DentistryResourcePackPage = lazy(() => import("./pages/dentistry/DentistryResourcePack"));
const NewYorkDentalWorkbookPage = lazy(() => import("./pages/dentistry/NewYorkDentalWorkbook"));
const ParentResourceLibraryPage = lazy(() => import("./pages/ParentResourceLibrary"));
const FactSheetPage = lazy(() => import("./pages/FactSheet"));
const DisabilityBenefitsGuidePage = lazy(() => import("./pages/DisabilityBenefitsGuide"));
const BenefitsAppealReadiness = lazy(() => import("./pages/BenefitsAppealReadiness"));
const CaregiverBenefitsGuidePage = lazy(() => import("./pages/caregivers/CaregiverBenefitsGuide"));
const VeteransBenefitsGuidePage = lazy(() => import("./pages/veterans/VeteransBenefitsGuide"));
const MedicalVsEducationalDisability = lazy(() => import("./pages/MedicalVsEducationalDisability"));
const PubertySupportGuide = lazy(() => import("./pages/PubertySupportGuide"));
const HistoryHub = lazy(() => import("./pages/HistoryHub"));
const History911 = lazy(() => import("./pages/History911"));
const AbilityVillageOnePager = lazy(() => import("./pages/AbilityVillageOnePager"));
const AudienceOnePager = lazy(() => import("./pages/AudienceOnePager"));
const PodcastLibrary = lazy(() => import("./pages/PodcastLibrary"));
const PodcastShowDetail = lazy(() => import("./pages/PodcastLibrary").then(m => ({ default: m.PodcastShowDetail })));
const PodcastSubmit = lazy(() => import("./pages/PodcastSubmit"));
const AdminPodcasts = lazy(() => import("./pages/AdminPodcasts"));
const AdminPodcastEpisodes = lazy(() => import("./pages/AdminPodcastEpisodes"));
const AdminPodcastArtwork = lazy(() => import("./pages/AdminPodcastArtwork"));
const PodcastEpisodePage = lazy(() => import("./pages/PodcastEpisodePage"));
const NewsletterConfirm = lazy(() => import("./pages/NewsletterConfirm"));
const CareInformationSheet = lazy(() => import("./pages/CareInformationSheet"));
const CareTeamQuestionBuilder = lazy(() => import("./pages/CareTeamQuestionBuilder"));
const CaregiverMedicationTracker = lazy(() => import("./pages/CaregiverMedicationTracker"));
const CaregiverPlanSharing = lazy(() => import("./pages/CaregiverPlanSharing"));
const SharedCaregiverPlan = lazy(() => import("./pages/SharedCaregiverPlan"));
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
    <GlobalBackToTop />
  </>;
}

function CanonicalRoute() {
  const [location] = useLocation();

  useEffect(() => {
    const canonicalUrl = getCanonicalUrl(undefined, window.location.href);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
    document.querySelectorAll('link[rel="canonical"]').forEach(link => {
      if (link !== canonical) link.remove();
    });

    const ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);
    const policy = getRobotsPolicy(window.location.href);
    if (policy) {
      let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = policy;
    }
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
  faith: FaithHub,
  finance: FinanceHub,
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
      <Route path="/directory/listing/:idSlug">{({ idSlug }) => <ListingDetail idSlug={idSlug} />}</Route>
      <Route path="/directory/:slug/:state">{({ slug, state }) => <DirectoryBrowse slug={slug} state={state} />}</Route>
      <Route path="/directory/:slug">{({ slug }) => <DirectoryBrowse slug={slug} />}</Route>
      <Route path="/brand/guidelines" component={BrandGuidelines} />
      <Route path="/brand/verify/:id">{({ id }) => <BrandVerification id={id} />}</Route>
      <Route path="/brand" component={BrandResourceCenter} />
      <Route path="/admin/brand-authorizations" component={AdminBrandAuthorizations} />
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
      <Route path="/faith" component={FaithHub} />
      <Route path="/faith/before-you-visit" component={FaithBeforeYouVisit} />
      <Route path="/finance" component={FinanceHub} />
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
      <Route path="/veterans/entrepreneurship" component={VeteransEntrepreneurship} />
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
      <Route path="/signup" component={SignupPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/faq" component={FaqPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/accessibility" component={AccessibilityPage} />
      <Route path="/editorial-standards" component={EditorialStandardsPage} />
      <Route path="/forgot" component={ForgotPasswordPage} />
      <Route path="/reset" component={ResetPasswordPage} />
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
      <Route path="/admin/story-studio" component={AdminStoryStudio} />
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
      <Route path="/share-your-story/withdraw" component={WithdrawStory} />
      <Route path="/share-your-story" component={ShareYourStory} />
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
      <Route path="/self-advocates/learning" component={SelfAdvocacyLearning} />
      <Route path="/self-advocates/learning/:chapter" component={SelfAdvocacyLearningChapter} />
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
      <Route path="/404" component={NotFound} />
      <Route path="/:slug" component={CMSPublicPage} />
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
            <>
              <Suspense fallback={null}><Toaster /></Suspense>
              <Suspense fallback={<main className="container py-28" role="status" aria-live="polite"><p>Loading this page…</p></main>}><Router /></Suspense>
              <ScrollToTop />
              <CanonicalRoute />
              <PublicPageInterestTracker />
              <SiteOverlays />
            </>
          </BookmarksProvider>
        </GeoProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
