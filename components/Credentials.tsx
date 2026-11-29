import Section from "./Section";
import Reveal from "./Reveal";
import { credentials } from "@/data/portfolio";

export default function Credentials() {
  return (
    <Section
      id="certificates"
      title="Standardized Tests & Certificates"
      index={3}
      accent="brand"
      tint
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {credentials.map((item, i) => (
          <Reveal
            as="article"
            key={item.title}
            delay={i * 70}
            className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-5 shadow-[0_12px_34px_-26px_rgba(13,20,36,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_20px_44px_-24px_rgba(67,56,202,0.28)]"
          >
            {item.date ? (
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                {item.date}
              </p>
            ) : null}
            <h3 className="mt-2 font-display text-[16px] font-extrabold leading-snug tracking-tight text-ink">
              {item.title}
            </h3>
            {item.issuer ? (
              <p className="mt-1.5 text-[13px] font-semibold text-muted">{item.issuer}</p>
            ) : null}

            {item.score ? (
              <p className="mt-3 font-display text-[22px] font-extrabold tracking-tight text-brand">
                {item.score}
              </p>
            ) : null}

            {item.breakdown?.length ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.breakdown.map((band) => (
                  <span
                    key={band}
                    className="rounded-md bg-brandSoft px-2 py-1 font-mono text-[11px] font-medium text-brand"
                  >
                    {band}
                  </span>
                ))}
              </div>
            ) : null}

            {item.certUrl ? (
              <a
                href={item.certUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-auto inline-flex w-fit items-center gap-1.5 pt-4 text-[13px] font-bold text-brand"
              >
                {item.certLabel ?? "View certificate"}
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  &#8594;
                </span>
              </a>
            ) : null}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
