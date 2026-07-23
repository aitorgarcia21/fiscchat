import type { KbDomain } from "@/types/kb";

const domain: KbDomain = {
  "domain": "tva",
  "label": "TVA",
  "updatedAt": "2026-07",
  "entries": [
    {
      "id": "tva-taux-normal-20",
      "title": "Taux normal de TVA : 20 %",
      "keywords": [
        "taux normal",
        "20%",
        "TVA 20",
        "HT",
        "TTC",
        "calcul TVA",
        "électricité",
        "gaz"
      ],
      "question": "Qu'est-ce que le taux normal de TVA de 20 % et à quoi s'applique-t-il ?",
      "answer": "Le **taux normal de TVA est fixé à 20 %** (CGI, art. 278). C'est le taux **par défaut** : il s'applique à toutes les ventes de biens et prestations de services pour lesquelles aucun autre taux n'est expressément prévu.\n\n**Exemples d'opérations au taux de 20 % :**\n\n- Prestations de services (conseil, informatique, comptabilité, juridique, publicité…) ;\n- Vente de produits manufacturés, équipements, matériels, vêtements, cosmétiques ;\n- Véhicules automobiles, produits de luxe ;\n- Boissons alcoolisées (y compris au restaurant) ;\n- Travaux de construction neuve ;\n- Locations de locaux professionnels soumises à TVA sur option.\n\n**Point d'actualité 2025-2026 — énergie :** depuis le **1er août 2025**, les abonnements au gaz et à l'électricité, auparavant au taux réduit de 5,5 %, sont soumis au taux normal de **20 %**, comme le reste de la facture d'énergie (art. 20 de la loi n° 2025-127 du 14 février 2025 de finances pour 2025, modifiant le B de l'art. 278-0 bis du CGI). La loi de finances pour 2026 a maintenu ce taux unique de 20 % sur l'ensemble des factures de gaz et d'électricité.\n\n**Calcul :** TTC = HT × 1,20 · HT = TTC / 1,20.",
      "sources": [
        {
          "label": "economie.gouv.fr — Taux de TVA en vigueur en France et dans l'UE",
          "url": "https://www.economie.gouv.fr/cedef/taux-tva-france-et-union-europeenne"
        },
        {
          "label": "Sénat — Réponse ministérielle sur la TVA des factures d'énergie (11/09/2025)",
          "url": "https://www.senat.fr/questions/base/2025/qSEQ250605270.html"
        },
        {
          "label": "Code général des impôts, art. 278 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-taux-intermediaire-10",
        "tva-taux-reduit-55",
        "tva-champ-territorialite"
      ]
    },
    {
      "id": "tva-taux-intermediaire-10",
      "title": "Taux intermédiaire de TVA : 10 %",
      "keywords": [
        "taux intermédiaire",
        "10%",
        "TVA 10",
        "restaurant",
        "travaux",
        "transport",
        "hôtel",
        "HT",
        "TTC"
      ],
      "question": "Quels biens et services relèvent du taux intermédiaire de TVA de 10 % ?",
      "answer": "Le **taux intermédiaire de 10 %** s'applique à une liste limitative d'opérations (CGI, art. 278 bis, 278 quater, 278 sexies A, 278 septies et 279).\n\n**Principaux exemples :**\n\n- **Restauration** : ventes à consommer sur place ou à emporter de produits alimentaires préparés (les boissons alcoolisées restent à 20 %) ;\n- **Hébergement** : hôtels, locations meublées de tourisme, campings classés ;\n- **Transport de voyageurs** (train, bus, car…) ;\n- **Travaux dans les logements anciens** (achevés depuis plus de 2 ans) : travaux d'amélioration, de transformation, d'aménagement ou d'entretien qui ne relèvent pas du taux de 5,5 % ;\n- **Médicaments non remboursables** par la Sécurité sociale ;\n- **Produits agricoles non transformés**, bois de chauffage, engrais biologiques ;\n- Droits d'entrée des musées, zoos, monuments, établissements thermaux, foires, salons et manèges forains ;\n- Traitement des déchets ménagers ;\n- Rémunérations des droits d'auteur cédés par les auteurs.\n\n**Attention :** en cas de doute entre 10 % et 20 %, c'est le taux normal qui s'applique ; la liste du taux intermédiaire est d'interprétation stricte.\n\n**Calcul :** TTC = HT × 1,10 · HT = TTC / 1,10.",
      "sources": [
        {
          "label": "economie.gouv.fr — Taux de TVA en vigueur en France et dans l'UE",
          "url": "https://www.economie.gouv.fr/cedef/taux-tva-france-et-union-europeenne"
        },
        {
          "label": "Code général des impôts, art. 278 bis et 279 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-taux-normal-20",
        "tva-taux-reduit-55",
        "tva-operations-immobilieres"
      ]
    },
    {
      "id": "tva-taux-reduit-55",
      "title": "Taux réduit de TVA : 5,5 %",
      "keywords": [
        "taux réduit",
        "5,5%",
        "TVA 5,5",
        "alimentation",
        "livres",
        "rénovation énergétique",
        "photovoltaïque",
        "HT",
        "TTC"
      ],
      "question": "Quels biens et services bénéficient du taux réduit de TVA de 5,5 % ?",
      "answer": "Le **taux réduit de 5,5 %** concerne les produits et services de première nécessité ou d'intérêt social et environnemental (CGI, art. 278-0 bis, 278-0 bis A et 278 sexies).\n\n**Principaux exemples :**\n\n- **Produits alimentaires** destinés à la consommation humaine (hors confiserie, margarine, caviar et boissons alcoolisées) ;\n- **Livres** sur tout support (papier ou numérique) ;\n- **Cantines scolaires** (fourniture de repas) ;\n- **Équipements et services pour personnes handicapées** ;\n- Produits de protection hygiénique féminine et préservatifs ;\n- **Travaux d'amélioration de la qualité énergétique** des logements achevés depuis plus de 2 ans (isolation, chauffage performant, énergies renouvelables…) ;\n- **Photovoltaïque résidentiel** : depuis le 1er octobre 2025, la livraison et l'installation d'équipements photovoltaïques ≤ 9 kWc dans un logement relèvent du taux de 5,5 %, sous conditions environnementales des modules et d'installation d'un système gestionnaire d'énergie (arrêté du 8 septembre 2025) ; l'ancien taux de 10 % a disparu à cette date ;\n- Fourniture de chaleur issue d'énergies renouvelables ;\n- Billetterie de spectacles vivants et de cinéma ;\n- Logements sociaux ou d'urgence, accession sociale à la propriété ;\n- Livraisons d'œuvres d'art par leur auteur ou ses ayants droit.\n\n**Rappel :** depuis le 1er août 2025, les **abonnements au gaz et à l'électricité ne sont plus à 5,5 %** mais au taux normal de 20 %.\n\n**Calcul :** TTC = HT × 1,055 · HT = TTC / 1,055.",
      "sources": [
        {
          "label": "economie.gouv.fr — Taux de TVA en vigueur en France et dans l'UE",
          "url": "https://www.economie.gouv.fr/cedef/taux-tva-france-et-union-europeenne"
        },
        {
          "label": "Code général des impôts, art. 278-0 bis — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        },
        {
          "label": "BOFiP — Bulletin officiel des finances publiques",
          "url": "https://bofip.impots.gouv.fr/"
        }
      ],
      "related": [
        "tva-taux-intermediaire-10",
        "tva-taux-particulier-21",
        "tva-taux-normal-20"
      ]
    },
    {
      "id": "tva-taux-particulier-21",
      "title": "Taux particulier de TVA : 2,1 %",
      "keywords": [
        "taux particulier",
        "super réduit",
        "2,1%",
        "TVA 2,1",
        "médicaments",
        "presse",
        "spectacles",
        "HT",
        "TTC"
      ],
      "question": "À quoi s'applique le taux particulier (super réduit) de TVA de 2,1 % ?",
      "answer": "Le **taux particulier de 2,1 %**, le plus bas de France métropolitaine, est réservé à quelques catégories limitativement énumérées (CGI, art. 281 quater, 281 sexies et 281 octies).\n\n**Opérations concernées :**\n\n- **Médicaments remboursables** par la Sécurité sociale (les médicaments non remboursables sont au taux de 10 %) et produits sanguins d'origine humaine ;\n- **Publications de presse** (papier et en ligne) inscrites à la Commission paritaire des publications et agences de presse (CPPAP) ;\n- **Premières représentations** de certains spectacles vivants (théâtre, cirque, dans la limite des 140 premières représentations d'œuvres nouvelles, sous conditions) ;\n- Ventes d'**animaux vivants de boucherie et de charcuterie** à des personnes non assujetties à la TVA.\n\n**À noter :** des taux spécifiques s'appliquent en Corse (CGI, art. 297 : 13 %, 10 %, 2,1 %, 0,9 %) et dans les départements d'outre-mer (CGI, art. 294 et suivants : taux normal de 8,5 % notamment).\n\n**Calcul :** TTC = HT × 1,021 · HT = TTC / 1,021.",
      "sources": [
        {
          "label": "economie.gouv.fr — Taux de TVA en vigueur en France et dans l'UE",
          "url": "https://www.economie.gouv.fr/cedef/taux-tva-france-et-union-europeenne"
        },
        {
          "label": "Code général des impôts, art. 281 quater et suivants — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-taux-reduit-55",
        "tva-taux-intermediaire-10"
      ]
    },
    {
      "id": "tva-franchise-en-base",
      "title": "Franchise en base de TVA : seuils 2025-2026",
      "keywords": [
        "franchise en base",
        "seuil",
        "micro-entreprise",
        "auto-entrepreneur",
        "TVA non applicable",
        "293 B",
        "facturer sans TVA",
        "réforme 25000"
      ],
      "question": "Quels sont les seuils de la franchise en base de TVA en 2026 et que s'est-il passé avec la réforme à 25 000 € ?",
      "answer": "La **franchise en base** (CGI, art. 293 B) dispense les petites entreprises de facturer et de déclarer la TVA — en contrepartie, elles **ne récupèrent pas** la TVA sur leurs achats.\n\n**Seuils applicables en 2026 (inchangés depuis 2025, chiffre d'affaires HT) :**\n\n| Activité | Seuil de base (CA N-1) | Seuil majoré (CA N en cours) |\n|---|---|---|\n| Ventes de marchandises, ventes à consommer sur place, hébergement | 85 000 € | 93 500 € |\n| Prestations de services, professions libérales | 37 500 € | 41 250 € |\n| Avocats (activités réglementées), auteurs, artistes-interprètes | 50 000 € | 55 000 € |\n| Autres activités des avocats, auteurs et artistes | 35 000 € | 38 500 € |\n\n**Sortie de franchise :** dépassement du seuil de base → TVA due à compter du **1er janvier suivant** ; dépassement du seuil majoré en cours d'année → TVA due **dès le 1er jour du dépassement** (factures rectificatives). En année de création, le CA est calculé au prorata temporis.\n\n**La réforme à 25 000 € est définitivement abandonnée :** la loi de finances pour 2025 (art. 32) avait institué un seuil unique de 25 000 € au 1er mars 2025 ; suspendue en 2025 face à la mobilisation des professionnels, la mesure a été **abrogée par la loi n° 2025-1044 du 3 novembre 2025**. Le nouveau projet du PLF 2026 (seuil à 37 500 €, art. 25) a été supprimé à l'unanimité par le Parlement fin 2025 : **les seuils historiques restent donc applicables en 2026**.\n\n**Points pratiques :**\n\n- Mention obligatoire sur les factures : **« TVA non applicable – article 293 B du CGI »** (CGI, art. 293 E) ;\n- L'entreprise peut **opter pour le paiement de la TVA** (CGI, art. 293 F) : effet au 1er jour du mois de la demande, option de 2 ans reconductible — utile pour récupérer la TVA sur les investissements ;\n- Certaines opérations sont exclues de la franchise (CGI, art. 293 C) : opérations immobilières de production/livraison d'immeubles, opérations sous option, livraisons intracommunautaires de moyens de transport neufs ;\n- Depuis 2025, une **franchise européenne** est possible dans les autres États membres si le CA union européenne ne dépasse pas 100 000 € (notification préalable).",
      "sources": [
        {
          "label": "entreprendre.service-public.gouv.fr — Franchise en base de TVA (vérifié le 01/01/2026)",
          "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F21746"
        },
        {
          "label": "economie.gouv.fr — Entreprises : pouvez-vous bénéficier de la franchise de TVA ?",
          "url": "https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/entreprises-pouvez-vous-beneficier-de-la-franchise-de-tva"
        },
        {
          "label": "Code général des impôts, art. 293 B — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-regimes-et-declarations",
        "tva-factures-mentions-obligatoires",
        "tva-deduction-conditions-coefficient"
      ]
    },
    {
      "id": "tva-champ-territorialite",
      "title": "Champ d'application et territorialité de la TVA",
      "keywords": [
        "champ d'application",
        "assujetti",
        "territorialité",
        "B2B",
        "B2C",
        "intracommunautaire",
        "export",
        "opérations imposables"
      ],
      "question": "Quelles opérations sont soumises à la TVA en France et comment détermine-t-on le lieu d'imposition ?",
      "answer": "**Le champ d'application (CGI, art. 256 et 256 A) :** la TVA s'applique aux livraisons de biens et prestations de services réalisées à titre onéreux par un **assujetti**, c'est-à-dire toute personne qui effectue **de manière indépendante** une activité économique (industrielle, commerciale, artisanale, libérale ou agricole), quel que soit le statut juridique ou le résultat dégagé. Sont aussi imposables les **acquisitions intracommunautaires** et les **importations**. Les salariés agissant en cette qualité sont hors champ (CGI, art. 256 B).\n\n**La territorialité — où l'opération est-elle taxée ? (CGI, art. 259 et 259 A) :**\n\n| Opération | Lieu d'imposition |\n|---|---|\n| Livraison de biens (vente) | Lieu où se trouve le bien au moment de la livraison (au départ en cas de transport) |\n| Prestation de services **B2B** (client assujetti) | Lieu d'établissement du **preneur** (le client autoliquide si le prestataire est étranger) |\n| Prestation de services **B2C** (client particulier) | Lieu d'établissement du **prestataire** (principe) |\n| Prestations se rattachant à un immeuble | Lieu où est situé l'immeuble |\n| Location de moyens de transport de courte durée | Lieu de mise à disposition |\n| Restaurant, transport, activités culturelles | Lieu d'exécution matérielle |\n| Services électroniques, ventes à distance B2C | Pays du consommateur (voir guichet unique OSS) |\n\n**Conséquences pratiques :** une prestation intellectuelle facturée par un prestataire français à un client assujetti établi dans l'UE est **hors champ français** : facture HT, TVA autoliquidée par le client. À l'export hors UE, pas de TVA française ; à l'import, la TVA est due en France (autoliquidation sur la CA3 pour les assujettis).",
      "sources": [
        {
          "label": "Code général des impôts, art. 256, 256 A, 259 et 259 A — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        },
        {
          "label": "BOFiP — TVA, champ d'application et territorialité",
          "url": "https://bofip.impots.gouv.fr/"
        }
      ],
      "related": [
        "tva-autoliquidation",
        "tva-ecommerce-oss-ioss",
        "tva-taux-normal-20"
      ]
    },
    {
      "id": "tva-deduction-conditions-coefficient",
      "title": "TVA déductible : conditions et coefficient de déduction",
      "keywords": [
        "TVA déductible",
        "récupérer la TVA",
        "droit à déduction",
        "coefficient de déduction",
        "prorata",
        "assujetti partiel",
        "régularisation"
      ],
      "question": "Dans quelles conditions une entreprise peut-elle déduire (récupérer) la TVA sur ses achats ?",
      "answer": "La TVA ayant grevé les biens et services acquis pour l'entreprise est **déductible** de la TVA collectée (CGI, art. 271), ce qui rend la taxe neutre pour l'entreprise. **Conditions de fond et de forme :**\n\n- La dépense est affectée à des **opérations imposables** (ouvrant droit à déduction) ;\n- L'entreprise dispose d'un **justificatif** : facture en bonne et due forme au nom de l'entreprise (ou déclaration en douane à l'import) ;\n- La taxe est **devenue exigible** chez le fournisseur (débit ou encaissement selon la nature de l'opération).\n\n**Le coefficient de déduction (CGI, ann. II, art. 205 et 206) :** la TVA n'est déductible qu'à hauteur du produit de trois coefficients :\n\n- **Coefficient d'assujettissement** : proportion d'utilisation du bien pour des opérations imposables (ex. véhicule mixte pro/privé) ;\n- **Coefficient de taxation** : part du bien affectée à des opérations ouvrant droit à déduction ;\n- **Coefficient d'admission** : 1 en principe, 0 pour les biens exclus par la loi (véhicules de tourisme…).\n\nL'entreprise réalisant à la fois des opérations taxées et exonérées (**assujetti partiel**) applique un **prorata de déduction** = CA ouvrant droit à déduction / CA total, arrondi au centième supérieur, calculé provisionnellement puis définitivement.\n\n**Régularisations (CGI, ann. II, art. 207) :** le droit à déduction est suivi dans le temps — sur **20 ans pour les immeubles** et **5 ans pour les biens meubles** (reprise ou reversement par vingtièmes ou cinquièmes si les conditions changent, ex. vente d'un bien en exonération).",
      "sources": [
        {
          "label": "Code général des impôts, art. 271 et ann. II, art. 205 à 207 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        },
        {
          "label": "BOFiP — TVA, droit à déduction (BOI-TVA-DED)",
          "url": "https://bofip.impots.gouv.fr/"
        }
      ],
      "related": [
        "tva-exclusions-vehicules-carburants",
        "tva-credit-remboursement",
        "tva-franchise-en-base"
      ]
    },
    {
      "id": "tva-exclusions-vehicules-carburants",
      "title": "Exclusions du droit à déduction : véhicules de tourisme et carburants",
      "keywords": [
        "véhicule de tourisme",
        "voiture",
        "carburant",
        "essence",
        "gazole",
        "diesel",
        "récupérer la TVA",
        "LLD",
        "TVA non déductible"
      ],
      "question": "Peut-on récupérer la TVA sur une voiture et sur les carburants ?",
      "answer": "**Véhicules de tourisme : exclusion de principe.** La TVA sur l'**achat, la location (LLD, LOA), l'entretien et les réparations** des véhicules conçus pour le transport de personnes (voitures particulières) est **exclue du droit à déduction** (CGI, ann. II, art. 206), même en cas d'usage professionnel exclusif. Exceptions : taxis, VTC, auto-écoles, véhicules destinés à la revente (concessionnaires), location de voitures. À l'inverse, les **véhicules utilitaires** (camionnettes, fourgons, catégorie N1) ouvrent droit à déduction à 100 %.\n\n**Carburants : déduction partielle ou totale selon le cas** (règles alignées essence/gazole depuis le 1er janvier 2022) :\n\n| Énergie | Véhicule de tourisme | Véhicule utilitaire |\n|---|---|---|\n| Essence, gazole, superéthanol E85 | 80 % | 100 % |\n| GPL, GNV (liquéfiés) | 100 % | 100 % |\n| Électricité (recharge) | 100 % | 100 % |\n\nLa TVA sur les hydrocarbures à l'état gazeux est admise à 100 % si le véhicule ouvre lui-même droit à déduction, sinon limitée à 50 %.\n\n**Autres exclusions classiques (CGI, ann. II, art. 206) :**\n\n- **Frais d'hébergement** des dirigeants et salariés (hôtel) — sauf hébergement de tiers (clients invités) ;\n- **Cadeaux** d'une valeur supérieure à **73 € TTC par an et par bénéficiaire** ;\n- **Transport de personnes** : la TVA sur les billets de train et d'avion n'est pas récupérable ;\n- Biens et services sans lien avec l'activité ou affectés à des opérations exonérées.",
      "sources": [
        {
          "label": "Code général des impôts, ann. II, art. 206 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        },
        {
          "label": "BOFiP — TVA, dépenses exclues du droit à déduction (BOI-TVA-DED-30)",
          "url": "https://bofip.impots.gouv.fr/"
        }
      ],
      "related": [
        "tva-deduction-conditions-coefficient",
        "tva-credit-remboursement"
      ]
    },
    {
      "id": "tva-autoliquidation",
      "title": "Autoliquidation de la TVA (sous-traitance bâtiment, importations, intracommunautaire)",
      "keywords": [
        "autoliquidation",
        "auto-liquidation",
        "sous-traitance",
        "bâtiment",
        "BTP",
        "importation",
        "reverse charge",
        "283-2 nonies",
        "CA3"
      ],
      "question": "Qu'est-ce que l'autoliquidation de la TVA et dans quels cas s'applique-t-elle ?",
      "answer": "L'**autoliquidation** inverse le redevable de la taxe : ce n'est plus le fournisseur qui collecte la TVA, mais le **client (preneur) assujetti** qui la déclare et la paie directement (CGI, art. 283). Le fournisseur facture **hors taxe** avec la mention **« Autoliquidation »**.\n\n**1. Sous-traitance dans le bâtiment (CGI, art. 283-2 nonies, depuis 2014).** Obligatoire lorsque : un contrat de **sous-traitance** (loi du 31 décembre 1975) lie deux entreprises assujetties établies en France, pour des **travaux immobiliers** (construction, réparation, nettoyage, entretien, transformation, démolition). Le sous-traitant facture HT ; le donneur d'ordre déclare la TVA sur sa CA3 (ligne « autres opérations imposables ») et la déduit simultanément s'il a droit à déduction complet — opération neutre en trésorerie. Hors champ : vente directe à un particulier, livraison de matériaux sans pose, location de matériel, prestations intellectuelles (maîtrise d'œuvre).\n\n**2. Opérations avec l'étranger.** Les acquisitions intracommunautaires de biens et les prestations B2B reçues de fournisseurs non établis en France sont autoliquidées par le client identifié à la TVA en France (CGI, art. 283-2 et art. 283, 1).\n\n**3. Importations (autoliquidation généralisée, « ATVAI »).** Depuis le **1er janvier 2022**, tout redevable identifié à la TVA en France autoliquide **obligatoirement** la TVA à l'importation sur sa **déclaration CA3** au lieu de la payer en douane (CGI, art. 293 A et 1695). La CA3 est **pré-remplie le 14 du mois suivant** à partir des déclarations en douane ; le dépôt est décalé au **24 du mois**. Attention : les entreprises au régime simplifié d'imposition doivent opter pour le réel normal (CGI, ann. II, art. 204 quater) ; les entreprises en franchise en base paient la TVA à la douane sans pouvoir la déduire.",
      "sources": [
        {
          "label": "impots.gouv.fr — Notice « TVA à l'importation » (autoliquidation)",
          "url": "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/210_declarer_payer/tva_a_limportation_-_notice.pdf"
        },
        {
          "label": "BOFiP — BOI-TVA-DECLA-10-10-20, redevable de la TVA",
          "url": "https://bofip.impots.gouv.fr/bofip/3218-PGP.html/identifiant=BOI-TVA-DECLA-10-10-20-20200311"
        },
        {
          "label": "Code général des impôts, art. 283 et 283-2 nonies — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-champ-territorialite",
        "tva-regimes-et-declarations",
        "tva-factures-mentions-obligatoires"
      ]
    },
    {
      "id": "tva-regimes-et-declarations",
      "title": "Régimes d'imposition et déclarations de TVA : réel normal, réel simplifié, mini-réel, CA3, CA12",
      "keywords": [
        "régime réel normal",
        "réel simplifié",
        "mini-réel",
        "CA3",
        "CA12",
        "acompte",
        "déclaration TVA",
        "RSI",
        "option",
        "calendrier fiscal",
        "3310",
        "3517"
      ],
      "question": "Quels sont les régimes d'imposition à la TVA, leurs seuils, et comment déclare-t-on et paie-t-on la taxe (CA3, CA12, acomptes) ?",
      "answer": "**Quatre régimes coexistent**, selon le chiffre d'affaires (CA HT) et l'option de l'entreprise :\n\n| Régime | Conditions | Déclaration |\n|---|---|---|\n| **Franchise en base** | CA ≤ 85 000 € (ventes/hébergement) ou 37 500 € (services) | Aucune |\n| **Mini-réel** | Option des entreprises relevant du réel simplifié (ou en dessous) qui souhaitent déposer des CA3 (CGI, ann. II, art. 204 ter) | CA3 mensuelle ou trimestrielle |\n| **Réel simplifié d'imposition (RSI)** | CA entre 85 000 et **840 000 €** (ventes/hébergement) ou entre 37 500 et **254 000 €** (services), et TVA annuelle < **15 000 €** | CA12 annuelle + 2 acomptes |\n| **Réel normal** | Au-delà des seuils du RSI, ou sur option | CA3 mensuelle (trimestrielle si TVA < 4 000 €/an) |\n\n**Tolérance du RSI :** le régime est conservé si le CA dépasse le plafond une seule année sans excéder les seuils majorés de **925 000 €** (ventes) et **287 000 €** (services) ; au-delà, bascule au réel normal dès le 1er jour de l'exercice en cours (et au 1er janvier suivant après 2 années de dépassement).\n\n**Déclaration CA3 (n° 3310-CA3-SD) — réel normal et mini-réel :**\n\n- **Mensuelle** par défaut, télétransmise entre le **15 et le 24 du mois suivant** selon une date personnalisée (consultable dans l'espace professionnel ; le 24 pour les importateurs) ;\n- **Trimestrielle** possible lorsque la TVA exigible annuelle est inférieure à **4 000 €** ; la TVA due est télépayée au dépôt.\n\n**Déclaration CA12 (n° 3517-S-SD) — réel simplifié :**\n\n- Une seule déclaration annuelle, au plus tard le **2e jour ouvré suivant le 1er mai** pour les exercices au 31 décembre (CA12) ; dans les **3 mois de la clôture** pour les exercices décalés (CA12E) ;\n- **Deux acomptes semestriels** calculés sur la TVA due l'année précédente : **55 % en juillet** et **40 % en décembre** (avis d'acompte n° 3514) ; le solde est régularisé sur la CA12 ;\n- **Dispense d'acomptes** si la TVA due l'année précédente est inférieure à **1 000 €** ; les entreprises nouvelles fixent leurs acomptes à au moins 80 % de l'impôt réellement dû du semestre ; modulation possible en cas de variation prévisionnelle de plus de 10 %.\n\n**Choix stratégique :** la franchise simplifie mais prive du droit à déduction ; le mini-réel/réel normal accélère le remboursement des crédits de TVA ; le RSI allège les obligations déclaratives. Toute option se formule auprès du SIE via l'espace professionnel impots.gouv.fr.\n\n**Sanctions en cas de retard :** majoration de 10 % (40 % après mise en demeure, 80 % en cas d'activité occulte) et intérêts de retard de 0,20 % par mois (CGI, art. 1727 et 1728).",
      "sources": [
        {
          "label": "impots.gouv.fr — TVA : régimes et déclarations",
          "url": "https://www.impots.gouv.fr/professionnel/tva"
        },
        {
          "label": "entreprendre.service-public.gouv.fr — Franchise en base de TVA",
          "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F21746"
        },
        {
          "label": "Code général des impôts, art. 287, 302 septies A et 1695 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-franchise-en-base",
        "tva-credit-remboursement",
        "tva-autoliquidation"
      ]
    },
    {
      "id": "tva-exonerations-article-261",
      "title": "Les exonérations de TVA de l'article 261 du CGI (médical, formation, banque…)",
      "keywords": [
        "exonération",
        "article 261",
        "médical",
        "médecin",
        "formation",
        "banque",
        "assurance",
        "location nue",
        "hors champ",
        "pas de TVA"
      ],
      "question": "Quelles activités sont exonérées de TVA par l'article 261 du CGI ?",
      "answer": "L'**article 261 du CGI** exonère de TVA, sans droit à déduction en amont, une série d'opérations d'intérêt général ou difficiles à taxer. **Principales catégories :**\n\n- **Santé** : soins dispensés par les professions médicales et paramédicales réglementées (médecins, dentistes, sages-femmes, kinés, infirmiers, orthophonistes, ostéopathes et psychologues sous conditions — art. 261-4-1°) et prothèses dentaires, à condition d'une **finalité thérapeutique** (la médecine esthétique non réparatrice, les expertises et les actes hors cadre légal restent taxables) ; hôpitaux et établissements de santé ;\n- **Enseignement et formation** : cours dispensés par les professeurs particuliers et établissements d'enseignement, formation professionnelle continue (art. 261-4-4°) ;\n- **Banque, assurance, capitalisation** (art. 261 C) ;\n- **Immobilier** : locations nues à usage d'habitation (art. 261 D-2°), ventes d'immeubles anciens entre non-assujettis ;\n- **Exportations et livraisons assimilées** (art. 261-1) ;\n- Certaines **associations et œuvres** sans but lucratif (art. 261-7, sous conditions de gestion désintéressée), jeux d'argent, etc.\n\n**Conséquences majeures :**\n\n- Pas de TVA facturée, mais **pas de récupération** de la TVA sur les achats (coût réel) ;\n- Une **option pour la TVA** est possible pour certaines opérations (CGI, art. 260 : locations nues professionnelles, ventes d'immeubles anciens…) afin d'ouvrir le droit à déduction ;\n- Ne pas confondre avec la **franchise en base** : l'exonération tient à la nature de l'activité, la franchise à la taille de l'entreprise.",
      "sources": [
        {
          "label": "BOFiP — BOI-TVA-CHAMP-30-10-20-10, exonération des soins (art. 261-4-1°)",
          "url": "https://bofip.impots.gouv.fr/bofip/1139-PGP.html/identifiant=BOI-TVA-CHAMP-30-10-20-10-20200617"
        },
        {
          "label": "Code général des impôts, art. 261 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-franchise-en-base",
        "tva-deduction-conditions-coefficient",
        "tva-operations-immobilieres"
      ]
    },
    {
      "id": "tva-operations-immobilieres",
      "title": "Opérations immobilières et TVA (neuf, ancien, terrains, VEFA)",
      "keywords": [
        "TVA immobilière",
        "immeuble neuf",
        "VEFA",
        "terrain à bâtir",
        "marchand de biens",
        "promoteur",
        "TVA sur marge",
        "droits de mutation"
      ],
      "question": "Quand une vente immobilière est-elle soumise à la TVA et à quel taux ?",
      "answer": "**1. Ventes soumises de plein droit à la TVA (CGI, art. 257, I-2) :**\n\n- **Immeubles neufs** vendus par un assujetti (promoteur, constructeur, marchand de biens) : immeubles non achevés depuis plus de **5 ans**, issus d'une construction neuve, d'une surélévation ou d'une rénovation les rendant à l'état neuf. TVA sur le **prix total** au taux de **20 %** (taux réduit de **5,5 %** en accession sociale sous conditions — art. 278 sexies) ; en contrepartie, droits d'enregistrement réduits à **0,715 %** (art. 1594 F quinquies) ;\n- **Ventes en l'état futur d'achèvement (VEFA)** : TVA exigible au fur et à mesure des appels de fonds ;\n- **Terrains à bâtir** vendus par un assujetti : TVA sur le prix total, ou **TVA sur la marge** (art. 268) si l'acquisition n'avait pas ouvert droit à déduction ;\n- Opérations des **marchands de biens**.\n\n**2. Opérations hors TVA :**\n\n- Ventes d'**immeubles anciens** (achevés depuis plus de 5 ans) entre particuliers : pas de TVA, mais **droits de mutation** (~5,80 % à 6,31 % selon les départements en 2026) ;\n- Ventes d'immeubles anciens par un assujetti : exonérées, sauf **option pour la TVA** (art. 260) — utile pour éviter la régularisation de la TVA déduite en amont ;\n- **Locations nues d'habitation** : exonérées sans option (art. 261 D-2°) ; les locations professionnelles nues peuvent être soumises à TVA **sur option** ; la location meublée et l'hébergement touristique relèvent du taux de 10 %.\n\n**Vigilance :** l'acquéreur assujetti qui déduit la TVA sur un immeuble s'engage sur une période de régularisation de **20 ans** (reversements par vingtièmes en cas de changement d'affectation).",
      "sources": [
        {
          "label": "notaires.fr — TVA immobilière et vente d'un bien immobilier",
          "url": "https://www.notaires.fr/fr/immobilier-fiscalite/fiscalite-et-gestion-du-patrimoine/tva-immobiliere"
        },
        {
          "label": "Code général des impôts, art. 257, 260, 268 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-exonerations-article-261",
        "tva-deduction-conditions-coefficient",
        "tva-autoliquidation"
      ]
    },
    {
      "id": "tva-factures-mentions-obligatoires",
      "title": "Mentions obligatoires sur les factures et facturation électronique 2026-2027",
      "keywords": [
        "facture",
        "mentions obligatoires",
        "TVA non applicable",
        "293 B",
        "numéro TVA intracommunautaire",
        "facturation électronique",
        "e-invoicing",
        "SIREN"
      ],
      "question": "Quelles mentions doivent figurer sur une facture, dont la mention « TVA non applicable » ?",
      "answer": "**Mentions générales (CGI, art. 289 et Code de commerce) :** date d'émission ; numéro unique séquentiel et chronologique ; identité et adresses du vendeur et de l'acheteur ; numéros SIREN ; **numéro de TVA intracommunautaire** du vendeur (et de l'acheteur pour certaines opérations UE) ; date de l'opération ; désignation, quantités et prix unitaires HT ; réductions ; **taux et montant de TVA** par taux ; total HT et TTC ; conditions de règlement, pénalités de retard et indemnité forfaitaire de recouvrement de 40 €.\n\n**Mentions spécifiques :**\n\n- Franchise en base : **« TVA non applicable – article 293 B du CGI »** (CGI, art. 293 E) ;\n- Autoliquidation (sous-traitance bâtiment, opérations UE) : **« Autoliquidation »** (la facture est établie HT) ;\n- Depuis la réforme de la facturation électronique : **4 nouvelles mentions** — SIREN du client, adresse de livraison si différente, nature des opérations (biens/services/mixte), mention « Option pour le paiement de la taxe d'après les débits » le cas échéant.\n\n**Sanction :** amende de **15 € par mention manquante ou inexacte** (plafonnée), et remise en cause possible du droit à déduction du client. **Conservation : 10 ans.**\n\n**Facturation électronique obligatoire (CGI, art. 289 bis et 290) :**\n\n- **1er septembre 2026** : toutes les entreprises assujetties doivent pouvoir **recevoir** des factures électroniques ; obligation d'**émettre** pour les grandes entreprises et ETI ;\n- **1er septembre 2027** : obligation d'émettre pour les **PME et micro-entreprises** (y compris en franchise en base) ;\n- Transmission via une plateforme de dématérialisation partenaire (PDP) ou le portail public (PPF), aux formats Factur-X, UBL ou CII. À noter : la mention « art. 293 B du CGI » reste admise pendant une période de tolérance jusqu'au 31 décembre 2027 malgré l'entrée en vigueur du Code des impositions sur les biens et services (CIBS).",
      "sources": [
        {
          "label": "entreprendre.service-public.gouv.fr — Tout savoir sur la facturation",
          "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F23208"
        },
        {
          "label": "entreprendre.service-public.gouv.fr — Franchise en base de TVA (mention 293 B)",
          "url": "https://entreprendre.service-public.gouv.fr/vosdroits/F21746"
        },
        {
          "label": "Code général des impôts, art. 289 et 289 bis — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-franchise-en-base",
        "tva-autoliquidation",
        "tva-regimes-et-declarations"
      ]
    },
    {
      "id": "tva-credit-remboursement",
      "title": "Crédit de TVA : report et remboursement",
      "keywords": [
        "crédit de TVA",
        "remboursement",
        "760",
        "150",
        "3519",
        "report",
        "excédent",
        "trésorerie",
        "se faire rembourser"
      ],
      "question": "Que faire d'un crédit de TVA : le reporter ou en demander le remboursement ?",
      "answer": "Lorsque la **TVA déductible dépasse la TVA collectée** sur une période, l'entreprise dégage un **crédit de TVA**. Deux options :\n\n**1. Le report (par défaut) :** le crédit est imputé sur les déclarations suivantes jusqu'à épuisement, sans formalité particulière.\n\n**2. Le remboursement (CGI, ann. II, art. 242-0 A),** sous conditions de seuil :\n\n| Régime / périodicité | Seuil minimal | Formulaire |\n|---|---|---|\n| Réel normal ou mini-réel — demande **mensuelle ou trimestrielle** | **760 €** | 3519-SD joint à la CA3 |\n| Réel normal — demande **annuelle** (janvier, pour N-1) | **150 €** | 3519-SD |\n| Réel simplifié — demande **annuelle** sur la CA12 | **150 €** | 3517-S-SD |\n| Réel simplifié — demande **semestrielle** (juillet/décembre) | **760 €**, uniquement pour un crédit lié à des **immobilisations** (factures jointes) | 3519-SD |\n\nEn dessous du seuil applicable, le report est obligatoire. La demande se fait en ligne depuis l'espace professionnel impots.gouv.fr (ou en mode EDI) ; le remboursement intervient par virement, l'administration pouvant demander les justificatifs (factures, déclarations en douane).\n\n**Cas générateurs fréquents :** création d'activité et investissements, opérations exonérées ouvrant droit à déduction (exportations), achats à 20 % et ventes à taux réduit. Les entreprises en franchise en base, qui ne déduisent pas la TVA, ne peuvent jamais constituer de crédit.",
      "sources": [
        {
          "label": "impots.gouv.fr — TVA : régimes et déclarations",
          "url": "https://www.impots.gouv.fr/professionnel/tva"
        },
        {
          "label": "Code général des impôts, ann. II, art. 242-0 A — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tva-deduction-conditions-coefficient",
        "tva-regimes-et-declarations"
      ]
    },
    {
      "id": "tva-ecommerce-oss-ioss",
      "title": "E-commerce et guichet unique de TVA (OSS / IOSS)",
      "keywords": [
        "OSS",
        "IOSS",
        "guichet unique",
        "e-commerce",
        "vente à distance",
        "dropshipping",
        "marketplace",
        "10000",
        "150"
      ],
      "question": "Comment fonctionne le guichet unique de TVA (OSS/IOSS) pour les ventes en ligne en Europe ?",
      "answer": "Depuis le **1er juillet 2021**, les règles européennes de TVA e-commerce B2C sont unifiées.\n\n**Ventes à distance intracommunautaires (stock dans l'UE → particulier d'un autre État membre) :**\n\n- En dessous de **10 000 €** de CA annuel (ventes à distance intra-UE + services électroniques cumulés) : TVA du pays du vendeur ;\n- Au-delà : **TVA du pays de destination**, déclarée soit dans chaque État membre, soit via le **guichet unique OSS** (« One-Stop-Shop ») : une seule immatriculation, une déclaration **trimestrielle** et un paiement unique depuis l'espace professionnel impots.gouv.fr (inscription gratuite, option possible en dessous du seuil) ;\n- Une option permet d'appliquer la TVA de destination dès le premier euro.\n\n**Ventes de biens importés (hors UE → particuliers UE) :**\n\n- Le guichet **IOSS** (« Import One-Stop-Shop ») couvre les envois d'une valeur **≤ 150 €** : la TVA est collectée **au moment de la vente** et déclarée mensuellement via l'IOSS, le colis étant dédouané en facilité ;\n- L'exonération des petits envois < 22 € a été supprimée en 2021 : **tout bien importé est soumis à la TVA** ;\n- Sans IOSS, la TVA est due à l'importation selon les règles de droit commun (autoliquidation pour les assujettis).\n\n**Marketplaces (Amazon, eBay, Cdiscount…) :** pour les ventes de biens importés ou celles des vendeurs non-UE, la plateforme est réputée **vendeur fictif** (« deemed supplier ») : elle collecte et reverse la TVA à la place du vendeur, qui lui facture en B2B hors taxe.\n\n**À noter :** les obligations OSS/IOSS coexistent avec l'**e-reporting** français (transmission des données B2C et internationales) déployé avec la facturation électronique en 2026-2027.",
      "sources": [
        {
          "label": "impots.gouv.fr — J'utilise le guichet unique de TVA (IOSS-OSS)",
          "url": "https://www.impots.gouv.fr/professionnel/jutilise-le-guichet-unique-tva-ioss-oss"
        },
        {
          "label": "Commission européenne — VAT One Stop Shop",
          "url": "https://vat-one-stop-shop.ec.europa.eu/index_en"
        }
      ],
      "related": [
        "tva-champ-territorialite",
        "tva-autoliquidation",
        "tva-factures-mentions-obligatoires"
      ]
    }
  ]
}
;

export default domain;
