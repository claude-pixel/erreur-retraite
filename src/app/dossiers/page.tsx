import { articles, formatDate } from "@/lib/articles";
import { RubriqueLabel } from "@/components/editorial/RubriqueLabel";
import { DossierCard } from "@/components/cards/DossierCard";
import { GuidesPartenaires } from "@/components/cards/GuidesPartenaires";

export const metadata = {
  title: "Dossiers — articles de fond sur la retraite",
  description:
    "Réversion, cumul emploi-retraite, réforme, droits propres à chaque régime : le panorama des régimes de retraite et les dossiers de nos sites partenaires.",
};

export default function DossiersPage() {
  const dossiers = articles.filter((a) => a.section === "dossiers");
  return (
    <div className="container-ed py-14">
      <RubriqueLabel >Rubrique · Dossiers</RubriqueLabel>
      <h1
        className="font-bold text-ink mt-5 mb-6"
        style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.2rem)", lineHeight: 1.1 }}
      >
        Dossiers de <em className="text-emerald">fond</em>
      </h1>
      <p className="font-medium text-[1.2rem] text-ink-2 max-w-prose mb-12">
        Les grandes questions du système de retraite français : réversion,
        cumul emploi-retraite, réformes en cours, droits propres à chaque
        régime. Le panorama des régimes est publié ici, les autres dossiers
        par nos sites partenaires.
      </p>

      <div className="grid md:grid-cols-2 gap-x-12">
        {dossiers.map((a) => (
          <DossierCard
            key={a.slug}
            rubrique={a.rubrique}
            titre={a.titre}
            chapo={a.chapo}
            href={`/dossiers/${a.slug}`}
            date={formatDate(a.datePublication)}
            tempsLecture={a.tempsLecture}
          />
        ))}
      </div>

      <GuidesPartenaires
        rubrique="dossiers"
        titre="Les dossiers de nos sites partenaires"
        intro="Réversion, cumul, carrière longue, régimes des indépendants, des libéraux et des fonctionnaires : chaque sujet renvoie au guide qui le traite."
      />
    </div>
  );
}
