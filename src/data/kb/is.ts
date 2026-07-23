import type { KbDomain } from "@/types/kb";

const domain: KbDomain = {
  "domain": "is",
  "label": "IS & entreprises",
  "updatedAt": "2026-07",
  "entries": [
    {
      "id": "is-taux-normal-reduit",
      "title": "Taux d'IS 2026 : 25 % de droit commun et taux réduit PME de 15 %",
      "keywords": ["taux is", "impôt sur les sociétés", "25 %", "15 %", "taux réduit", "ma boîte", "bénéfice", "SARL", "SAS", "combien d'impôt", "42 500"],
      "question": "Quel est le taux d'impôt sur les sociétés applicable à ma boîte en 2026 ?",
      "answer": "**Taux normal : 25 %** pour toutes les entreprises, sur la totalité du résultat fiscal (taux en vigueur pour les exercices ouverts depuis le 1er janvier 2022 — CGI, art. 219).\n\n**Taux réduit PME de 15 %**, applicable de plein droit jusqu'à **42 500 € de bénéfice par période de 12 mois**, si les **2 conditions** suivantes sont remplies (CGI, art. 219, I-b) :\n- chiffre d'affaires HT **inférieur ou égal à 10 M€** (ramené à 12 mois le cas échéant) ;\n- capital **entièrement libéré** et détenu pour **au moins 75 % par des personnes physiques** (ou par une société elle-même détenue à 75 % au moins par des personnes physiques).\n\n**Exemple (exercice 2025, déclaré en 2026)** — SAS éligible, bénéfice de 100 000 € :\n\n| Fraction du bénéfice | Taux | IS |\n|---|---|---|\n| 42 500 € | 15 % | 6 375 € |\n| 57 500 € | 25 % | 14 375 € |\n| **Total** | — | **20 750 €** |\n\nÀ surveiller :\n- **Contribution sociale de 3,3 %** : due par les entreprises dont le CA HT dépasse **7,63 M€**, calculée sur l'IS diminué d'un abattement de 763 000 € (CGI, art. 235 ter ZC) ;\n- **Contribution exceptionnelle des grandes entreprises** : pour les exercices clos à compter du 31/12/2025, les sociétés réalisant plus de **1 Md€** de CA sont soumises à une contribution temporaire (taux de 20,6 % à 41,2 % de l'IS de référence — art. 48 de la loi de finances pour 2025). Hors champ PME.",
      "sources": [
        { "label": "Impôt sur les sociétés (IS) : taux, déclaration, paiement — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23575" },
        { "label": "Imposition des résultats — impots.gouv.fr (Professionnel)", "url": "https://www.impots.gouv.fr/professionnel/imposition-des-resultats" }
      ],
      "related": ["is-pme-fiscale", "is-resultat-fiscal-charges", "is-acomptes-calendrier"]
    },
    {
      "id": "is-pme-fiscale",
      "title": "PME fiscale : seuils et conditions pour le taux réduit (CA 10 M€, détention 75 %)",
      "keywords": ["pme", "seuil", "10 millions", "75 %", "personnes physiques", "capital libéré", "groupe", "taux réduit", "éligibilité", "holding", "ma boîte"],
      "question": "Ma société est-elle une « PME fiscale » ouvrant droit au taux réduit de 15 % ?",
      "answer": "Pour l'IS, la « PME fiscale » n'a **aucun critère d'effectif** : seuls comptent le chiffre d'affaires et la structure du capital (CGI, art. 219, I-b).\n\n**Conditions cumulatives (exercices 2025/2026)** :\n- **CA HT ≤ 10 M€** au cours de l'exercice, ramené s'il y a lieu à 12 mois ;\n- capital social **entièrement libéré** ;\n- capital détenu pour **au moins 75 % par des personnes physiques**, directement ou indirectement (une holding elle-même détenue à 75 % par des personnes physiques peut « transmettre » l'éligibilité).\n\n**Points de vigilance** :\n- Les **titres auto-détenus** par la société ne sont pas pris en compte dans le calcul du seuil de 75 % ;\n- **Effet groupe** : le Conseil d'État (13/03/2025, n° 481 538, Sté TDA) a jugé que pour une société appartenant à un groupe, c'est le **CA de l'ensemble du groupe** (fiscalement intégré ou non) qu'il faut retenir. Les entreprises ayant appliqué le taux réduit à tort en 2023/2024 pouvaient régulariser **sans pénalités jusqu'au 20 mai 2026** ;\n- Le bénéfice du taux réduit se vérifie **chaque année** : une levée de fonds ou une entrée d'investisseurs au capital peut faire perdre l'éligibilité.\n\n**Autre définition utile** — la PME au sens communautaire (utilisée pour le CII, le remboursement immédiat du CIR, certaines exonérations) : **moins de 250 salariés** et CA ≤ 50 M€ ou total de bilan ≤ 43 M€.",
      "sources": [
        { "label": "Taux réduit d'IS : le critère du chiffre d'affaires revu pour les entreprises appartenant à des groupes — impots.gouv.fr (actualité)", "url": "https://www.impots.gouv.fr/actualite/taux-reduit-dimpot-sur-les-societes-le-critere-du-chiffre-daffaires-revu-pour-les" },
        { "label": "Impôt sur les sociétés (IS) : taux, déclaration, paiement — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23575" }
      ],
      "related": ["is-taux-normal-reduit", "is-integration-fiscale"]
    },
    {
      "id": "is-resultat-fiscal-charges",
      "title": "Résultat fiscal : retraitements du résultat comptable et charges déductibles",
      "keywords": ["résultat fiscal", "charges déductibles", "réintégrations", "liasse fiscale", "2058", "bénéfice imposable", "rémunération gérant", "amendes", "voiture", "déduction"],
      "question": "Comment passe-t-on du résultat comptable au bénéfice imposable à l'IS ?",
      "answer": "Le résultat fiscal se détermine à partir du **résultat comptable**, corrigé par des **retraitements extra-comptables** reportés sur la liasse fiscale (tableau n° 2058-A pour le réel normal) :\n\n`Résultat fiscal = résultat comptable + réintégrations − déductions`\n\n**Principales réintégrations (charges comptabilisées mais non déductibles)** :\n- l'**IS lui-même** et les contributions qui s'y ajoutent (CGI, art. 213) ;\n- les **amendes et pénalités** ;\n- la fraction d'amortissement des **voitures de tourisme** excédant le plafond légal (18 300 €, porté à 30 000 € pour les véhicules les moins polluants — CGI, art. 39-4) ;\n- les dépenses somptuaires (yachts, résidences de plaisance, chasse…) ;\n- les provisions non justifiées ou non précises.\n\n**Principales déductions** :\n- les dividendes relevant du **régime mère-fille** (hors quote-part de frais et charges) ;\n- le résultat net de cession/concession de **brevets** imposé séparément à 10 % (CGI, art. 238) ;\n- les plus-values nettes à long terme sur **titres de participation** relevant du taux de 0 % (hors quote-part de 12 %).\n\n**Charges déductibles** : elles doivent se rattacher à l'activité, être certaines et liquidées, et être appuyées de justificatifs (CGI, art. 39-1). La **rémunération du dirigeant** (gérant, président) est déductible du résultat si elle correspond à un travail effectif et n'est pas excessive — elle est ensuite imposée chez la personne physique.",
      "sources": [
        { "label": "Imposition des résultats — impots.gouv.fr (Professionnel)", "url": "https://www.impots.gouv.fr/professionnel/imposition-des-resultats" },
        { "label": "Impôt sur les sociétés (IS) : taux, déclaration, paiement — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23575" }
      ],
      "related": ["is-taux-normal-reduit", "is-plus-values-pro", "is-amortissements"]
    },
    {
      "id": "is-acomptes-calendrier",
      "title": "Acomptes d'IS et calendrier : 15 mars, 15 juin, 15 septembre, 15 décembre",
      "keywords": ["acomptes", "calendrier", "échéances", "15 mars", "2571", "2572", "solde", "2065", "liasse", "payer l'is", "trésorerie"],
      "question": "Quelles sont les dates de paiement de l'IS (acomptes et solde) ?",
      "answer": "L'IS se paie en **4 acomptes trimestriels + 1 solde** (CGI, art. 1668).\n\n**Les 4 acomptes** (relevé n° 2571, obligatoirement par voie électronique) :\n- chaque acompte = **25 % de l'IS** calculé sur le bénéfice de référence de l'exercice précédent ;\n- dates fixes : **15 mars, 15 juin, 15 septembre, 15 décembre** — le millésime exact dépend de la date de clôture :\n\n| Clôture de l'exercice | 1er acompte | 2e | 3e | 4e |\n|---|---|---|---|---|\n| 20/02 au 19/05 N | 15/06 N-1 | 15/09 N-1 | 15/12 N-1 | 15/03 N |\n| 20/05 au 19/08 N | 15/09 N-1 | 15/12 N-1 | 15/03 N | 15/06 N |\n| 20/08 au 19/11 N | 15/12 N-1 | 15/03 N | 15/06 N | 15/09 N |\n| 20/11 N au 19/02 N+1 | 15/03 N | 15/06 N | 15/09 N | 15/12 N |\n\n**Pas d'acomptes à verser** si : l'IS de référence est **inférieur à 3 000 €**, la société est **nouvellement créée** ou **nouvellement soumise** à l'IS (premier exercice).\n\n**Le solde** (relevé n° 2572) : au plus tard **le 15 du 4e mois suivant la clôture** — soit le **15 mai** pour une clôture au 31 décembre. Trop-versé : remboursé d'office sous 30 jours ou imputable sur le 1er acompte suivant.\n\n**La déclaration de résultats** (n° 2065 et annexes) est déposée en principe dans les **3 mois de la clôture**, par télétransmission (EDI ou espace Professionnel). La société peut **moduler ses acomptes à la baisse** si elle estime un IS inférieur, sous sa responsabilité.",
      "sources": [
        { "label": "Impôt sur les sociétés (IS) : taux, déclaration, paiement — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23575" },
        { "label": "Fiscalité de l'EURL — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F36212" }
      ],
      "related": ["is-taux-normal-reduit", "is-deficits"]
    },
    {
      "id": "is-deficits",
      "title": "Report des déficits : en avant (illimité mais plafonné) ou en arrière (créance d'impôt)",
      "keywords": ["déficit", "perte", "report en avant", "report en arrière", "carry back", "créance", "ma boîte perd de l'argent", "1 million", "remboursement"],
      "question": "Ma société est en perte : comment utiliser le déficit fiscalement ?",
      "answer": "Deux mécanismes, pouvant se combiner (CGI, art. 209-I et 220 quinquies) :\n\n**1. Report en avant (automatique)**\n- Le déficit est déduit des bénéfices futurs **sans limitation de durée**, rien à demander ;\n- **Plafond annuel d'imputation** : **1 M€**, majoré de **50 % de la fraction du bénéfice qui excède 1 M€** ;\n- *Exemple* : déficit N-1 de 1 500 000 €, bénéfice N de 1 050 000 € → imputation de 1 000 000 + 50 % × 50 000 = **1 025 000 €** ; restent 25 000 € imposés et 475 000 € reportables.\n\n**2. Report en arrière — « carry-back » (sur option)**\n- Imputation du déficit sur le **bénéfice de l'exercice précédent uniquement**, dans la limite du **plus petit des deux montants** : ce bénéfice ou **1 M€** ;\n- L'option se matérialise dans la déclaration de résultats (ligne « Déficit de l'exercice reporté en arrière » des tableaux 2058-A ou 2033-B) + déclaration spéciale n° **2039-SD** jointe au relevé de solde ;\n- Elle fait naître une **créance d'impôt** (non imposable), utilisable pour payer l'IS des **5 exercices suivants**, puis **remboursable** au-delà (remboursement anticipé possible en cas de sauvegarde/redressement/liquidation judiciaire).\n\n**Attention** : le droit au report se perd en cas de **changement d'activité réelle** ou de régime fiscal (ex. transformation en holding animatrice). Le déficit ne peut jamais s'imputer sur les autres revenus personnels du dirigeant.",
      "sources": [
        { "label": "Impôt sur les sociétés (IS) : report de déficit — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23628" },
        { "label": "Article 209 du code général des impôts — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048847486" }
      ],
      "related": ["is-taux-normal-reduit", "is-acomptes-calendrier"]
    },
    {
      "id": "is-plus-values-pro",
      "title": "Plus-values et moins-values professionnelles : régime à l'IS (titres de participation, brevets)",
      "keywords": ["plus-value", "moins-value", "cession", "titres de participation", "long terme", "court terme", "brevet", "12 %", "10 %", "vendre un bien", "actif"],
      "question": "Comment sont imposées les plus-values réalisées par ma société à l'IS ?",
      "answer": "À l'IS, le régime court terme/long terme est largement **neutralisé** : les plus-values et moins-values sont en principe imposées au **taux normal de 25 %**, quelle que soit la durée de détention. Subsistent quelques régimes dérogatoires :\n\n**Titres de participation détenus depuis au moins 2 ans**\n- Plus-value nette à long terme **exonérée**, sous réserve de la réintégration d'une **quote-part de frais et charges de 12 %** du montant brut (CGI, art. 219, I-a quinquies) → **taux effectif de 3 %** (25 % × 12 %) ;\n- Les **moins-values** de cession de titres de participation ne sont **pas déductibles** (règle symétrique).\n\n**Brevets et actifs incorporels assimilés — « IP box » (CGI, art. 238)**\n- Sur **option**, imposition au **taux réduit de 10 %** du résultat net de cession, concession ou sous-concession de brevets, logiciels protégés, certificats d'obtention végétale… ;\n- Le bénéfice du taux réduit est **proratisé** par le ratio « nexus » (dépenses de R&D propres / dépenses totales de R&D liées à l'actif).\n\n**Autres points utiles**\n- Les **subventions d'équipement** sont réintégrées au rythme de l'amortissement du bien financé ;\n- Les plus-values en cas d'**expropriation** ou de **fusion** (régime spécial, CGI, art. 210 A) peuvent bénéficier d'un sursis ou d'un étalement d'imposition ;\n- Les moins-values nettes à long terme résiduelles (cas devenus rares à l'IS, ex. provisions sur titres de participation) restent imputables sur les plus-values de même nature des **10 exercices suivants**.",
      "sources": [
        { "label": "Imposition des résultats — impots.gouv.fr (Professionnel)", "url": "https://www.impots.gouv.fr/professionnel/imposition-des-resultats" },
        { "label": "Revenus et plus-values des professions non salariées (régime des brevets, art. 238 CGI) — impots.gouv.fr", "url": "https://www.impots.gouv.fr/www2/fichiers/documentation/brochure/ir_2025/pdf_som/11-revenus_non_salaries_157a178.pdf" }
      ],
      "related": ["is-resultat-fiscal-charges", "is-amortissements", "is-cir"]
    },
    {
      "id": "is-amortissements",
      "title": "Amortissements : linéaire, dégressif, règle du minimum et amortissement dérogatoire",
      "keywords": ["amortissement", "linéaire", "dégressif", "dérogatoire", "immobilisation", "matériel", "logiciel", "dotation", "investissement", "durée"],
      "question": "Comment amortir les investissements de ma société (linéaire, dégressif, dérogatoire) ?",
      "answer": "**Amortissement linéaire** (règle de droit commun) : répartition du coût sur la **durée d'utilisation** réelle du bien (composants distingués si nécessaire). C'est le minimum obligatoire.\n\n**Amortissement dégressif** (CGI, art. 39 A) : pour les **biens d'équipement neufs** d'une durée d'usage d'**au moins 3 ans**, taux linéaire multiplié par un coefficient :\n\n| Durée d'usage | Coefficient |\n|---|---|\n| 3 ou 4 ans | 1,25 |\n| 5 ou 6 ans | 1,75 |\n| Plus de 6 ans | 2,25 |\n\n**Règle de l'amortissement minimal** (CGI, art. 39 B) : à la clôture de chaque exercice, la somme des amortissements pratiqués doit être **au moins égale à l'amortissement linéaire cumulé**. La fraction non comptabilisée (ex. en période déficitaire) est **définitivement perdue** — on ne la rattrape pas l'année suivante.\n\n**Amortissement dérogatoire** : l'écart entre l'amortissement admis **fiscalement** (dégressif, exceptionnel) et l'amortissement **comptable** (économique) est inscrit en **amortissements dérogatoires** (provision réglementée au passif), puis repris. Exemple : les **logiciels acquis** peuvent faire l'objet d'un amortissement **exceptionnel sur 12 mois** (CGI, art. 236-II).\n\n**Limite connue** : l'amortissement des **voitures de tourisme** n'est déductible que dans la limite d'un plafond (18 300 €, 30 000 € pour les modèles les moins émetteurs) ; l'excédent est réintégré extra-comptablement.",
      "sources": [
        { "label": "Imposition des résultats — impots.gouv.fr (Professionnel)", "url": "https://www.impots.gouv.fr/professionnel/imposition-des-resultats" },
        { "label": "Notice du régime simplifié d'imposition 2033 (retraitements) — impots.gouv.fr", "url": "https://www.impots.gouv.fr/sites/default/files/formulaires/2033-sd/2026/2033-sd_5395.pdf" }
      ],
      "related": ["is-resultat-fiscal-charges", "is-plus-values-pro"]
    },
    {
      "id": "is-cir",
      "title": "Crédit d'impôt recherche (CIR) : 30 % jusqu'à 100 M€ de dépenses, 5 % au-delà",
      "keywords": ["cir", "crédit impôt recherche", "r&d", "recherche", "innovation", "cii", "30 %", "remboursement", "2069", "startup", "développement"],
      "question": "Comment fonctionne le crédit d'impôt recherche (CIR) en 2026 ?",
      "answer": "Le CIR (CGI, art. 244 quater B) s'impute sur l'IS (ou l'IR) dû, l'excédent étant **remboursable**.\n\n**Taux (inchangés en 2026)** :\n- **30 %** de la fraction des dépenses de recherche ≤ **100 M€** par an ;\n- **5 %** au-delà de 100 M€ ;\n- **50 %** (jusqu'à 100 M€) pour les dépenses exposées dans les exploitations situées **outre-mer**.\n\n**Règles clés** :\n- le CIR est calculé **par année civile**, quelle que soit la date de clôture de l'exercice ;\n- les **subventions publiques** reçues pour les projets concernés sont déduites de l'assiette ;\n- dépenses éligibles : dotations aux amortissements des biens affectés à la recherche, personnel de R&D, frais de brevets, veille, dépenses externalisées (organismes agréés)… ;\n- déclaration n° **2069-A-SD** jointe à la liasse ou à la déclaration de résultats ;\n- remboursement de la créance non imputée au bout de **3 ans**, **immédiat** pour les PME communautaires, les JEI et les entreprises en difficulté.\n\n**Bonus PME — crédit d'impôt innovation (CII)** : pour les dépenses de conception de **prototypes ou installations pilotes** de nouveaux produits ; plafond de dépenses **400 000 €/an** ; taux ramené à **20 %** pour les dépenses exposées depuis le 16/02/2025 (60 % outre-mer), dispositif prolongé jusqu'au **31/12/2027**.",
      "sources": [
        { "label": "Crédit d'impôt recherche (CIR) — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23533" },
        { "label": "Article 244 quater B du code général des impôts — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053544409" },
        { "label": "Puis-je prétendre au crédit impôt recherche ? — impots.gouv.fr (Professionnel)", "url": "https://www.impots.gouv.fr/professionnel/questions/puis-je-pretendre-au-credit-impot-recherche" }
      ],
      "related": ["is-taux-normal-reduit", "is-pme-fiscale", "is-mecenat"]
    },
    {
      "id": "is-mecenat",
      "title": "Réduction d'impôt mécénat : 60 % des dons, plafond 20 000 € ou 5 ‰ du CA",
      "keywords": ["mécénat", "dons", "réduction d'impôt", "association", "fondation", "sponsor", "60 %", "0,5 %", "20 000", "parrainage"],
      "question": "Ma société fait des dons à des associations : quel avantage fiscal ?",
      "answer": "Les dons à des organismes d'intérêt général ouvrent droit à une **réduction d'impôt** (CGI, art. 238 bis), imputable sur l'IS (solde) ou l'IR :\n\n- **60 %** du don pour la fraction ≤ **2 M€** de versements annuels ;\n- **40 %** pour la fraction supérieure à 2 M€.\n\n**Plafond de prise en compte des dons** (par exercice) : le plus élevé de **20 000 €** ou **5 ‰ (0,5 %) du CA HT**.\n\n*Exemple* : dons de 46 000 €, CA HT de 5,5 M€ → plafond = 27 500 € (5 ‰ du CA > 20 000 €) → réduction de 60 % × 27 500 = **16 500 €** ; l'excédent de dons (18 500 €) est **reportable sur les 5 exercices suivants**.\n\n**À savoir** :\n- si la réduction excède l'impôt dû, le solde non imputé est utilisable sur les **5 années suivantes** ;\n- les dons en nature (mécénat de compétences, matériel) sont valorisés au coût de revient ;\n- **exclus** : les entreprises au régime **micro** (les dons sont réputés couverts par l'abattement forfaitaire) ;\n- le **parrainage/sponsoring** (contrepartie publicitaire proportionnée) n'est PAS du mécénat : c'est une charge déductible ordinaire, sans réduction d'impôt ;\n- déclaration à joindre : imprimé n° **2069-RCI**, et conserver les **reçus** délivrés par les organismes.",
      "sources": [
        { "label": "Mécénat d'entreprise : dons en faveur d'organismes sans but lucratif — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F22263" },
        { "label": "Article 238 bis du code général des impôts — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051217200" }
      ],
      "related": ["is-resultat-fiscal-charges", "is-cir", "is-micro-entreprise"]
    },
    {
      "id": "is-integration-fiscale",
      "title": "Intégration fiscale : le régime de groupe (détention 95 %, résultat d'ensemble)",
      "keywords": ["intégration fiscale", "groupe", "holding", "filiale", "95 %", "résultat d'ensemble", "société mère", "223 a", "consolidation", "dividendes intra-groupe"],
      "question": "Holding + filiales : l'intégration fiscale est-elle intéressante ?",
      "answer": "Le régime de groupe (CGI, art. 223 A et suivants) permet à une société mère d'être **seule redevable** de l'IS sur un **résultat d'ensemble** : les bénéfices et déficits des sociétés membres se compensent.\n\n**Conditions principales** :\n- la mère est soumise à l'IS et **détient au moins 95 %** du capital des filiales (directement ou indirectement), sans être elle-même détenue à 95 % ou plus par une autre société soumise à l'IS ;\n- les filiales sont soumises à l'IS et clôturent sur des **exercices de 12 mois** ;\n- **option** formalisée pour 5 ans, renouvelable, avec accord de chaque filiale.\n\n**Effets clés** :\n- **compensation** immédiate des résultats bénéficiaires et déficitaires au sein du groupe ;\n- **neutralisation** des opérations internes : plus/moins-values de cession intra-groupe, subventions d'abandon, provisions sur titres ou créances entre membres ;\n- les **dividendes intra-groupe** éligibles au régime mère-fille sont neutralisés (la quote-part de frais et charges sur ces flux a été supprimée par la loi de finances pour 2024 ; les autres distributions internes restent neutralisées à 99 %) ;\n- chaque filiale reste **solidaire** du paiement de l'IS du groupe à hauteur de l'impôt qu'elle aurait dû hors intégration ;\n- les **déficits antérieurs** d'une filiale (nés avant l'entrée dans le groupe) ne s'imputent que sur ses **propres bénéfices** futurs.\n\n**Attention au taux réduit 15 %** : pour une société membre d'un groupe, le CA retenu pour la condition des 10 M€ est **celui du groupe** (CE, 13/03/2025, n° 481 538).",
      "sources": [
        { "label": "Régime mère-fille et distributions intra-groupe (BOI-IS-BASE-10-10-20) — BOFiP", "url": "https://bofip.impots.gouv.fr/bofip/1926-PGP.html/identifiant%3DBOI-IS-BASE-10-10-20-20200415" },
        { "label": "Taux réduit d'IS et critère du chiffre d'affaires en groupe — impots.gouv.fr (actualité)", "url": "https://www.impots.gouv.fr/actualite/taux-reduit-dimpot-sur-les-societes-le-critere-du-chiffre-daffaires-revu-pour-les" },
        { "label": "France — Group taxation — PwC Worldwide Tax Summaries", "url": "https://taxsummaries.pwc.com/france/corporate/group-taxation" }
      ],
      "related": ["is-pme-fiscale", "is-dividendes", "is-deficits"]
    },
    {
      "id": "is-dividendes",
      "title": "Dividendes versés au dirigeant : PFU de 31,4 % (2026) ou option pour le barème",
      "keywords": ["dividendes", "pfu", "flat tax", "31,4 %", "30 %", "barème", "abattement 40 %", "distribution", "se verser", "gérant majoritaire", "prélèvements sociaux"],
      "question": "Comment sont imposés les dividendes que je me verse de ma société ?",
      "answer": "Après IS, les bénéfices distribués à un associé personne physique subissent une **seconde couche d'imposition** au niveau du foyer fiscal :\n\n**1. PFU (« flat tax ») — régime par défaut**\n- **31,4 % au total en 2026** : 12,8 % d'IR + **18,6 %** de prélèvements sociaux (la CSG sur les revenus du capital est passée de 9,2 % à 10,6 % avec la loi de financement de la sécurité sociale pour 2026 — le PFU était de 30 % jusqu'en 2025) ;\n- un **acompte de 12,8 %** (PFNL) est prélevé à la source lors du versement, puis régularisé l'année suivante ; **dispense** possible si le revenu fiscal de référence N-2 est < 50 000 € (personne seule) ou 75 000 € (couple) ;\n- **aucun abattement** au PFU.\n\n**2. Option pour le barème progressif (case 2OP, globale pour tous les revenus du capital)**\n- dividendes retenus après **abattement de 40 %**, plus **CSG déductible de 6,8 %** ;\n- souvent gagnant si votre TMI est de **0 % ou 11 %** ; simulation nécessaire à 30 % ; le PFU reprend l'avantage à 41/45 %.\n\n*Barème IR des revenus 2025 (déclaration 2026)* : 0 % jusqu'à 11 600 € ; 11 % jusqu'à 29 579 € ; 30 % jusqu'à 84 577 € ; 41 % jusqu'à 181 917 € ; 45 % au-delà.\n\n**Cas particulier — gérant majoritaire de SARL/EURL à l'IS** : la fraction des dividendes qui excède **10 % du capital + primes d'émission + comptes courants d'associé** est soumise aux **cotisations sociales TNS** (bien plus lourdes que les 18,6 %) au lieu des prélèvements sur le capital. En SAS/SASU, les dividendes ne supportent **pas de cotisations sociales** (mais ne créent aucun droit social).",
      "sources": [
        { "label": "Fiscalité de la SAS — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F36006" },
        { "label": "Fiscalité de la SARL — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F36211" }
      ],
      "related": ["is-eurl-sasu", "is-taux-normal-reduit", "is-integration-fiscale"]
    },
    {
      "id": "is-eurl-sasu",
      "title": "EURL ou SASU : IS ou IR ? Régimes par défaut, options et arbitrage dirigeant",
      "keywords": ["eurl", "sasu", "is ou ir", "option", "statut", "gérant", "président", "assimilé salarié", "tns", "rémunération", "créer ma boîte", "unipersonnelle"],
      "question": "EURL ou SASU : vaut-il mieux être imposé à l'IS ou à l'IR ?",
      "answer": "**Régimes par défaut et options** :\n\n| | EURL (associé unique personne physique) | SASU |\n|---|---|---|\n| Régime par défaut | **IR** (bénéfice imposé entre vos mains, BIC/BNC/BA) | **IS** |\n| Option possible | Option pour l'**IS** (renonciation possible jusqu'au 5e exercice, ensuite irrévocable) | Option pour l'**IR** (CGI, art. 1655 ter) : 5 exercices max, réservée aux sociétés de moins de 5 ans, non cotées, < 50 salariés, CA ou bilan < 10 M€, capital détenu à 50 % par des personnes physiques dont 34 % par le(s) dirigeant(s) |\n\n**Conséquences dirigeant** :\n- **SASU (IS)** : le président est **assimilé salarié** (régime général) ; sa rémunération est **déductible** du résultat ; les dividendes ne supportent **pas de cotisations sociales** (mais pas de protection sociale associée) ;\n- **EURL à l'IS** : le gérant associé unique relève des **TNS** (cotisations sociales des indépendants, calculées sur la rémunération) ; rémunération déductible ; fraction des dividendes > 10 % du capital + primes + comptes courants **assujettie aux cotisations TNS** ;\n- **EURL à l'IR** : pas de résultat « société » distinct — le bénéfice est imposé directement entre vos mains, avec les cotisations TNS sur la totalité du bénéfice.\n\n**Lecture rapide** : l'IS devient intéressant quand vous **réinvestissez** les bénéfices (taxés à 15/25 % au lieu de votre TMI) et vous versez une rémunération « optimale » ; l'IR convient si vous consommez tout le bénéfice ou si les premières années sont déficitaires (déficits imputables sur vos revenus professionnels de même catégorie). **Les micro-entrepreneurs ne peuvent PAS opter pour l'IS.**",
      "sources": [
        { "label": "Fiscalité de l'EURL — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F36212" },
        { "label": "Fiscalité de la SAS — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F36006" },
        { "label": "Impôt sur les sociétés (IS) : taux, déclaration, paiement — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23575" }
      ],
      "related": ["is-dividendes", "is-micro-entreprise", "is-taux-normal-reduit"]
    },
    {
      "id": "is-micro-entreprise",
      "title": "Micro-entreprise : seuils 2026 (203 100 € / 83 600 €) et abattements 71 / 50 / 34 %",
      "keywords": ["micro-entreprise", "auto-entrepreneur", "seuil", "203 100", "83 600", "micro-bic", "micro-bnc", "abattement", "freelance", "dépassement", "versement libératoire"],
      "question": "Quels sont les seuils de la micro-entreprise et les abattements en 2026 ?",
      "answer": "Le régime micro-fiscal relève de l'**IR** (jamais de l'IS — option impossible). S'applique si le CA HT n'a pas dépassé les seuils **2 années de suite** (N-1 et N-2).\n\n**Seuils de CA (revenus 2026)** :\n\n| Activité | Seuil 2026 (2025 à titre de repère) | Abattement forfaitaire |\n|---|---|---|\n| Ventes de marchandises, hébergement (hors meublés de tourisme) — micro-BIC | **203 100 €** (188 700 €) | **71 %** |\n| Prestations de services commerciales/artisanales — micro-BIC | **83 600 €** (77 700 €) | **50 %** |\n| Activités libérales — micro-BNC | **83 600 €** (77 700 €) | **34 %** |\n| Meublés de tourisme **classés**, chambres d'hôtes | 83 600 € | 50 % |\n| Meublés de tourisme **non classés** | **15 000 €** | 30 % |\n\n(abattement minimal de 305 € ; taux d'abattement applicables aux revenus 2025 déclarés en 2026)\n\n**Règles clés** :\n- **dépassement** : la sortie vers un régime réel n'intervient que si un seuil est dépassé **2 années consécutives**, au 1er janvier suivant la 2e année (ex. dépassements 2025 + 2026 → régime réel au 01/01/2027) ; année de création : seuil **proratisé** ;\n- **activité mixte** : double seuil (global ventes + seuil services) ;\n- **versement libératoire de l'IR** (option, sous condition de revenu fiscal de référence N-2) : 1 % (ventes), 1,7 % (services BIC), 2,2 % (BNC) du CA ;\n- depuis le 01/01/2026, les loueurs de **meublés de tourisme non classés** ne relèvent plus du micro-social (seuil social de 23 000 € incompatible avec le plafond de 15 000 €) ;\n- la micro-entreprise bénéficie en principe de la **franchise en base de TVA** (voir la fiche du domaine TVA).",
      "sources": [
        { "label": "Régime fiscal de la micro-entreprise — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23267" },
        { "label": "Je suis micro-entrepreneur, puis-je déduire des charges ? — impots.gouv.fr (Professionnel)", "url": "https://www.impots.gouv.fr/professionnel/questions/je-suis-micro-entrepreneur-puis-je-deduire-des-charges" },
        { "label": "Dépassement des seuils de la micro-entreprise — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F32353" }
      ],
      "related": ["is-eurl-sasu", "is-tva-societe", "is-mecenat"]
    },
    {
      "id": "is-cfe-cvae",
      "title": "CFE et CVAE : la contribution économique territoriale (CET) en 2026",
      "keywords": ["cfe", "cvae", "cet", "cotisation foncière", "valeur ajoutée", "impôts locaux", "taxe locale", "500 000", "plafonnement", "décembre"],
      "question": "CFE et CVAE : que doit payer ma société en 2026 ?",
      "answer": "La **contribution économique territoriale (CET)** regroupe deux impôts locaux :\n\n**CFE — cotisation foncière des entreprises**\n- assise sur la **valeur locative foncière** des biens passibles de taxe foncière, taux voté par la commune/EPCI ; avis à payer en principe pour le **15 décembre** ;\n- **exonération l'année de création**, base **réduite de moitié la 2e année** ;\n- **exonérée si CA ≤ 5 000 €** ; une **cotisation minimum** peut être fixée par la commune.\n\n**CVAE — cotisation sur la valeur ajoutée des entreprises**\n- redevable au titre de 2026 si **CA HT > 500 000 €** (déclaration n° 1330 dès 152 500 € de CA) ;\n- taux **progressif selon le CA** (appliqué à la valeur ajoutée produite) :\n\n| CA HT | Taux effectif 2026 |\n|---|---|\n| ≤ 500 000 € | 0 % |\n| 500 000 € – 3 M€ | 0,094 % × (CA − 500 000) / 2,5 M€ |\n| 3 – 10 M€ | 0,094 % + 0,169 % × (CA − 3 M€) / 7 M€ |\n| 10 – 50 M€ | 0,263 % + 0,019 % × (CA − 10 M€) / 40 M€ |\n| > 50 M€ | **0,28 %** |\n\n- **dégrèvement de 188 €** si CA < 2 M€ ; CVAE **non due si ≤ 63 €** ;\n- la suppression de la CVAE a été **reportée à 2030** (loi de finances pour 2025) : le taux reste à son niveau 2024 en 2026-2027 (0,28 % max), puis baisse à 0,19 % (2028) et 0,09 % (2029) ;\n- la CVAE n'est **plus déductible** du résultat IS (exercices clos depuis le 31/12/2022).\n\n**Plafonnement** : la CET totale peut être plafonnée à **1,531 % de la valeur ajoutée** (2026 et 2027), sur demande de dégrèvement auprès du SIE (CGI, art. 1647 B sexies).",
      "sources": [
        { "label": "Cotisation sur la valeur ajoutée des entreprises (CVAE) — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23546" },
        { "label": "CVAE — Liquidation (BOI-CVAE-LIQ-10) — BOFiP", "url": "https://bofip.impots.gouv.fr/bofip/839-PGP.html/identifiant%3DBOI-CVAE-LIQ-10-20251119" }
      ],
      "related": ["is-taux-normal-reduit", "is-micro-entreprise"]
    },
    {
      "id": "is-tva-societe",
      "title": "TVA côté société : collectée sur les ventes, déductible sur les achats",
      "keywords": ["tva", "collectée", "déductible", "crédit de tva", "remboursement", "facture", "franchise", "régime réel", "ca12", "reverser"],
      "question": "Comment fonctionne la TVA pour ma société (collectée vs déductible) ?",
      "answer": "La TVA est en principe **neutre** pour l'entreprise : elle la **collecte** sur ses ventes et prestations, la **déduit** sur ses achats professionnels, et reverse le **solde** à l'État :\n\n`TVA à payer = TVA collectée (ventes) − TVA déductible (achats)`\n\n**Règles essentielles** :\n- la déduction exige une **facture** conforme mentionnant la TVA, et une dépense **nécessaire à l'exploitation** ;\n- **exigibilité** : livraison pour les biens, encaissement pour les services (option possible pour les **débits** = exigibilité à la facture) ;\n- si TVA déductible > TVA collectée → **crédit de TVA**, reportable sur les périodes suivantes ou **remboursable** sur demande ;\n- exclusions partielles de déduction : **véhicules de tourisme**, carburants (plafonds), dépenses somptuaires…\n\n**Votre régime de TVA** (seuils en vigueur en 2026) :\n- **franchise en base** (facturation HT, « TVA non applicable — art. 293 B du CGI », pas de déduction possible) : CA < **85 000 €** (commerce/hébergement) ou **37 500 €** (services) — seuils refondus par la loi n° 2025-1044 du 03/11/2025 ;\n- **réel simplifié** (CA12 annuelle) : jusqu'à 945 000 € / 286 000 € et TVA annuelle < 15 000 € ;\n- **réel normal** (CA3 mensuelle ou trimestrielle) au-delà.\n\n👉 **Pour les taux de TVA (20 %, 10 %, 5,5 %, 2,1 %), la franchise en base détaillée et les obligations de facturation, voir la fiche dédiée du domaine « TVA » de FiscChat.**",
      "sources": [
        { "label": "Déduction de la TVA sur les achats professionnels — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F23569" },
        { "label": "Fiscalité de la SARL (régimes de TVA) — Entreprendre.Service-Public", "url": "https://entreprendre.service-public.fr/vosdroits/F36211" }
      ],
      "related": ["is-micro-entreprise", "is-resultat-fiscal-charges"]
    }
  ]
}
;

export default domain;
