import { ButtonLink } from "@/components/ui/ButtonLink";

export function CtaBand() {
  return (
    <section className="pb-20 md:pb-24">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-8 py-14 text-center md:px-16">
          <span aria-hidden className="absolute -top-20 -right-16 -z-10 size-72 rounded-full bg-white/[0.06]" />
          <span aria-hidden className="absolute -bottom-24 -left-10 -z-10 size-64 rounded-full bg-gold/[0.12]" />
          <h2 className="mx-auto max-w-2xl text-2xl text-white sm:text-3xl md:text-4xl">
            Is your department ready to publish its journal?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-white/80">
            Bring your departmental journal onto TSU Journals and give your authors a credible, open-access home for
            their research.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact" variant="solid-light">
              Contact the team
            </ButtonLink>
            <ButtonLink href="/about" variant="outline-light">
              About TSU Journals
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
