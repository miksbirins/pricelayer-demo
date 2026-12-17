import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

const TIERS = ["audit", "packaging", "architecture"] as const;

export default async function PricingSection() {
  const t = await getTranslations("HomePage.pricing");

  return (
    <section className="bg-[var(--color-light)]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[var(--color-navy)] md:text-4xl">
          {t("heading")}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[var(--color-gray)]">
          {t("subheading")}
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] p-8"
            >
              <h3 className="text-xl font-semibold text-[var(--color-navy)]">{t(`${tier}.title`)}</h3>
              <p className="mt-2 text-2xl font-bold text-[var(--color-blue)]">{t(`${tier}.price`)}</p>
              <p className="mt-4 text-[var(--color-gray)]">{t(`${tier}.description`)}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/signup"
            className="inline-block rounded-lg bg-[var(--color-blue)] px-8 py-3.5 text-base font-semibold text-[var(--color-white)] transition-colors hover:bg-[var(--color-blue-hover)]"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
