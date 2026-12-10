import { lazy, Suspense, type ComponentType } from "react";
import { Link } from "wouter";
import FaqList from "@/components/FaqList";
import { FULL_FAQ_LOADERS } from "@/data/conditionFaqs";

type Props = { conditionName: string };
const cache = new Map<string, ComponentType<Props>>();

function faqFor(slug: string): ComponentType<Props> {
  let component = cache.get(slug);
  if (!component) {
    component = lazy(() => FULL_FAQ_LOADERS[slug]().then(module => ({
      default: ({ conditionName }: Props) => (
        <div>
          <FaqList id="condition-faq" title={`Frequently asked questions about ${conditionName}`} categories={module.FAQ} />
          <p className="mt-3 text-sm text-gray-600">More questions? See the <Link href="/faq" className="font-semibold text-teal-800 underline">general disability and special needs FAQ</Link>.</p>
        </div>
      ),
    })));
    cache.set(slug, component);
  }
  return component;
}

export default function ConditionFullFaq({ slug, conditionName }: { slug: string; conditionName: string }) {
  const Faq = faqFor(slug);
  return <Suspense fallback={null}><Faq conditionName={conditionName} /></Suspense>;
}
