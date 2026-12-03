export type Article = {
  slug: string;
  section: "anomalies" | "dossiers" | "guides";
  rubrique: string;
  titre: string;
  titreHtml: string;
  chapo: string;
  motCle: string;
  volumeSEO: number;
  impact: string;
  tempsLecture: number;
  datePublication: string;
  auteur?: string;
  num?: string;
};

export const articles: Article[] = [
  {
    slug: "trimestres-stage-remunere",
    section: "anomalies",
    rubrique: "Anomalies · Début de carrière",
    titre: "Stage rémunéré, jobs étudiants : comment récupérer vos trimestres oubliés ?",
    titreHtml:
      "Stage rémunéré, jobs étudiants : comment récupérer vos trimestres <em>oubliés</em> ?",
    chapo:
      "Stages rémunérés, jobs d'été, premiers CDD : les revenus du début de carrière franchissaient souvent le seuil de validation d'un trimestre, mais l'employeur a disparu et rien n'a été reporté. Ces années minuscules pèsent pourtant lourd, parfois jusqu'à l'accès au départ anticipé carrière longue.",
    motCle: "stage rémunéré trimestre retraite",
    volumeSEO: 480,
    impact: "Jusqu'à plusieurs trimestres récupérables",
    tempsLecture: 9,
    datePublication: "2026-06-10",
    auteur: "Claude-Henri Poitou",
    num: "25",
  },
  {
    slug: "retraite-par-regime",
    section: "dossiers",
    rubrique: "Dossiers · Panorama",
    titre: "De combien de régimes de retraite dépendez-vous ? Panorama 2026",
    titreHtml:
      "De combien de <em>régimes de retraite</em> dépendez-vous ?",
    chapo:
      "Salarié, puis indépendant, parfois fonctionnaire ou libéral entre les deux : chaque statut professionnel vous rattache à un couple de régimes de retraite, base et complémentaire. Chaque régime supplémentaire est un compte de plus à alimenter — et un risque d'erreur de plus au moment de liquider. La Cour des comptes relève qu'une pension nouvellement attribuée sur neuf comporte une erreur financière. Recenser précisément les régimes dont vous relevez est donc la première étape de toute vérification.",
    motCle: "régimes de retraite france",
    volumeSEO: 8000,
    impact: "Repère fondamental — 1 régime oublié = des droits perdus",
    tempsLecture: 12,
    datePublication: "2026-09-01",
    auteur: "Claude-Henri Poitou",
    num: "35",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesBySection(section: Article["section"]): Article[] {
  return articles.filter((a) => a.section === section);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
