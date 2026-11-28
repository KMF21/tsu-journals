import type { Metadata } from "next";

import { WhyPublish } from "@/components/home/WhyPublish";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { RichText } from "@/components/ui/RichText";
import { resolveSettings } from "@/lib/site";
import { getPage, getSiteSettings } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about");
  return {
    title: page?.seo?.metaTitle || page?.title || "About TSU Journals",
    description:
      page?.seo?.metaDescription ||
      "TSU Journals is the open-access publishing platform for the departmental journals of Taraba State University, Jalingo.",
  };
}

export default async function AboutPage() {
  const [page, settings] = await Promise.all([getPage("about"), getSiteSettings()]);
  const resolved = resolveSettings(settings);

  return (
    <>
      <PageTitleBand
        title={page?.title || "About TSU Journals"}
        intro={page?.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <section className="container-page py-14">
        <div className="mx-auto max-w-3xl rounded-(--radius-card) bg-white p-8 shadow-(--shadow-soft) md:p-12">
          {page?.body?.length ? (
            <RichText value={page.body} />
          ) : (
            <div className="space-y-4 font-serif text-[1.075rem] leading-[1.8]">
              <p>
                TSU Journals is the open-access publishing platform for the departmental journals of{" "}
                {resolved.universityName}. It gives every department a professional, credible home for its journal,
                with its own identity, editorial board, policies and archive.
              </p>
              <p>
                All articles are free to read, download and cite. Article pages are built to international standards
                for discoverability, so research published at Taraba State University can be found by scholars around
                the world.
              </p>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/journals">Browse Journals</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </section>
      <WhyPublish items={resolved.whyPublish} />
    </>
  );
}
