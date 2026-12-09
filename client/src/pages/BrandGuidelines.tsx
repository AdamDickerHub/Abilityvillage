import React from "react";
import { Link } from "wouter";
import { BRAND_AGREEMENT_VERSION } from "@shared/brandAuthorization";
import {
  BrandAgreement,
  BrandPage,
  BrandSealHold,
  brandCard,
  brandLink,
  brandSerif,
} from "@/components/brand/BrandUi";

export default function BrandGuidelines() {
  return (
    <BrandPage
      title="Brand usage guidelines"
      path="/brand/guidelines"
      description="Use Ability Village materials only within your approved relationship, domains and scope. Keep permission current and make verification easy to find."
    >
      <section className={brandCard} aria-labelledby="guidelines-intro">
        <h2
          id="guidelines-intro"
          className="text-2xl font-bold"
          style={brandSerif}
        >
          A clear relationship, with clear limits
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7">
          Each permission belongs to one named organization and one registered
          holder. It is revocable and nontransferable. The hosted embed is
          limited to the approved HTTPS domains and materials.
        </p>
        <p className="mt-3 max-w-3xl text-base leading-7">
          Use the approved relationship label. Logo, hub badge and Ollie
          permissions are not professional certification, clinical review,
          accreditation or an endorsement of every service. Describe sponsorship
          as sponsorship.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/brand" className={brandLink}>
            View your authorization
          </Link>
          <Link href="/contact" className={brandLink}>
            Ask about an application or change
          </Link>
        </div>
      </section>
      <section className={brandCard} aria-labelledby="agreement-heading">
        <h2
          id="agreement-heading"
          className="mb-6 text-2xl font-bold"
          style={brandSerif}
        >
          The agreement holders accept
        </h2>
        <BrandAgreement version={BRAND_AGREEMENT_VERSION} />
      </section>
      <section className={brandCard} aria-labelledby="accessible-placement">
        <h2
          id="accessible-placement"
          className="text-2xl font-bold"
          style={brandSerif}
        >
          Accessible placement and honest claims
        </h2>
        <p className="mt-4 max-w-3xl leading-7">
          Place the issued embed where its text and verification link remain
          visible. Keep readable contrast, space for the full frame on smaller
          screens, and keyboard access to the link. Retain the supplied
          description and iframe title.
        </p>
        <p className="mt-3 max-w-3xl leading-7">
          Do not crop, cover or alter the artwork. Do not use it to make
          unsupported safety, medical or service-quality claims. Ask for review
          before changing your domain, hub or usage scope.
        </p>
        <p className="mt-3 max-w-3xl leading-7">
          If permission expires, is suspended or is revoked, remove copies you
          control promptly. Hosted display can be withdrawn, but screenshots,
          offline snapshots and copies already made by others cannot be
          recalled.
        </p>
      </section>
      <BrandSealHold />
    </BrandPage>
  );
}
