import { getGuidesPartenaires, type GuidePartenaire } from "@/lib/partenaires";

/**
 * Liste, dans une rubrique, les guides des sites vendeurs qui ont repris ses
 * anciens sujets (voir src/lib/partenaires.ts). Liens directs, sans passer
 * par les redirections de next.config.mjs.
 */
export function GuidesPartenaires({
  rubrique,
  titre,
  intro,
}: {
  rubrique: GuidePartenaire["rubrique"];
  titre: string;
  intro: string;
}) {
  const guides = getGuidesPartenaires(rubrique);
  if (!guides.length) return null;
  return (
    <section className="mt-6 border-t border-rule pt-10">
      <h2 className="text-[1.6rem] text-ink font-bold leading-tight mb-3">{titre}</h2>
      <p className="text-ink-2 leading-relaxed max-w-prose mb-8">{intro}</p>
      <ul className="list-none p-0 m-0 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {guides.map((g) => (
          <li key={g.href}>
            <a
              href={g.href}
              className="group flex flex-col h-full no-underline bg-paper border border-rule rounded-[20px] p-6 transition-all hover:border-emerald hover:-translate-y-0.5"
            >
              <span className="text-[0.72rem] font-bold tracking-wider uppercase text-muted mb-2.5">
                {g.site}
              </span>
              <span className="text-[1.1rem] text-ink font-bold leading-snug mb-2 group-hover:text-emerald transition-colors">
                {g.titre}
              </span>
              <span className="text-[0.9rem] text-ink-2 leading-[1.5] mb-4">{g.desc}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-emerald">
                Lire le guide <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
