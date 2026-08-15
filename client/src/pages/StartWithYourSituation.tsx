import SEO from "@/components/SEO";
import PageLayout from "@/components/PageLayout";
import StartWithSituation from "@/components/StartWithSituation";

export default function StartWithYourSituation() {
  return (
    <PageLayout title="Start With Your Situation" subtitle="A calm, practical way to choose your next step without needing to sort through every resource first." section="resources" badge="Guided support" heroColor="oklch(0.48 0.12 192)" accentColor="oklch(0.48 0.12 192)" breadcrumb={[{ label: "Start With Your Situation", href: "/start-with-your-situation" }]}>
      <SEO title="Start With Your Situation | Ability Village" description="Choose a practical starting path for a new diagnosis, school supports, benefits, caregiving, advocacy, future planning, or urgent support." url="/start-with-your-situation" breadcrumbs={[{ name: "Home", url: "/" }, { name: "Resources", url: "/resources" }, { name: "Start With Your Situation", url: "/start-with-your-situation" }]} />
      <div className="container max-w-6xl py-10"><StartWithSituation /></div>
    </PageLayout>
  );
}
