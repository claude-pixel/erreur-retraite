import Link from "next/link";
import { RubriqueLabel } from "@/components/editorial/RubriqueLabel";
import { GuidesPartenaires } from "@/components/cards/GuidesPartenaires";

export const metadata = {
  title: "Guides pratiques — démarches et procédures retraite",
  description:
    "Simuler sa retraite, tout vérifier avant le départ, écrire à sa caisse avec nos modèles de lettres, et les guides partenaires sur le relevé de carrière.",
};

const guides = [
  {
    href: "/guides/simuler-retraite",
    titre: "Comment simuler sa retraite : outils, limites et pièges",
    desc: "Simulateurs officiels, estimation indicative globale : ce qu'ils calculent, pourquoi une simulation sur un relevé erroné donne un résultat faux.",
    tag: "Méthode",
  },
  {
    href: "/guides/checklist-depart",
    titre: "Checklist avant de partir à la retraite",
    desc: "De 12 mois avant le départ au dépôt du dossier : relevé, trimestres, majorations, date optimale, réversion. Tout vérifier avant de signer.",
    tag: "Checklist",
  },
  {
    href: "/guides/modele-lettre-caisse",
    titre: "4 modèles de courrier à votre caisse de retraite",
    desc: "Modèles personnalisables : rectification trimestres, demande de relevé militaire, saisine CRA, rectification AGIRC-ARRCO.",
    tag: "Téléchargeable",
  },
];

const prochainement = [
  "Surcotisation du temps partiel : le levier méconnu de la fonction publique",
];

export default function GuidesPage() {
  return (
    <div className="container-ed py-14">
      <RubriqueLabel>Rubrique · Guides pratiques</RubriqueLabel>
      <h1
        className="font-bold text-ink mt-5 mb-6"
        style={{ fontSize: "clamp(2.2rem, 4.2vw, 3rem)", lineHeight: 1.1 }}
      >
        Démarches <em>pas-à-pas</em>
      </h1>
      <p className="font-medium text-[1.15rem] text-ink-2 max-w-[720px] mb-12 leading-[1.55]">
        Checklists, simulations et modèles de lettres : nos guides pratiques
        accompagnent les démarches concrètes jusqu&apos;au dépôt du dossier de
        liquidation. La vérification et la correction du relevé de carrière
        sont traitées par nos sites partenaires.
      </p>

      <div className="grid md:grid-cols-3 gap-5 mb-14">
        {guides.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            className="group block bg-paper border border-rule rounded-[20px] p-7 no-underline transition-all hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(29,44,44,0.08)]"
          >
            <div className="inline-block bg-emerald-light text-emerald px-3 py-1 rounded-pill text-[0.72rem] font-bold tracking-wider uppercase mb-4">
              {g.tag}
            </div>
            <h3 className="text-[1.2rem] text-ink font-bold mb-2.5 leading-[1.3] group-hover:text-emerald transition-colors">
              {g.titre}
            </h3>
            <p className="text-[0.92rem] text-ink-2 leading-[1.55] mb-5">
              {g.desc}
            </p>
            <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-emerald">
              Lire le guide <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mb-14">
        <GuidesPartenaires
          rubrique="guides"
          titre="Relevé de carrière, âge de départ : les guides de nos partenaires"
          intro="Vérifier son relevé, le faire corriger, connaître son âge de départ et les nouveautés de l'année : chaque sujet renvoie au guide qui le traite."
        />
      </div>

      <div className="bg-bg-2 rounded-2xl p-7">
        <div className="rubrique-label mb-4">Prochainement</div>
        <p className="text-[0.98rem] text-ink-2 mb-4 leading-[1.55]">
          D'autres guides sont en cours de rédaction et seront publiés au cours
          des prochaines semaines :
        </p>
        <ul className="list-none p-0 m-0 grid md:grid-cols-2 gap-2 text-[0.92rem] text-ink-2">
          {prochainement.map((p) => (
            <li key={p} className="flex gap-2 items-start">
              <span className="text-emerald font-bold">›</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
