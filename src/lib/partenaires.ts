/**
 * Guides des sites vendeurs qui traitent les sujets que couvraient 36 pages
 * d'erreur-retraite.fr.
 *
 * Décembre 2026 : ces pages doublonnaient les guides de SmartRetraite, de
 * Compétence Retraite et des sites métiers, et leur prenaient des positions
 * sur les mêmes requêtes. Elles redirigent désormais (301, next.config.mjs)
 * vers le guide correspondant. L'accueil et les rubriques renvoient ici
 * directement à ces guides, sans passer par la redirection.
 */

export type SitePartenaire =
  | "SmartRetraite"
  | "Compétence Retraite"
  | "Retraite Médecins"
  | "Retraite Avocat"
  | "Retraite Fonction Publique";

export type GuidePartenaire = {
  /** Slug de l'ancienne fiche : choisit l'icône (AnomalieIcon). */
  slug: string;
  rubrique: "anomalies" | "dossiers" | "guides";
  titre: string;
  desc: string;
  href: string;
  site: SitePartenaire;
  /** Rang dans les « huit familles d'erreurs » de l'accueil. */
  num?: string;
};

const SR = "https://smartretraite.fr/guides";
const CR = "https://www.competence-retraite.fr/blog";

export const guidesPartenaires: GuidePartenaire[] = [
  // Anomalies : les huit familles de l'accueil, puis trois cas particuliers.
  {
    num: "01",
    slug: "trimestres-manquants",
    rubrique: "anomalies",
    titre: "Trimestres manquants",
    desc: "Chômage, maladie, maternité, service militaire : comparer le relevé à vos justificatifs et faire corriger les trimestres oubliés.",
    href: `${SR}/trimestres-manquants-comment-verifier`,
    site: "SmartRetraite",
  },
  {
    num: "02",
    slug: "points-agirc-arrco",
    rubrique: "anomalies",
    titre: "Points Agirc-Arrco manquants",
    desc: "Années sans points, conversion de 2019, primes non déclarées : vérifier le relevé complémentaire et réclamer.",
    href: `${SR}/points-agirc-arrco-manquants`,
    site: "SmartRetraite",
  },
  {
    num: "03",
    slug: "revenus-tns",
    rubrique: "anomalies",
    titre: "Revenus des indépendants",
    desc: "Gérant majoritaire, artisan, commerçant, libéral : où les relevés des indépendants perdent des trimestres et des points.",
    href: `${SR}/retraite-tns-dirigeant-guide-2026`,
    site: "SmartRetraite",
  },
  {
    num: "04",
    slug: "carriere-etranger",
    rubrique: "anomalies",
    titre: "Carrière à l'étranger",
    desc: "Conventions bilatérales, totalisation européenne : faire compter vos périodes à l'étranger dans votre retraite française.",
    href: `${SR}/carriere-etranger-retraite-droits-france`,
    site: "SmartRetraite",
  },
  {
    num: "05",
    slug: "majorations-non-appliquees",
    rubrique: "anomalies",
    titre: "Majorations pour enfants",
    desc: "Trimestres par enfant, 10 % de pension en plus, Agirc-Arrco : ce qui s'applique automatiquement et ce qu'il faut réclamer.",
    href: `${CR}/majoration-retraite-enfants-guide-2026`,
    site: "Compétence Retraite",
  },
  {
    num: "06",
    slug: "rachat-trimestres",
    rubrique: "anomalies",
    titre: "Rachat de trimestres",
    desc: "Conditions, coût et rentabilité : évaluer un rachat avant de vous engager.",
    href: `${CR}/rachat-trimestres-retraite-rentable`,
    site: "Compétence Retraite",
  },
  {
    num: "07",
    slug: "periodes-chomage",
    rubrique: "anomalies",
    titre: "Périodes de chômage",
    desc: "Chômage indemnisé ou non, de longue durée : comment ces périodes comptent pour la retraite.",
    href: `${SR}/chomage-retraite-trimestres-droits`,
    site: "SmartRetraite",
  },
  {
    num: "08",
    slug: "salaires-sam",
    rubrique: "anomalies",
    titre: "Salaires mal reportés",
    desc: "Un salaire sous-évalué sur l'une de vos 25 meilleures années réduit la pension à vie : le détecter et le faire corriger.",
    href: `${SR}/salaires-manquants-releve-carriere`,
    site: "SmartRetraite",
  },
  {
    slug: "conge-maternite-retraite",
    rubrique: "anomalies",
    titre: "Maternité et retraite",
    desc: "Trimestres par enfant, congé maternité, AVPF : vos droits et comment vérifier leur report sur le relevé.",
    href: `${SR}/maternite-retraite-trimestres-droits`,
    site: "SmartRetraite",
  },
  {
    slug: "retraite-pluriactivite",
    rubrique: "anomalies",
    titre: "Carrière sur plusieurs régimes",
    desc: "Salarié puis indépendant, public puis privé : chaque changement de régime est une source d'erreurs.",
    href: `${SR}/retraite-carriere-mixte-salarie-tns`,
    site: "SmartRetraite",
  },
  {
    slug: "retraite-cipav-erreur",
    rubrique: "anomalies",
    titre: "Retraite Cipav",
    desc: "Architectes, ostéopathes, psychologues, consultants : vérifier ses points et son relevé à la Cipav.",
    href: `${SR}/retraite-cipav`,
    site: "SmartRetraite",
  },

  // Dossiers
  {
    slug: "retraite-femme-inegalites",
    rubrique: "dossiers",
    titre: "Retraite des mères de famille",
    desc: "Trimestres pour enfants, majoration de 10 %, AVPF : la vue d'ensemble et les erreurs à rechercher sur le relevé.",
    href: `${SR}/retraite-mere-de-famille`,
    site: "SmartRetraite",
  },
  {
    slug: "pension-reversion",
    rubrique: "dossiers",
    titre: "Pension de réversion",
    desc: "Plafond de ressources, 54 % au régime de base, 60 % en complémentaire : le calcul régime par régime.",
    href: `${CR}/pension-reversion-conditions-2026`,
    site: "Compétence Retraite",
  },
  {
    slug: "cumul-emploi-retraite",
    rubrique: "dossiers",
    titre: "Cumul emploi-retraite en 2027",
    desc: "Trois paliers d'âge et un seuil de 7 000 € à partir du 1er janvier 2027 : qui est concerné, et les exceptions.",
    href: `${CR}/cumul-emploi-retraite-reforme-2027`,
    site: "Compétence Retraite",
  },
  {
    slug: "retraite-progressive",
    rubrique: "dossiers",
    titre: "Retraite progressive des salariés",
    desc: "Dès 60 ans, à temps partiel : ce que l'employeur peut refuser, les congés payés, l'Agirc-Arrco à demander à part.",
    href: `${CR}/retraite-progressive-salarie`,
    site: "Compétence Retraite",
  },
  {
    slug: "depart-anticipe-carriere-longue",
    rubrique: "dossiers",
    titre: "Carrière longue",
    desc: "Partir avant l'âge légal quand on a commencé tôt : conditions, trimestres requis et démarches en 2026.",
    href: `${CR}/retraite-carriere-longue-2026`,
    site: "Compétence Retraite",
  },
  {
    slug: "surcote-retraite-optimisation",
    rubrique: "dossiers",
    titre: "Surcote",
    desc: "1,25 % de pension en plus par trimestre travaillé au-delà du taux plein : conditions et calcul.",
    href: `${CR}/surcote-retraite-calcul`,
    site: "Compétence Retraite",
  },
  {
    slug: "taux-plein-automatique-67",
    rubrique: "dossiers",
    titre: "Âge légal et taux plein",
    desc: "Ce qui sépare l'âge légal du taux plein, décote et surcote comprises, pour choisir votre date de départ.",
    href: `${SR}/age-legal-taux-plein-difference`,
    site: "SmartRetraite",
  },
  {
    slug: "reforme-retraite-2026",
    rubrique: "dossiers",
    titre: "Suspension de la réforme des retraites",
    desc: "L'âge légal bloqué à 62 ans et 9 mois pour les générations 1963 à début 1965 : le calendrier, avant et après.",
    href: `${SR}/gel-age-depart-64-ans-2026`,
    site: "SmartRetraite",
  },
  {
    slug: "retraite-artisan-commercant",
    rubrique: "dossiers",
    titre: "Artisans et commerçants (SSI, ex-RSI)",
    desc: "Le passage du RSI au régime général : trimestres, revenus et points RCI à vérifier sur le relevé.",
    href: `${SR}/retraite-ssi-ex-rsi`,
    site: "SmartRetraite",
  },
  {
    slug: "retraite-profession-liberale",
    rubrique: "dossiers",
    titre: "Professions libérales, caisse par caisse",
    desc: "Base CNAVPL et complémentaire de chaque caisse libérale : les erreurs fréquentes et comment vérifier vos droits.",
    href: `${SR}/retraite-professions-liberales-carmf-cipav-cnavpl`,
    site: "SmartRetraite",
  },
  {
    slug: "retraite-medecin-carmf",
    rubrique: "dossiers",
    titre: "Retraite des médecins libéraux",
    desc: "Base CNAVPL, complémentaire Carmf et ASV : quand partir, combien toucher, quand déposer la demande.",
    href: "https://retraite-medecins.fr/",
    site: "Retraite Médecins",
  },
  {
    slug: "retraite-avocat-cnbf",
    rubrique: "dossiers",
    titre: "Retraite des avocats",
    desc: "Avocats affiliés à la CNBF : quand partir, combien toucher, quand déposer la demande.",
    href: "https://retraite-avocat.fr/",
    site: "Retraite Avocat",
  },
  {
    slug: "retraite-fonctionnaire",
    rubrique: "dossiers",
    titre: "Retraite des fonctionnaires",
    desc: "Le calcul sur le traitement indiciaire, l'âge de départ selon la génération, les démarches jusqu'au titre de pension.",
    href: "https://retraite-fonction-publique.fr/guides/retraite-fonctionnaire-guide-complet-calcul-age-demarches",
    site: "Retraite Fonction Publique",
  },
  {
    slug: "audit-retraite-methodologie",
    rubrique: "dossiers",
    titre: "Audit retraite",
    desc: "Vérification de tous les régimes, détection des erreurs et projection chiffrée de la pension, par un cabinet indépendant.",
    href: "https://www.competence-retraite.fr/audit-retraite",
    site: "Compétence Retraite",
  },

  // Guides pratiques
  {
    slug: "8-erreurs-releve-carriere",
    rubrique: "guides",
    titre: "Vérifier son relevé de carrière",
    desc: "La méthode pas à pas pour contrôler le relevé ligne par ligne, et les erreurs à rechercher avant le départ.",
    href: `${SR}/erreurs-releve-carriere`,
    site: "SmartRetraite",
  },
  {
    slug: "corriger-erreur-releve-carriere",
    rubrique: "guides",
    titre: "Corriger son relevé de carrière",
    desc: "Demande de rectification caisse par caisse, commission de recours amiable sous 2 mois : la procédure complète.",
    href: `${SR}/corriger-releve-carriere`,
    site: "SmartRetraite",
  },
  {
    slug: "age-depart-retraite-2026",
    rubrique: "guides",
    titre: "Âge de départ par année de naissance",
    desc: "Le tableau par génération après la suspension de la réforme : âge légal, trimestres requis, taux plein automatique.",
    href: `${CR}/age-depart-retraite-guide-complet`,
    site: "Compétence Retraite",
  },
  {
    slug: "chiffres-cles-2026",
    rubrique: "guides",
    titre: "Nouveautés retraite 2026",
    desc: "Revalorisations, dates de paiement, plafond de la Sécurité sociale, âge légal : ce qui change en 2026.",
    href: `${SR}/nouveautes-retraite-2026`,
    site: "SmartRetraite",
  },
];

export function getGuidesPartenaires(rubrique: GuidePartenaire["rubrique"]): GuidePartenaire[] {
  return guidesPartenaires.filter((g) => g.rubrique === rubrique);
}
