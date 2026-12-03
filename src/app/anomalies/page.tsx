import { articles, formatDate } from "@/lib/articles";
import { RubriqueLabel } from "@/components/editorial/RubriqueLabel";
import { DossierCard } from "@/components/cards/DossierCard";
import { GuidesPartenaires } from "@/components/cards/GuidesPartenaires";

export const metadata = {
  title: "Anomalies — les erreurs les plus fréquentes sur les relevés de carrière",
  description:
    "Les erreurs les plus fréquentes des relevés de carrière, et pour chacune le guide détaillé de nos sites partenaires SmartRetraite et Compétence Retraite.",
};

export default function AnomaliesPage() {
  const anomalies = articles.filter((a) => a.section === "anomalies");
  return (
    <div className="container-ed py-14">
      <RubriqueLabel >Rubrique · Anomalies</RubriqueLabel>
      <h1
        className="font-bold text-ink mt-5 mb-6"
        style={{
          fontSize: "clamp(2.4rem, 4.5vw, 3.2rem)",
          lineHeight: 1.1,
        }}
      >
        Anomalies de pension : <em className="text-emerald">les erreurs les plus fréquentes</em>
      </h1>
      <p className="font-medium text-[1.2rem] text-ink-2 max-w-prose mb-12">
        Selon la Cour des comptes, une pension sur sept présente au moins une
        erreur. Les stages rémunérés sont traités ici ; les autres familles
        d&apos;anomalies le sont en détail par nos deux sites partenaires,
        SmartRetraite et Compétence Retraite.
      </p>

      <div className="grid md:grid-cols-2 gap-x-12">
        {anomalies.map((a) => (
          <DossierCard
            key={a.slug}
            rubrique={a.rubrique}
            titre={a.titre}
            chapo={a.chapo}
            href={`/anomalies/${a.slug}`}
            date={formatDate(a.datePublication)}
            tempsLecture={a.tempsLecture}
          />
        ))}
      </div>

      <GuidesPartenaires
        rubrique="anomalies"
        titre="Les autres anomalies, guide par guide"
        intro="Chaque famille d'erreurs renvoie au guide qui la traite : comment la repérer sur votre relevé et comment la faire corriger."
      />
    </div>
  );
}
