import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  reactStrictMode: true,
  async redirects() {
    // Spécialisation de l'écosystème (08/2026) : les sujets « dirigeant » vivent sur
    // competence-retraite.fr, les guides particuliers/TNS sur smartretraite.fr.
    return [
      { source: "/dossiers/retraite-cadre-dirigeant", destination: "https://www.competence-retraite.fr/blog/retraite-dirigeant-guide-complet", permanent: true },
      { source: "/dossiers/retraite-chef-entreprise", destination: "https://www.competence-retraite.fr/blog/retraite-dirigeant-guide-complet", permanent: true },
      { source: "/anomalies/retraite-dirigeant-sas", destination: "https://www.competence-retraite.fr/blog/retraite-president-sas-sasu", permanent: true },
      { source: "/anomalies/retraite-gerant-sarl", destination: "https://www.competence-retraite.fr/blog/retraite-gerant-sarl", permanent: true },
      { source: "/dossiers/retraite-auto-entrepreneur", destination: "https://smartretraite.fr/guides/retraite-micro-entrepreneur", permanent: true },
      { source: "/dossiers/retraite-tns-complete", destination: "https://smartretraite.fr/guides/retraite-tns-dirigeant-guide-2026", permanent: true },
      // Décembre 2026 : 36 pages doublonnaient les guides des sites vendeurs
      // (SmartRetraite, Compétence Retraite, sites métiers) et leur prenaient
      // des positions sur les mêmes requêtes. Chacune redirige vers le guide qui
      // traite le même sujet. Les rubriques et l'accueil y renvoient directement
      // (src/lib/partenaires.ts).
      { source: "/anomalies/trimestres-manquants", destination: "https://smartretraite.fr/guides/trimestres-manquants-comment-verifier", permanent: true },
      { source: "/anomalies/points-agirc-arrco", destination: "https://smartretraite.fr/guides/points-agirc-arrco-manquants", permanent: true },
      { source: "/dossiers/fusion-agirc-arrco-2019", destination: "https://smartretraite.fr/guides/points-agirc-arrco-manquants", permanent: true },
      { source: "/guides/verifier-points-agirc-arrco", destination: "https://smartretraite.fr/guides/points-agirc-arrco-manquants", permanent: true },
      { source: "/anomalies/revenus-tns", destination: "https://smartretraite.fr/guides/retraite-tns-dirigeant-guide-2026", permanent: true },
      { source: "/anomalies/carriere-etranger", destination: "https://smartretraite.fr/guides/carriere-etranger-retraite-droits-france", permanent: true },
      { source: "/dossiers/retraite-expatrie-france", destination: "https://smartretraite.fr/guides/carriere-etranger-retraite-droits-france", permanent: true },
      { source: "/anomalies/periodes-chomage", destination: "https://smartretraite.fr/guides/chomage-retraite-trimestres-droits", permanent: true },
      { source: "/anomalies/salaires-sam", destination: "https://smartretraite.fr/guides/salaires-manquants-releve-carriere", permanent: true },
      { source: "/anomalies/retraite-cipav-erreur", destination: "https://smartretraite.fr/guides/retraite-cipav", permanent: true },
      { source: "/dossiers/retraite-freelance-consultant", destination: "https://smartretraite.fr/guides/retraite-cipav", permanent: true },
      { source: "/anomalies/conge-maternite-retraite", destination: "https://smartretraite.fr/guides/maternite-retraite-trimestres-droits", permanent: true },
      { source: "/anomalies/retraite-pluriactivite", destination: "https://smartretraite.fr/guides/retraite-carriere-mixte-salarie-tns", permanent: true },
      { source: "/guides/retraite-carriere-mixte", destination: "https://smartretraite.fr/guides/retraite-carriere-mixte-salarie-tns", permanent: true },
      { source: "/dossiers/retraite-femme-inegalites", destination: "https://smartretraite.fr/guides/retraite-mere-de-famille", permanent: true },
      { source: "/dossiers/retraite-artisan-commercant", destination: "https://smartretraite.fr/guides/retraite-ssi-ex-rsi", permanent: true },
      { source: "/dossiers/retraite-profession-liberale", destination: "https://smartretraite.fr/guides/retraite-professions-liberales-carmf-cipav-cnavpl", permanent: true },
      { source: "/dossiers/reforme-retraite-2026", destination: "https://smartretraite.fr/guides/gel-age-depart-64-ans-2026", permanent: true },
      { source: "/dossiers/8-erreurs-releve-carriere", destination: "https://smartretraite.fr/guides/erreurs-releve-carriere", permanent: true },
      { source: "/guides/lire-son-ris", destination: "https://smartretraite.fr/guides/erreurs-releve-carriere", permanent: true },
      { source: "/guides/delais-correction-erreur", destination: "https://smartretraite.fr/guides/corriger-releve-carriere", permanent: true },
      { source: "/guides/corriger-erreur-releve-carriere", destination: "https://smartretraite.fr/guides/corriger-releve-carriere", permanent: true },
      { source: "/dossiers/taux-plein-automatique-67", destination: "https://smartretraite.fr/guides/age-legal-taux-plein-difference", permanent: true },
      { source: "/chiffres-cles-2026", destination: "https://smartretraite.fr/guides/nouveautes-retraite-2026", permanent: true },
      { source: "/anomalies/majorations-non-appliquees", destination: "https://www.competence-retraite.fr/blog/majoration-retraite-enfants-guide-2026", permanent: true },
      { source: "/anomalies/rachat-trimestres", destination: "https://www.competence-retraite.fr/blog/rachat-trimestres-retraite-rentable", permanent: true },
      { source: "/dossiers/pension-reversion", destination: "https://www.competence-retraite.fr/blog/pension-reversion-conditions-2026", permanent: true },
      { source: "/dossiers/cumul-emploi-retraite", destination: "https://www.competence-retraite.fr/blog/cumul-emploi-retraite-reforme-2027", permanent: true },
      { source: "/dossiers/retraite-progressive", destination: "https://www.competence-retraite.fr/blog/retraite-progressive-salarie", permanent: true },
      { source: "/dossiers/depart-anticipe-carriere-longue", destination: "https://www.competence-retraite.fr/blog/retraite-carriere-longue-2026", permanent: true },
      { source: "/dossiers/surcote-retraite-optimisation", destination: "https://www.competence-retraite.fr/blog/surcote-retraite-calcul", permanent: true },
      { source: "/dossiers/audit-retraite-methodologie", destination: "https://www.competence-retraite.fr/audit-retraite", permanent: true },
      { source: "/guides/age-depart-retraite-2026", destination: "https://www.competence-retraite.fr/blog/age-depart-retraite-guide-complet", permanent: true },
      { source: "/dossiers/retraite-medecin-carmf", destination: "https://retraite-medecins.fr/", permanent: true },
      { source: "/dossiers/retraite-avocat-cnbf", destination: "https://retraite-avocat.fr/", permanent: true },
      { source: "/dossiers/retraite-fonctionnaire", destination: "https://retraite-fonction-publique.fr/guides/retraite-fonctionnaire-guide-complet-calcul-age-demarches", permanent: true },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "wrap" }],
    ],
  },
});

export default withMDX(nextConfig);
