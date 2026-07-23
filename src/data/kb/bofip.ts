import type { KbDomain } from "@/types/kb";

const domain: KbDomain = {
  "domain": "bofip",
  "label": "BOFiP, démarches & repères",
  "updatedAt": "2026-07",
  "entries": [
    {
      "id": "bofip-definition",
      "title": "Qu'est-ce que le BOFiP ?",
      "keywords": [
        "bofip",
        "bulletin officiel des finances publiques",
        "doctrine",
        "doctrine administrative",
        "doctrine fiscale",
        "commentaires administratifs",
        "base documentaire",
        "instruction fiscale",
        "dgi",
        "dgfip"
      ],
      "question": "C'est quoi le BOFiP (Bulletin officiel des finances publiques) ?",
      "answer": "Le **BOFiP** (Bulletin officiel des finances publiques – Impôts) est le **portail officiel de la doctrine administrative fiscale**, géré par la Direction générale des Finances publiques (DGFiP).\n\n- **En ligne depuis le 12 septembre 2012**, il a remplacé les anciens supports (instructions fiscales, documentation de base, circulaires) : toute la doctrine antérieure non reprise a été abrogée à cette date.\n- Il contient les **commentaires administratifs** des textes fiscaux (loi de finances, Code général des impôts), des rescrits d'intérêt général, des annexes et des lettres types.\n- Il est organisé en **séries thématiques** (IR pour l'impôt sur le revenu, IS, TVA, PAT pour le patrimoine, INT pour l'international, CTX pour le contentieux…), consultables par plan de classement ou par moteur de recherche.\n- Il est **mis à jour chaque semaine** ; chaque document porte une date de publication et un identifiant juridique, avec un historique des versions depuis 2012.\n- L'accès est **gratuit et sans compte**, sur bofip.impots.gouv.fr. La doctrine antérieure à 2012 reste consultable sur bofip-archives.impots.gouv.fr.\n\nC'est la source de référence pour connaître l'interprétation officielle d'un texte fiscal — mais ce n'est pas la loi elle-même (voir la fiche sur sa valeur juridique).",
      "sources": [
        {
          "label": "BOFiP – Bulletin officiel des finances publiques (DGFiP)",
          "url": "https://bofip.impots.gouv.fr"
        },
        {
          "label": "BOFiP – Archives-Impôts (doctrine antérieure au 12/09/2012)",
          "url": "https://bofip-archives.impots.gouv.fr"
        }
      ],
      "related": [
        "bofip-valeur-juridique",
        "bofip-reference",
        "bofip-recherche",
        "sites-officiels"
      ]
    },
    {
      "id": "bofip-valeur-juridique",
      "title": "Valeur juridique du BOFiP : l'opposabilité de la doctrine",
      "keywords": [
        "opposabilité",
        "valeur juridique",
        "l80 a",
        "l80 b",
        "lpf",
        "doctrine opposable",
        "bonne foi",
        "prise de position formelle",
        "garantie du contribuable",
        "redressement"
      ],
      "question": "Puis-je opposer la doctrine BOFiP à l'administration fiscale en cas de contrôle ?",
      "answer": "**Oui, dans des conditions strictes.** La doctrine BOFiP n'a pas valeur de loi (c'est l'interprétation de la loi par l'administration), mais elle est **opposable à l'administration** :\n\n- **Article L.80 A du LPF** : l'administration ne peut pas fonder un redressement sur une solution différente de celle retenue par ses **commentaires administratifs en vigueur à la date des faits**. Vous pouvez donc vous prévaloir d'une doctrine publiée au BOFiP **même si elle est plus favorable que la loi** (exception au principe de légalité de l'impôt).\n- **Article L.80 B du LPF** : lorsque l'administration a **formellement pris position** sur l'appréciation d'une situation de fait au regard d'un texte fiscal (par exemple une réponse écrite à votre question), elle ne peut revenir sur cette prise de position — protection du contribuable de bonne foi.\n\n**Conditions à respecter :**\n\n- votre situation doit être **strictement conforme** au cas décrit dans le commentaire ;\n- la doctrine s'applique de manière **littérale** : pas d'interprétation extensive, d'analogie ou de raisonnement *a contrario* ;\n- seule compte la **version en vigueur à la date des faits** : vérifiez la date de publication du document et son historique de versions ;\n- la garantie porte sur le **fond du droit**, pas sur les règles de procédure.\n\n**En pratique** : citez dans vos échanges ou réclamations la référence BOI exacte avec sa date (ex. BOI-IR-LIQ-20-20-20-20260407) et conservez une copie PDF de la version applicable.",
      "sources": [
        {
          "label": "Livre des procédures fiscales (Légifrance)",
          "url": "https://www.legifrance.gouv.fr"
        },
        {
          "label": "BOFiP – Bulletin officiel des finances publiques",
          "url": "https://bofip.impots.gouv.fr"
        }
      ],
      "related": [
        "bofip-definition",
        "bofip-reference",
        "bofip-recherche",
        "contester-avis"
      ]
    },
    {
      "id": "bofip-reference",
      "title": "Comment lire une référence BOFiP (BOI-XXXX) ?",
      "keywords": [
        "boi",
        "référence bofip",
        "identifiant juridique",
        "permalien",
        "boi-ir",
        "boi-is",
        "boi-tva",
        "numérotation",
        "série bofip"
      ],
      "question": "Comment déchiffrer une référence du type BOI-IR-LIQ-20-20-20 ?",
      "answer": "Chaque document du BOFiP possède un **identifiant juridique normalisé** de la forme `BOI-XXXX-XXXX-…` qui indique sa place dans le plan de classement :\n\n- **BOI** = Bulletin officiel des impôts ;\n- le **premier segment** désigne la **série** (l'impôt ou la matière) : `IR` impôt sur le revenu, `IS` impôt sur les sociétés, `TVA`, `BIC`, `BNC`, `RF` revenus fonciers, `RPPM` revenus et profits du patrimoine mobilier, `PAT` patrimoine (IFI, plus-values…), `IF` impôts fonciers et taxes locales, `ENR` enregistrement (donations, successions), `INT` fiscalité internationale, `CTX` contentieux, `CVAE`, `ANNX` annexes… ;\n- les segments suivants précisent le **thème puis les sections** (ex. `LIQ` = liquidation de l'impôt) ; les numéros finaux identifient le document et ses subdivisions ;\n- le **suffixe à 8 chiffres** indique la **date de publication de la version** : `BOI-IR-LIQ-20-20-20-20260407` = version du 7 avril 2026.\n\n**Exemple** : `BOI-IR-LIQ-20-20-20` = Impôt sur le revenu → Liquidation → calcul de l'impôt (plafonnement du quotient familial).\n\n**Pourquoi c'est utile** : la référence + la date identifient sans ambiguïté la version applicable à une période donnée ; c'est elle qu'il faut citer dans une déclaration, une réclamation ou une réponse à l'administration. Chaque document dispose aussi d'un **permalien** pour le retrouver directement.",
      "sources": [
        {
          "label": "Exemple : BOI-IR-LIQ-20-20-20 (IR – liquidation – plafonnement du quotient familial)",
          "url": "https://bofip.impots.gouv.fr/bofip/2494-PGP.html/identifiant=BOI-IR-LIQ-20-20-20-20260407"
        },
        {
          "label": "BOFiP – plan de classement et recherche",
          "url": "https://bofip.impots.gouv.fr"
        }
      ],
      "related": [
        "bofip-definition",
        "bofip-valeur-juridique",
        "bofip-recherche"
      ]
    },
    {
      "id": "bofip-recherche",
      "title": "Rechercher dans le BOFiP et vérifier qu'un texte est à jour",
      "keywords": [
        "recherche bofip",
        "texte à jour",
        "version en vigueur",
        "historique des versions",
        "doctrine abrogée",
        "archives",
        "plan de classement",
        "veille fiscale"
      ],
      "question": "Comment chercher dans le BOFiP et m'assurer que la doctrine consultée est toujours en vigueur ?",
      "answer": "**Chercher :**\n\n- **Recherche simple** (référence BOI, mots-clés, partie du titre) et **recherche avancée** sur bofip.impots.gouv.fr ;\n- navigation par **plan de classement** si vous ne connaissez pas la référence exacte ;\n- penser aux synonymes juridiques (« prix de cession » plutôt que « vente », etc.).\n\n**Vérifier que le texte est à jour :**\n\n- Contrôlez la **« date de début de publication du BOI »** affichée sur le document : la version est applicable aux faits survenus à compter de cette date ;\n- utilisez l'**historique des versions** (« voir la version précédente ») pour les exercices ou revenus anciens — essentiel en cas de contrôle portant sur des années passées ;\n- une **doctrine retirée ou abrogée** n'est plus opposable pour les faits postérieurs au retrait, mais le reste pour la période où elle était en vigueur ;\n- les documents en **consultation publique** (projets de doctrine) ne sont pas opposables tant qu'ils ne sont pas publiés en version définitive ;\n- la doctrine antérieure au 12 septembre 2012 se consulte sur **bofip-archives.impots.gouv.fr**.\n\n**Bon réflexe** : pour un point sensible, croisez le commentaire BOFiP avec le texte légal sur Légifrance (CGI, LPF) et la date d'application de la loi de finances concernée.",
      "sources": [
        {
          "label": "BOFiP – recherche et plan de classement",
          "url": "https://bofip.impots.gouv.fr"
        },
        {
          "label": "BOFiP – Archives-Impôts",
          "url": "https://bofip-archives.impots.gouv.fr"
        }
      ],
      "related": [
        "bofip-definition",
        "bofip-valeur-juridique",
        "bofip-reference",
        "sites-officiels"
      ]
    },
    {
      "id": "lf2026-nouveautes",
      "title": "Loi de finances pour 2026 : les principales nouveautés",
      "keywords": [
        "loi de finances 2026",
        "lf 2026",
        "nouveautés fiscales",
        "budget 2026",
        "revalorisation barème",
        "cdhr",
        "bailleur privé",
        "taxe holding",
        "loi 2026-103"
      ],
      "question": "Quelles sont les mesures fiscales de la loi de finances pour 2026 ?",
      "answer": "La **loi n° 2026-103 du 19 février 2026 de finances pour 2026** a été adoptée définitivement le 2 février 2026 (après recours au 49.3) puis promulguée. Principales mesures à retenir au 23 juillet 2026 :\n\n**Particuliers**\n\n- **Barème de l'impôt sur le revenu revalorisé de 0,9 %** (revenus 2025, déclaration 2026), après un gel initialement envisagé ;\n- **taux individualisé du prélèvement à la source appliqué par défaut** aux couples mariés ou pacsés (sauf choix contraire) ;\n- **CDHR reconduite** : imposition minimale de 20 % pour les foyers dont le RFR dépasse 250 000 € (personne seule) / 500 000 € (couple), avec acompte de 95 % en décembre ;\n- **dons aux organismes d'aide aux personnes** : plafond de la réduction de 75 % doublé à **2 000 €** pour les versements depuis le 14 octobre 2025 ;\n- création du **statut du bailleur privé** (« dispositif Jeanbrun ») : amortissement du coût d'acquisition de logements loués nus, pour les acquisitions du 21 février 2026 au 31 décembre 2028 ;\n- **doublement du déficit foncier** pour travaux de rénovation énergétique (jusqu'à 21 400 €) prolongé jusqu'au 31 décembre 2027 ;\n- **location meublée** : abattement micro-BIC des meublés de tourisme classés fixé à 50 % (revenus 2025), non classés à 30 % avec seuil de 15 000 € ; seuils micro revalorisés pour 2026-2028 ;\n- **apport-cession durci** : quota de réinvestissement porté de 60 % à 70 %, conservation des titres allongée ;\n- TLV et THLV fusionnées en une **taxe annuelle sur la vacance des logements** (à compter de 2027).\n\n**Entreprises**\n\n- **contribution exceptionnelle sur les bénéfices des grandes entreprises prolongée** d'un exercice ;\n- création d'une **taxe sur les actifs non professionnels des holdings patrimoniales** (20 % sur certains biens somptuaires ; sociétés à l'IS d'au moins 5 M€ d'actifs, exercices clos à partir du 31/12/2026) ;\n- suppression définitive de la **CVAE maintenue à l'horizon 2030** (accélération abandonnée) ;\n- amortissement fiscal des fonds commerciaux prolongé jusqu'en 2029.\n\n**Hors loi de finances** : la loi de financement de la Sécurité sociale pour 2026 a relevé la CSG sur les revenus du capital (+1,4 point), portant les prélèvements sociaux à 18,6 % et la flat tax à 31,4 % (voir la fiche PFU).",
      "sources": [
        {
          "label": "info.gouv.fr – Impôt 2026 : quelles nouveautés pour la déclaration des revenus 2025 ?",
          "url": "https://www.info.gouv.fr/actualite/impot-2026-quelles-nouveautes-pour-la-declaration-des-revenus-2025"
        },
        {
          "label": "EY Avocats – Loi de finances pour 2026 : mesures entreprises",
          "url": "https://www.avocats.ey.com/fr_fr/fiscalite/loi-de-finances-pour-2026-mesures-entreprises"
        },
        {
          "label": "Notaires Office – LF 2026 : principales mesures pour les particuliers",
          "url": "https://notaires-office.fr/loi-de-finances-pour-2026-principales-mesures-interessant-les-particuliers/"
        }
      ],
      "related": [
        "pfu-flat-tax",
        "seuils-cles-2026",
        "calendrier-particulier",
        "calendrier-entreprise"
      ]
    },
    {
      "id": "pfu-flat-tax",
      "title": "PFU (« flat tax ») : taux 2026, décomposition et option pour le barème",
      "keywords": [
        "pfu",
        "flat tax",
        "prélèvement forfaitaire unique",
        "12,8",
        "17,2",
        "18,6",
        "31,4",
        "dividendes",
        "plus-values",
        "option barème",
        "case 2op",
        "prélèvements sociaux"
      ],
      "question": "Quel est le taux de la flat tax en 2026 et quand opter pour le barème progressif ?",
      "answer": "Le **PFU** (prélèvement forfaitaire unique, art. 200 A du CGI) s'applique de plein droit aux revenus mobiliers des particuliers : dividendes, intérêts, plus-values de cession de valeurs mobilières.\n\n**Le taux en 2026 : attention au changement**\n\n| Période | Impôt sur le revenu | Prélèvements sociaux | Total |\n|---|---|---|---|\n| Jusqu'au 31/12/2025 | 12,8 % | 17,2 % | **30 %** |\n| Depuis le 1/01/2026 | 12,8 % | **18,6 %** | **31,4 %** |\n\nLa hausse vient de la **loi de financement de la Sécurité sociale pour 2026** (CSG sur les revenus du capital : 9,2 % → 10,6 %). La part d'impôt reste à 12,8 %.\n\n**Exceptions et cas particuliers :**\n\n- **assurance-vie** et **PEL/CEL** : prélèvements sociaux maintenus à **17,2 %** (régimes propres) ;\n- **PEA de plus de 5 ans** : exonération d'impôt, prélèvements sociaux de 18,6 % ;\n- **livrets réglementés** (A, LDDS, LEP) : exonérés ;\n- **revenus 2025 déclarés en 2026** : dividendes et intérêts 2025 à 17,2 %, mais **plus-values de cession 2025 déjà à 18,6 %** (les revenus du patrimoine subissent la hausse dès l'imposition 2026).\n\n**Fonctionnement :** un acompte de 12,8 % est prélevé à la source sur dividendes et intérêts (dispense possible sous condition de revenu fiscal de référence), régularisé l'année suivante. Aucun abattement au PFU.\n\n**Option pour le barème (case 2OP)** : globale (tous vos revenus mobiliers), elle permet l'**abattement de 40 % sur les dividendes**, la déduction d'une fraction de CSG et l'imputation des moins-values. Elle est souvent favorable si votre **TMI est de 0 % ou 11 %** ; au-delà, le PFU gagne en général. Faites une simulation avant de cocher.\n\n**Rappel** : les très hauts revenus restent soumis à la CEHR et à la CDHR (imposition minimale de 20 %) en plus du PFU.",
      "sources": [
        {
          "label": "Profession CGP – Budget 2026 : les mesures patrimoniales clés",
          "url": "https://www.professioncgp.com/article/juridique-et-fiscal/impot-sur-le-revenu/budget-2026-les-mesures-patrimoniales-cles.html"
        },
        {
          "label": "Goodvest – Flat tax 2026 : tout comprendre au PFU et à son nouveau taux",
          "url": "https://www.goodvest.fr/blog/strategie-investissement/flat-tax-2026"
        },
        {
          "label": "info.gouv.fr – Impôt 2026 : nouveautés de la déclaration des revenus 2025",
          "url": "https://www.info.gouv.fr/actualite/impot-2026-quelles-nouveautes-pour-la-declaration-des-revenus-2025"
        }
      ],
      "related": [
        "lf2026-nouveautes",
        "seuils-cles-2026",
        "simulateurs-officiels"
      ]
    },
    {
      "id": "seuils-cles-2026",
      "title": "Repères 2026 : les seuils et plafonds fiscaux à connaître",
      "keywords": [
        "seuils 2026",
        "plafonds 2026",
        "barème 2026",
        "quotient familial plafond",
        "abattement 10%",
        "micro-entreprise seuil",
        "franchise tva",
        "ifi seuil",
        "taux is",
        "chiffres clés",
        "montants 2026"
      ],
      "question": "Quels sont les principaux seuils et plafonds fiscaux applicables en 2026 ?",
      "answer": "Tableau de synthèse des repères chiffrés au **23 juillet 2026** (sauf mention contraire, les montants « revenus 2025 » s'appliquent à la déclaration du printemps 2026) :\n\n| Repère | Montant | Commentaire |\n|---|---|---|\n| **Barème IR (revenus 2025)** | 0 % jusqu'à 11 600 € ; 11 % jusqu'à 29 579 € ; 30 % jusqu'à 84 577 € ; 41 % jusqu'à 181 917 € ; 45 % au-delà | Revalorisé de **0,9 %** (LF 2026) |\n| **Plafond du quotient familial** | 1 807 € par demi-part (904 € par quart de part) | Revenus 2025 ; plafonds spécifiques pour parents isolés, invalides, veufs |\n| **Abattement 10 % frais professionnels** | minimum 509 €, maximum 14 555 € | Par déclarant, revenus 2025 |\n| **Décote** | 897 € (célibataire) / 1 483 € (couple) | Si impôt brut < 1 982 € / 3 277 € |\n| **Micro-entreprise (seuils 2026-2028)** | 203 100 € ventes/hébergement ; 83 600 € services BIC/BNC | Révision triennale (art. 50-0 et 102 ter CGI) |\n| **Micro-foncier** | 15 000 € de loyers | Abattement 30 %, location nue |\n| **LMNP micro-BIC** | 83 600 € (77 700 € pour les revenus 2025) ; 15 000 € meublé de tourisme non classé | Abattements 50 % / 30 % |\n| **Franchise en base de TVA** | 85 000 € ventes (majoré 93 500 €) ; 37 500 € services (majoré 41 250 €) | Seuils maintenus (loi n° 2025-1044 du 3/11/2025) |\n| **PFU / flat tax** | **31,4 %** (12,8 % IR + 18,6 % PS) | 30 % jusqu'au 31/12/2025 |\n| **IS** | 15 % jusqu'à 42 500 € (PME), 25 % au-delà | Taux inchangés |\n| **IFI** | dès 1 300 000 € de patrimoine immobilier net taxable | Barème 0,5 %–1,5 % inchangé, décote entre 1,3 et 1,4 M€ |\n| **CEHR** | 3 % / 4 % au-delà de 250 000 € (seul) / 500 000 € (couple) de RFR | Art. 223 sexies CGI, inchangée |\n| **CDHR** | imposition minimale de 20 % (mêmes seuils) | Reconduite par la LF 2026, acompte 95 % en décembre |\n\nChaque chiffre renvoie à la fiche détaillée du domaine correspondant ; en cas de doute, vérifiez sur service-public.gouv.fr ou dans le BOFiP.",
      "sources": [
        {
          "label": "service-public.gouv.fr – Barème de l'impôt sur le revenu",
          "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1419"
        },
        {
          "label": "BOFiP – BOI-IR-LIQ-20-20-20 (plafonnement du quotient familial : 1 807 €)",
          "url": "https://bofip.impots.gouv.fr/bofip/2494-PGP.html/identifiant=BOI-IR-LIQ-20-20-20-20260407"
        },
        {
          "label": "impots.gouv.fr – Déduction forfaitaire de 10 % (509 € / 14 555 €)",
          "url": "https://www.impots.gouv.fr/particulier/questions/comment-puis-je-beneficier-de-la-deduction-forfaitaire-de-10"
        },
        {
          "label": "CCI Paris Île-de-France – Seuils micro-entreprise 2026-2028",
          "url": "https://www.entreprises.cci-paris-idf.fr/actualites/micro-entrepreneur-revalorisation-des-seuils-pour-2026-2028"
        },
        {
          "label": "Compta Online – Franchise en base de TVA : seuils 2025-2026",
          "url": "https://www.compta-online.com/tva-commerce-regles-seuils-et-obligations-en-2026-ao4090"
        }
      ],
      "related": [
        "pfu-flat-tax",
        "lf2026-nouveautes",
        "simulateurs-officiels",
        "sites-officiels"
      ]
    },
    {
      "id": "contacts-officiels",
      "title": "Contacter l'administration fiscale : numéros, messagerie et guichets",
      "keywords": [
        "contact impôts",
        "numéro impôts",
        "0809401401",
        "téléphone impôts",
        "messagerie sécurisée",
        "sip",
        "sie",
        "centre des finances publiques",
        "rendez-vous impôts",
        "france services",
        "espace finances publiques"
      ],
      "question": "Comment joindre les impôts : téléphone, messagerie, rendez-vous ?",
      "answer": "**Par téléphone**\n\n- **0 809 401 401** — centre de contact « Impôts service » : du lundi au vendredi, 8h30–19h (service gratuit + prix de l'appel) ;\n- le numéro de votre **SIP** (service des impôts des particuliers) ou **SIE** (entreprises) figure sur votre avis d'imposition ;\n- plateforme **ACCEO** pour les personnes sourdes ou malentendantes.\n\n**Par écrit (voie privilégiée pour votre cas personnel)**\n\n- la **messagerie sécurisée** de votre espace sur impots.gouv.fr (« Écrire » → choisir le motif) : la réponse écrite de l'administration engage sa responsabilité (prise de position formelle, art. L.80 B du LPF) ; conservez-la.\n\n**En rendez-vous**\n\n- **« Contact et RDV »** sur impots.gouv.fr : créneau téléphonique ou physique avec un agent ;\n- accueil dans les **centres des finances publiques** (SIP/SIE), en général sur rendez-vous ; ordinateurs en libre-service avec accompagnement ;\n- **Maisons France services** pour l'aide aux démarches numériques en zone rurale ou éloignée.\n\n**À savoir**\n\n- depuis le 15 décembre 2025, l'« espace particulier » s'appelle **« Mon espace Finances publiques »** (il permet aussi de payer certaines factures publiques locales) ;\n- professionnels : l'espace professionnel et sa messagerie sont l'équivalent pour les entreprises ;\n- en cas de litige ou de difficulté de paiement, les mêmes canaux s'appliquent (voir les fiches dédiées).",
      "sources": [
        {
          "label": "impots.gouv.fr – Comment trouver la réponse à une question fiscale ?",
          "url": "https://www.impots.gouv.fr/particulier/questions/comment-trouver-la-reponse-une-question-fiscale"
        },
        {
          "label": "Préfecture du Haut-Rhin – Direction départementale des Finances publiques (contacts et accueil)",
          "url": "https://www.haut-rhin.gouv.fr/Services-de-l-Etat/Finances-publiques/Direction-Departementale-des-Finances-Publiques"
        }
      ],
      "related": [
        "contester-avis",
        "delai-paiement-remise-gracieuse",
        "calendrier-particulier",
        "calendrier-entreprise"
      ]
    },
    {
      "id": "calendrier-particulier",
      "title": "Calendrier fiscal annuel du particulier (millésime 2026)",
      "keywords": [
        "calendrier fiscal",
        "dates impôts 2026",
        "date limite déclaration",
        "avis d'imposition",
        "prélèvement solde",
        "taxe foncière",
        "taxe habitation",
        "échéances",
        "quand déclarer"
      ],
      "question": "Quelles sont les dates fiscales clés de l'année pour un particulier ?",
      "answer": "Repères 2026 (déclaration des revenus 2025) :\n\n| Période | Échéance |\n|---|---|\n| **Janvier** | Reconduction de la mensualisation / des prélèvements à l'échéance ; mettre à jour adresse et situation de famille |\n| **9 avril 2026** | Ouverture du service de déclaration en ligne (revenus 2025) |\n| **19 mai 2026** | Date limite de la déclaration **papier** (cas dérogatoires, cachet de La Poste faisant foi) |\n| **21 mai 2026** | Limite en ligne : départements **01 à 19** et non-résidents |\n| **28 mai 2026** | Limite en ligne : départements **20 à 54** (Corse incluse) |\n| **4 juin 2026** | Limite en ligne : départements **55 à 974/976** |\n| **1er semestre** | Vérifier / actualiser la **déclaration d'occupation des biens immobiliers** (service « Biens immobiliers ») si changement |\n| **24 – 31 juillet 2026** | **Avis d'impôt** disponible (non imposables et restitutions dès le 24 juillet) ; remboursement des trop-versés à partir de fin juillet |\n| **Septembre** | Taux de prélèvement à la source actualisé ; **prélèvement du solde d'IR** à partir du 25 septembre (en une fois si < 300 €, en 4 fois de septembre à décembre si ≥ 300 €) |\n| **Octobre** | Avis et paiement de la **taxe foncière** |\n| **Novembre – décembre** | Avis de **taxe d'habitation** (résidences secondaires et logements vacants) ; le cas échéant, **acompte CDHR de 95 % au 15 décembre** |\n| **Toute l'année** | Prélèvement à la source sur salaires et pensions ; tout changement (mariage, naissance, perte d'emploi) peut être déclaré pour ajuster le taux |\n\nLa déclaration en ligne est obligatoire sauf exceptions (pas d'accès Internet, incapacité). En cas de retard : pénalités de 10 % à 40 % et intérêts de retard.",
      "sources": [
        {
          "label": "info.gouv.fr – Impôt 2026 : quelles nouveautés pour la déclaration des revenus 2025 ?",
          "url": "https://www.info.gouv.fr/actualite/impot-2026-quelles-nouveautes-pour-la-declaration-des-revenus-2025"
        },
        {
          "label": "Toutsurmesfinances – Déclaration de revenus : dates limites par département 2026",
          "url": "https://www.toutsurmesfinances.com/impots/declaration-de-revenus-dates-limites-par-departement.html"
        },
        {
          "label": "impots.gouv.fr – Service en ligne « Biens immobiliers »",
          "url": "https://www.impots.gouv.fr/particulier/questions/suis-je-concerne-par-le-service-en-ligne-biens-immobiliers-disponible-dans"
        }
      ],
      "related": [
        "calendrier-entreprise",
        "contacts-officiels",
        "delai-paiement-remise-gracieuse",
        "lf2026-nouveautes"
      ]
    },
    {
      "id": "calendrier-entreprise",
      "title": "Calendrier fiscal annuel de l'entreprise (millésime 2026)",
      "keywords": [
        "calendrier fiscal entreprise",
        "échéances entreprise 2026",
        "acomptes is",
        "solde is",
        "liasse fiscale",
        "ca12",
        "déclaration tva",
        "cfe",
        "cvae",
        "taxe sur les salaires",
        "dates société"
      ],
      "question": "Quelles échéances fiscales une entreprise doit-elle respecter en 2026 ?",
      "answer": "Calendrier 2026 pour une entreprise dont **l'exercice se clôt le 31 décembre 2025** (exercices décalés : les délais courent à partir de la clôture — en général 3 mois pour la liasse) :\n\n| Date | Échéance |\n|---|---|\n| **15 janvier** | Taxe sur les salaires : déclaration annuelle n° 2502 (employeurs non redevables de TVA) |\n| **Mensuel** | TVA au réel normal : déclaration **CA3 entre le 15 et le 24** de chaque mois (trimestrielle si < 4 000 € annuels) |\n| **16 mars, 15 juin, 15 sept., 15 déc.** | **Acomptes d'IS** (1/4 de l'IS N-1 ; dispense si IS N-1 < 3 000 €) |\n| **5 mai** | **Liasse fiscale** (papier) ; **CA12** de TVA (régime simplifié) ; déclaration **CVAE** (CA ≥ 152 500 €) |\n| **15 mai** | **Solde d'IS** (relevé n° 2572) |\n| **20 mai** | Liasse fiscale par **télédéclaration EDI** (+ 15 jours) |\n| **15 juin** | Acompte de **CFE** (50 % si CFE N-1 > 3 000 €) ; 1er acompte **CVAE** (CA ≥ 500 000 €) |\n| **Juillet** | 1er acompte semestriel de **TVA** au régime simplifié (55 % ; dispensé si TVA N-1 < 1 000 €) |\n| **15 septembre** | 2e acompte **CVAE** ; 3e acompte d'IS |\n| **Début novembre** | Avis de **CFE** disponible dans l'espace professionnel |\n| **Décembre** | 2e acompte semestriel de TVA (40 %) ; **15 décembre : paiement de la CFE** (solde ou totalité) ; 4e acompte d'IS |\n| **31 décembre** | Déclaration initiale de **CFE** (1447-C) pour les entreprises créées en 2026 |\n\nLes acomptes d'IS peuvent être modulés à la baisse sous votre responsabilité (majoration de 5 % en cas d'insuffisance). Paiements dématérialisés obligatoires via l'espace professionnel sur impots.gouv.fr.",
      "sources": [
        {
          "label": "l-expert-comptable.com – Échéances fiscales 2026 : calendrier pour les entreprises",
          "url": "https://www.l-expert-comptable.com/a/37136-les-grandes-echeances-fiscales-des-professionnels.html"
        },
        {
          "label": "Compta Online – Acomptes semestriels de TVA (régime simplifié)",
          "url": "https://www.compta-online.com/tva-et-regime-simplifie-imposition-acomptes-semestriels-ao808"
        },
        {
          "label": "impots.gouv.fr – espace professionnel",
          "url": "https://www.impots.gouv.fr"
        }
      ],
      "related": [
        "calendrier-particulier",
        "contacts-officiels",
        "seuils-cles-2026",
        "lf2026-nouveautes"
      ]
    },
    {
      "id": "glossaire-sigles",
      "title": "Glossaire : les sigles fiscaux à connaître",
      "keywords": [
        "glossaire",
        "sigles",
        "cgi",
        "lpf",
        "bofip",
        "tmi",
        "pfu",
        "rfr",
        "pas",
        "sip",
        "sie",
        "drfip",
        "dgfip",
        "cehr",
        "cdhr",
        "bic",
        "bnc",
        "lmnp",
        "cfe",
        "cvae",
        "csg",
        "crds",
        "avis d'imposition"
      ],
      "question": "Que signifient les sigles CGI, LPF, BOFiP, TMI, PFU, SIP, DRFiP… ?",
      "answer": "| Sigle | Signification |\n|---|---|\n| **CGI** | Code général des impôts — le code qui recueille les textes fiscaux (Légifrance) |\n| **LPF** | Livre des procédures fiscales — contrôle, recouvrement, contentieux, droits du contribuable |\n| **BOFiP** | Bulletin officiel des finances publiques — doctrine administrative fiscale en ligne |\n| **DGFiP** | Direction générale des Finances publiques — l'administration fiscale |\n| **DRFiP / DDFiP** | Direction régionale / départementale des Finances publiques |\n| **SIP** | Service des impôts des particuliers (votre guichet fiscal) |\n| **SIE** | Service des impôts des entreprises |\n| **France services** | Maisons de proximité d'accompagnement aux démarches publiques |\n| **TMI** | Taux marginal d'imposition (tranche la plus élevée atteinte au barème) |\n| **RFR** | Revenu fiscal de référence (base de nombreux dispositifs, sur l'avis d'imposition) |\n| **RNI** | Revenu net imposable |\n| **PAS** | Prélèvement à la source |\n| **IR / IS / TVA** | Impôt sur le revenu / impôt sur les sociétés / taxe sur la valeur ajoutée |\n| **PFU** | Prélèvement forfaitaire unique (« flat tax ») sur les revenus mobiliers |\n| **IFI** | Impôt sur la fortune immobilière |\n| **CEHR** | Contribution exceptionnelle sur les hauts revenus (3 % / 4 %) |\n| **CDHR** | Contribution différentielle sur les hauts revenus (minimum 20 %) |\n| **BIC / BNC / BA** | Bénéfices industriels et commerciaux / non commerciaux / agricoles |\n| **LMNP / LMP** | Loueur en meublé non professionnel / professionnel |\n| **TF / TH** | Taxe foncière / taxe d'habitation |\n| **CFE / CVAE** | Cotisation foncière des entreprises / cotisation sur la valeur ajoutée des entreprises |\n| **CSG / CRDS** | Contribution sociale généralisée / contribution au remboursement de la dette sociale |\n| **2042 / 2042 C PRO** | Déclaration de revenus (et son annexe professions non salariées) |\n| **Avis d'imposition / ASD** | Document officialisant l'impôt dû / avis de situation déclarative (justificatif) |\n\nPour un sigle inconnu, l'outil de recherche d'impots.gouv.fr et les fiches service-public.gouv.fr restent la référence.",
      "sources": [
        {
          "label": "impots.gouv.fr",
          "url": "https://www.impots.gouv.fr"
        },
        {
          "label": "service-public.gouv.fr",
          "url": "https://www.service-public.gouv.fr"
        }
      ],
      "related": [
        "bofip-definition",
        "sites-officiels",
        "contacts-officiels"
      ]
    },
    {
      "id": "contester-avis",
      "title": "Contester un avis d'imposition : la réclamation contentieuse",
      "keywords": [
        "contester impôt",
        "réclamation contentieuse",
        "recours",
        "avis d'imposition erroné",
        "délai réclamation",
        "conciliateur fiscal",
        "sursis de paiement",
        "tribunal administratif",
        "l190",
        "r196"
      ],
      "question": "Comment contester mon avis d'imposition et dans quels délais ?",
      "answer": "**Étape 1 — contact simple.** Beaucoup d'erreurs se règlent sans procédure : écrivez à votre service via la **messagerie sécurisée** ou contactez votre SIP (coordonnées sur l'avis).\n\n**Étape 2 — réclamation contentieuse** (art. L.190 du LPF). Adressez au service chargé de l'imposition une réclamation écrite (en ligne ou courrier, de préférence recommandé) exposant vos motifs, les dégrèvements demandés et vos justificatifs.\n\n**Délais impératifs :**\n\n- **règle générale** : jusqu'au **31 décembre de la 2e année** suivant la mise en recouvrement (art. R*196-1 LPF) — un avis d'IR mis en recouvrement en 2026 peut ainsi être contesté jusqu'au **31/12/2028** ;\n- **impôts directs locaux** (taxe foncière, taxe d'habitation) : jusqu'au **31 décembre de l'année suivant** la mise en recouvrement (art. R*196-2 LPF) — TF 2026 → 31/12/2027 ;\n- l'administration a en principe **6 mois pour répondre** ; son silence au-delà vaut rejet implicite.\n\n**Pendant le litige :**\n\n- contester ne suspend pas le paiement : demandez le **sursis de paiement** (art. L.277 LPF) — des **garanties** sont exigées au-delà de 4 500 € de droits contestés ;\n- vous pouvez saisir le **conciliateur fiscal départemental** pour rechercher une solution amiable.\n\n**Étape 3 — le juge.** En cas de rejet (exprès ou implicite), saisissez le **tribunal administratif** dans les 2 mois (IR, IS, TVA, IFI, taxes locales) ; les litiges de droits d'enregistrement relèvent du juge judiciaire.\n\nAstuce : appuyez votre réclamation sur le texte (CGI/LPF via Légifrance) et la doctrine applicable (référence BOI datée).",
      "sources": [
        {
          "label": "service-public.gouv.fr – Réclamations fiscales et recours (F110)",
          "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F110"
        },
        {
          "label": "service-public.gouv.fr – Délai de réclamation en matière d'impôts (F1064)",
          "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1064"
        },
        {
          "label": "Légifrance – LPF, art. R*196-1 à R*196-6 (délais de réclamation)",
          "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006180177/"
        }
      ],
      "related": [
        "delai-paiement-remise-gracieuse",
        "contacts-officiels",
        "bofip-valeur-juridique"
      ]
    },
    {
      "id": "delai-paiement-remise-gracieuse",
      "title": "Difficultés de paiement : délai de paiement et remise gracieuse",
      "keywords": [
        "délai de paiement",
        "remise gracieuse",
        "échéancier",
        "difficultés paiement",
        "impayé impôt",
        "l247",
        "formulaire 4805",
        "annuler dette fiscale",
        "pénalités de retard",
        "gracieux"
      ],
      "question": "Je ne peux pas payer mon impôt : comment demander un délai de paiement ou une remise gracieuse ?",
      "answer": "Deux dispositifs distincts relèvent de la **juridiction gracieuse** (art. L.247 du LPF) :\n\n| | **Délai de paiement** | **Remise gracieuse** |\n|---|---|---|\n| Effet | Échelonne la dette | Annule ou réduit tout ou partie de la dette |\n| Pour qui ? | Difficulté de trésorerie passagère | Gêne durable ou indigence |\n| La dette | Reste intégralement due | Peut être effacée en tout ou partie |\n\n**Impôts concernés par la remise** : impôt sur le revenu, taxe foncière, taxe d'habitation sur résidence secondaire (pour le principal) ; **pénalités, majorations et intérêts de retard de tout impôt**. Sont exclus du principal : droits de succession et IFI.\n\n**Comment demander ?**\n\n- en ligne : messagerie sécurisée → « Paiement » → « J'ai des difficultés pour payer » ;\n- au guichet de votre centre des finances publiques ;\n- par courrier (courrier simple suffit), si possible avec le **formulaire n° 4805-SD** et vos justificatifs : avis d'imposition, ressources, charges indispensables, événement à l'origine de la difficulté (perte d'emploi, maladie, séparation, surendettement…).\n\n**Ce qu'il faut savoir :**\n\n- l'administration examine votre situation au cas par cas, y compris votre **comportement fiscal habituel** ;\n- délai de réponse : **2 mois** (4 mois si dossier complexe, vous en êtes alors informé) ; **l'absence de réponse dans ce délai vaut rejet** ;\n- la demande **ne suspend ni l'exigibilité ni les poursuites** : agissez dès réception de l'avis, et si possible proposez un premier versement de bonne foi ;\n- délai et remise peuvent se **combiner** (échéancier sur le solde après remise partielle).",
      "sources": [
        {
          "label": "service-public.gouv.fr – Impossibilité de payer son impôt : demande de remise gracieuse (F34392)",
          "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F34392"
        },
        {
          "label": "Légifrance – Livre des procédures fiscales",
          "url": "https://www.legifrance.gouv.fr"
        }
      ],
      "related": [
        "contester-avis",
        "contacts-officiels",
        "calendrier-particulier"
      ]
    },
    {
      "id": "simulateurs-officiels",
      "title": "Les simulateurs fiscaux officiels",
      "keywords": [
        "simulateur impôt",
        "calcul impôt",
        "estimer impôt",
        "simulateur officiel",
        "simuler impôt sur le revenu",
        "frais réels kilométriques",
        "simulateur ifi",
        "simulateur cdhr",
        "taux prélèvement à la source"
      ],
      "question": "Quels simulateurs officiels puis-je utiliser pour estimer mes impôts ?",
      "answer": "Les simulateurs officiels, gratuits et sans engagement, sont regroupés sur **impots.gouv.fr → « Je calcule mes impôts »** :\n\n- **simulateur de l'impôt sur le revenu** : modèle **simplifié** (salaires, pensions, situations courantes) ou **complet** (tous revenus et charges), paramétré sur la dernière loi de finances — pour 2026, le barème revalorisé de 0,9 % sur les revenus 2025 ;\n- **simulateur de frais réels kilométriques** : pour comparer déduction forfaitaire de 10 % et frais réels ;\n- **simulateur d'IFI** : estimation de l'impôt sur la fortune immobilière ;\n- **simulateur CDHR** : pour vérifier si vous êtes concerné par la contribution différentielle sur les hauts revenus et calculer l'acompte de décembre ;\n- dans votre espace Finances publiques : outils de **gestion du prélèvement à la source** (taux, acomptes contemporains, modulation en cas de changement de situation).\n\nD'autres simulateurs grand public existent sur **service-public.gouv.fr** au fil des fiches pratiques.\n\n**Précautions :**\n\n- les résultats sont **indicatifs et sans valeur contractuelle** : seuls votre déclaration et votre avis d'imposition font foi ;\n- renseignez des montants exacts (revenu net imposable, pas le net social) et la bonne année de revenus ;\n- un simulateur ne remplace pas le conseil d'un professionnel pour les situations complexes (plus-values, hauts revenus, non-résidents).",
      "sources": [
        {
          "label": "impots.gouv.fr – Je calcule mes impôts (simulateurs officiels)",
          "url": "https://www.impots.gouv.fr/particulier/je-calcule-mes-impots"
        },
        {
          "label": "service-public.gouv.fr – fiches et simulateurs",
          "url": "https://www.service-public.gouv.fr"
        }
      ],
      "related": [
        "seuils-cles-2026",
        "pfu-flat-tax",
        "calendrier-particulier",
        "sites-officiels"
      ]
    },
    {
      "id": "sites-officiels",
      "title": "Les sites officiels de référence en matière fiscale",
      "keywords": [
        "sites officiels",
        "legifrance",
        "bofip",
        "service-public",
        "economie.gouv",
        "impots.gouv",
        "sources fiscales",
        "références officielles",
        "vie publique",
        "entreprendre"
      ],
      "question": "Quels sont les sites officiels pour vérifier une information fiscale ?",
      "answer": "| Site | À quoi il sert |\n|---|---|\n| **legifrance.gouv.fr** | Les textes : lois, décrets, codes (CGI, LPF), Journal officiel, lois de finances |\n| **bofip.impots.gouv.fr** | La doctrine administrative (BOFiP) : comment l'administration interprète les textes |\n| **bofip-archives.impots.gouv.fr** | La doctrine antérieure au 12 septembre 2012 |\n| **impots.gouv.fr** | Vos démarches : espace Finances publiques, déclarations, paiements, messagerie, simulateurs, formulaires |\n| **service-public.gouv.fr** | Les fiches pratiques grand public : droits, démarches, simulateurs |\n| **economie.gouv.fr** | Le portail du ministère de l'Économie : actualités, pédagogie particuliers et entreprises |\n| **entreprendre.service-public.fr** | Formalités et fiscalité des entreprises (guichet de l'entrepreneur) |\n| **info.gouv.fr / vie-publique.fr** | Actualités gouvernementales, suivi des lois en préparation |\n\n**Règle d'or pour fiabiliser une information fiscale :**\n\n1. le **texte** sur Légifrance (article du CGI ou du LPF, version en vigueur à la date des faits) ;\n2. la **doctrine** sur le BOFiP (référence BOI datée) ;\n3. l'**année d'application** : barème, seuils et plafonds changent chaque année avec la loi de finances — vérifiez toujours le millésime (au 23 juillet 2026 : LF 2026, revenus 2025) ;\n4. méfiez-vous des contenus non datés et des simulateurs privés non officiels.",
      "sources": [
        {
          "label": "Légifrance",
          "url": "https://www.legifrance.gouv.fr"
        },
        {
          "label": "BOFiP",
          "url": "https://bofip.impots.gouv.fr"
        },
        {
          "label": "service-public.gouv.fr",
          "url": "https://www.service-public.gouv.fr"
        },
        {
          "label": "Portail de l'Économie et des Finances",
          "url": "https://www.economie.gouv.fr"
        }
      ],
      "related": [
        "bofip-definition",
        "bofip-recherche",
        "simulateurs-officiels",
        "glossaire-sigles"
      ]
    }
  ]
}
;

export default domain;
