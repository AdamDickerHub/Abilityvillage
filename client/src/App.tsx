import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { GeoProvider } from "./contexts/GeoContext";
import { BookmarksProvider } from "./contexts/BookmarksContext";
import ConditionDetailPage from "./pages/ConditionDetail";
import Home from "./pages/Home";
import DirectoryPage from "./pages/Directory";
import DentistryPage from "./pages/Dentistry";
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
import CrisisPage from "./pages/Crisis";
import ContactPage from "./pages/Contact";
import AboutPage from "./pages/About";
import ListYourPracticePage from "./pages/ListYourPractice";
import BlogPage from "./pages/Blog";
import BlogPostPage from "./pages/BlogPost";
import AccountPage from "./pages/Account";
import AdminDashboardPage from "./pages/AdminDashboard";
import AdminBlogPage from "./pages/AdminBlog";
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
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/directory" component={DirectoryPage} />
      <Route path="/conditions" component={ConditionsPage} />
      <Route path="/dentistry" component={DentistryPage} />
      <Route path="/foster-care" component={FosterCarePage} />
      <Route path="/advocates" component={AdvocatesPage} />
      <Route path="/caregivers" component={CaregiversPage} />
      <Route path="/parents" component={ParentsPage} />
      <Route path="/volunteers" component={VolunteersPage} />
      <Route path="/veterans" component={VeteransPage} />
      <Route path="/self-advocates" component={SelfAdvocatesPage} />
      <Route path="/technology" component={TechnologyPage} />
      <Route path="/resources" component={ResourcesPage} />
      <Route path="/crisis" component={CrisisPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/list-your-practice" component={ListYourPracticePage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/account" component={AccountPage} />
      <Route path="/admin" component={AdminDashboardPage} />
      <Route path="/admin/blog" component={AdminBlogPage} />
      <Route path="/claim-listing" component={ClaimListingPage} />
      <Route path="/claim-listing/:id" component={ClaimListingPage} />
      <Route path="/my-listing" component={MyListingPage} />
      <Route path="/events" component={EventsCalendarPage} />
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
      <Route path="/after-parent-dies">{() => { if (typeof window !== 'undefined') window.location.replace('/planning-ahead'); return null; }}</Route>
      <Route path="/future-planning" component={FuturePlanningPage} />
      <Route path="/letter-of-intent" component={LetterOfIntentPage} />
      <Route path="/professionals" component={ProfessionalsPage} />
      <Route path="/crisis-playbook" component={CrisisPlaybookPage} />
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
      <Route path="/tools/speech-progress-tracker" component={SpeechTrackerLanding} />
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
            </TooltipProvider>
          </BookmarksProvider>
        </GeoProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
