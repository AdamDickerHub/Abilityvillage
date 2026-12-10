import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import FaqList from "@/components/FaqList";
import { FAQ } from "@/data/conditionFaqs/general";

const CONDITION_FAQS = [
  { label: "Autism", href: "/conditions/autism-spectrum-disorder#condition-faq" },
  { label: "ADHD", href: "/conditions/adhd#condition-faq" },
  { label: "Cerebral palsy", href: "/conditions/cerebral-palsy#condition-faq" },
  { label: "Down syndrome", href: "/conditions/down-syndrome#condition-faq" },
  { label: "Epilepsy", href: "/conditions/epilepsy#condition-faq" },
];

export default function FaqPage() {
  const total = FAQ.reduce((sum, category) => sum + category.questions.length, 0);
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Disability & Special Needs FAQ: Common Questions Answered"
        description={`Plain-language answers to ${total} common questions about special needs, disabilities, education rights, benefits, therapies and daily living.`}
        url="/faq"
        breadcrumbs={[{ name: "FAQ", url: "/faq" }]}
      />
      <Header />
      <main id="main-content" className="px-4 pb-20 pt-[112px]">
        <article className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-600"><Link href="/" className="underline underline-offset-4">Home</Link> <span aria-hidden="true">/</span> FAQ</nav>
          <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-slate-950">Disability and special needs: frequently asked questions</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">Answers to {total} questions families, caregivers and self-advocates ask most, from evaluations and school rights to benefits, therapies and everyday life.</p>
          <p className="mt-4 text-sm text-slate-700">Condition FAQs:{" "}
            {CONDITION_FAQS.map((item, index) => (
              <span key={item.href}>{index > 0 && " · "}<Link href={item.href} className="font-semibold text-teal-800 underline underline-offset-4">{item.label}</Link></span>
            ))}
          </p>
          <div className="mt-8">
            <FaqList id="faq" title="All questions by topic" categories={FAQ} />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
