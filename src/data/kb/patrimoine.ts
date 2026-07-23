import type { KbDomain } from "@/types/kb";

const domain: KbDomain = {
  "domain": "patrimoine",
  "label": "Patrimoine & transmission",
  "updatedAt": "2026-07",
  "entries": [
    {
      "id": "ifi-seuil-bareme",
      "title": "IFI : seuil d'imposition, barème 2026, décote et réductions",
      "keywords": [
        "IFI",
        "impôt fortune immobilière",
        "fortune",
        "patrimoine 1,3 million",
        "barème IFI",
        "décote IFI",
        "riche",
        "ISF"
      ],
      "question": "Suis-je soumis à l'IFI en 2026 et comment est-il calculé ?",
      "answer": "**Seuil 2026** : vous êtes redevable de l'impôt sur la fortune immobilière (IFI) si la valeur nette taxable de votre patrimoine immobilier non professionnel dépasse **1 300 000 € au 1er janvier 2026** (CGI, art. 964 et 965). En dessous ou à égalité, aucune déclaration n'est due.\n\n**Barème progressif 2026** — le calcul commence à 800 000 € une fois le seuil franchi :\n\n| Fraction de la valeur nette taxable | Taux |\n|---|---|\n| Jusqu'à 800 000 € | 0 % |\n| De 800 001 € à 1 300 000 € | 0,50 % |\n| De 1 300 001 € à 2 570 000 € | 0,70 % |\n| De 2 570 001 € à 5 000 000 € | 1 % |\n| De 5 000 001 € à 10 000 000 € | 1,25 % |\n| Au-delà de 10 000 000 € | 1,50 % |\n\n**Décote** : pour un patrimoine net taxable compris entre 1 300 000 € et 1 400 000 €, la décote est égale à **17 500 € − 1,25 % du patrimoine net taxable**.\n\n*Exemple 2026* : patrimoine net de 1 350 000 € → IFI brut (500 000 × 0,5 %) + (50 000 × 0,7 %) = 2 850 € ; décote = 17 500 − (1 350 000 × 1,25 %) = 625 € ; **IFI = 2 225 €**.\n\n**Réduction pour dons** : 75 % des dons à certains organismes d'intérêt général (fondations reconnues d'utilité publique, établissements d'enseignement supérieur ou de recherche, etc.), plafonnée à **50 000 €** par an.\n\n**Plafonnement** : le cumul de l'IFI 2026 et des impôts dus en France et à l'étranger sur les revenus 2025 ne peut excéder **75 % des revenus mondiaux 2025** ; l'excédent vient en réduction de l'IFI (CGI, art. 885 V bis).\n\n**Déclaration** : l'IFI se déclare avec la déclaration de revenus (annexe 2042-IFI), au printemps 2026 pour le patrimoine détenu au 1er janvier 2026.",
      "sources": [
        {
          "label": "Service-Public.fr — Calcul de l'impôt sur la fortune immobilière (IFI), vérifié le 06/03/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F138"
        },
        {
          "label": "Impots.gouv.fr — Calcul de l'IFI (barème, décote, réductions)",
          "url": "https://www.impots.gouv.fr/particulier/calcul-de-lifi"
        },
        {
          "label": "Code général des impôts, art. 964 à 885 V bis — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "ifi-assiette-exonerations",
        "demembrement-usufruit-nue-propriete",
        "plus-value-calcul-abattements"
      ]
    },
    {
      "id": "ifi-assiette-exonerations",
      "title": "IFI : assiette, exonérations (biens professionnels, bois et forêts) et dettes déductibles",
      "keywords": [
        "IFI assiette",
        "bien professionnel IFI",
        "exonération IFI",
        "résidence principale abattement 30%",
        "dettes déductibles IFI",
        "bois forêts IFI",
        "SCPI IFI"
      ],
      "question": "Quels biens entrent dans l'assiette de l'IFI et quelles exonérations existent ?",
      "answer": "**Assiette** : sont imposables à l'IFI 2026 les biens et droits immobiliers (immeubles bâtis et non bâtis, parts de SCI ou de SCPI, actions de sociétés à hauteur de la fraction représentative d'immeubles) détenus directement ou indirectement par le foyer fiscal au 1er janvier 2026 (CGI, art. 965). Les biens immobiliers affectés à l'activité professionnelle principale en sont en principe exclus.\n\n**Principales exonérations et abattements** :\n\n- **Résidence principale** : abattement de **30 %** sur sa valeur vénale (CGI, art. 973).\n- **Biens professionnels** : exonération totale des immeubles affectés à l'activité commerciale, industrielle, artisanale, libérale ou agricole principale du redevable (conditions d'exercice effectif et principal, CGI, art. 885 R).\n- **Bois et forêts** : exonération à hauteur de **75 %** de la valeur sous conditions de gestion durable et de conservation (CGI, art. 885 H) ; parts de groupements forestiers dans les mêmes conditions.\n- **Biens ruraux loués à long terme** : exonération partielle de 75 % (baux ruraux de longue durée ou baux cessibles hors cadre familial, CGI, art. 885 I).\n- **Biens loués meublés** : exclus si l'activité relève d'une location meublée professionnelle (LMP) ; la location meublée non professionnelle (LMNP) reste en principe dans l'assiette.\n\n**Dettes déductibles** (CGI, art. 974) : emprunts d'acquisition, travaux d'amélioration/construction/agrandissement, taxe foncière, droits de succession afférents aux biens imposables, sous réserve de justification. Attention : les prêts *in fine* font l'objet d'une déduction étalée, et les dettes familiales ou les emprunts sans terme sont encadrés par des règles anti-abus.\n\n**Non déductibles** : la taxe d'habitation (impôt incombant à l'occupant) et la part d'impôt sur le revenu correspondant aux revenus des biens (revenus fonciers, BIC).\n\nÀ retenir : la valeur retenue est la valeur vénale réelle au 1er janvier 2026, après déduction des dettes justifiées.",
      "sources": [
        {
          "label": "Service-Public.fr — Calcul de l'IFI (assiette, dettes déductibles), vérifié le 06/03/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F138"
        },
        {
          "label": "Impots.gouv.fr — Brochure pratique IR 2026, chapitre IFI",
          "url": "https://www.impots.gouv.fr/www2/fichiers/documentation/brochure/ir_2026/pdf_integral/Brochure-IR-2026.pdf"
        },
        {
          "label": "Code général des impôts, art. 965, 973, 974, 885 H à 885 R — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "ifi-seuil-bareme",
        "lmnp-reel-amortissement",
        "taxe-fonciere-exonerations"
      ]
    },
    {
      "id": "plus-value-residence-principale",
      "title": "Plus-value immobilière : exonération de la résidence principale et autres cas d'exonération",
      "keywords": [
        "plus-value",
        "résidence principale",
        "vendre ma maison",
        "exonération plus-value",
        "vente logement",
        "impôt vente appartement"
      ],
      "question": "La vente de ma résidence principale est-elle taxée ?",
      "answer": "**Non.** La plus-value réalisée lors de la vente de votre **résidence principale et de ses dépendances** (cave, garage, place de stationnement, cour…) est totalement exonérée d'impôt sur le revenu et de prélèvements sociaux (CGI, art. 150 U, II, 1°).\n\nConditions :\n\n- Il s'agit de votre habitation habituelle et effective (occupée la majeure partie de l'année).\n- Le logement doit être votre résidence principale **au moment de la vente** (tolérances limitées en cas de déménagement juste avant la cession, et pour les personnes entrées en établissement de soins).\n- En cas de séparation ou divorce : exonération maintenue si l'un des ex-conjoints a occupé le logement jusqu'à la mise en vente.\n\n**Autres exonérations principales** (sous conditions) :\n\n- Bien détenu depuis **plus de 22 ans** (exonération d'IR) et **plus de 30 ans** (prélèvements sociaux).\n- **Première cession d'un logement autre que la résidence principale** si vous remployez le prix de vente pour acheter ou construire votre habitation principale dans les 2 ans et que vous n'avez pas été propriétaire de votre résidence principale dans les 4 années précédentes.\n- Prix de vente **inférieur ou égal à 15 000 €**.\n- Cession par des titulaires de pension de vieillesse ou de carte d'invalidité sous conditions de ressources.\n- Expropriation pour cause d'utilité publique, certains remembrements.\n\nEn pratique, le notaire calcule et déclare la plus-value et paie l'impôt le cas échéant ; vous reportez ensuite le montant sur votre déclaration de revenus.",
      "sources": [
        {
          "label": "Service-Public.fr — Impôt sur le revenu : plus-value immobilière, vérifié le 15/04/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F10864"
        },
        {
          "label": "Impots.gouv.fr — Je vends mon bien immobilier, vais-je payer de la plus-value ?",
          "url": "https://www.impots.gouv.fr/particulier/questions/je-vends-mon-bien-immobilier-vais-je-payer-de-la-plus-value-immobiliere"
        },
        {
          "label": "Code général des impôts, art. 150 U — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "plus-value-calcul-abattements",
        "taxe-habitation-residences-secondaires",
        "ifi-seuil-bareme"
      ]
    },
    {
      "id": "plus-value-calcul-abattements",
      "title": "Plus-value immobilière des particuliers : calcul, abattements pour durée de détention, taux 19 % + 17,2 %",
      "keywords": [
        "plus-value calcul",
        "abattement durée détention",
        "19% 17,2%",
        "résidence secondaire vente",
        "22 ans 30 ans",
        "taxe plus-value 50000"
      ],
      "question": "Comment est calculée la plus-value lors de la vente d'une résidence secondaire ?",
      "answer": "**Formule** : plus-value brute = prix de cession (diminué des frais de vente) − prix d'acquisition (majoré des frais d'acquisition — forfait 7,5 % — et des travaux — forfait 15 % si détention > 5 ans, ou montants réels justifiés).\n\n**Abattement pour durée de détention** (par années pleines au-delà de la 5e) :\n\n| Durée de détention | Abattement IR | Abattement prélèvements sociaux |\n|---|---|---|\n| Jusqu'à 5 ans | 0 % | 0 % |\n| 6e à 21e année | 6 %/an | 1,65 %/an |\n| 22e année | 4 % | 1,60 % |\n| 23e à 30e année | Exonéré (IR) | 9 %/an |\n| Au-delà de 22 ans | **Exonération totale d'IR** | — |\n| Au-delà de 30 ans | — | **Exonération totale de PS** |\n\n**Taux d'imposition** (après abattements) :\n\n- Impôt sur le revenu : **19 %** (CGI, art. 200 B).\n- Prélèvements sociaux : **17,2 %**.\n- **Taxe supplémentaire** de 2 % à 6 % pour les plus-values imposables supérieures à 50 000 € (hors ventes exonérées et terrains à bâtir).\n\n*Exemple* : bien détenu 10 ans, plus-value brute de 100 000 € → abattement IR 30 % (6 % × 5) = 70 000 € taxables → IR 13 300 € ; abattement PS 8,25 % = 91 750 € taxables → PS 15 781 €.\n\nLes **moins-values** immobilières ne sont jamais imputables (CGI, art. 150 VD). Le notaire établit la déclaration 2048-IMM et règle l'impôt lors de la vente ; la plus-value est ensuite reportée sur la déclaration de revenus.",
      "sources": [
        {
          "label": "Service-Public.fr — Impôt sur le revenu : plus-value immobilière, vérifié le 15/04/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F10864"
        },
        {
          "label": "BOFiP — RFPI : abattement pour durée de détention (BOI-RFPI-PVI-20-20)",
          "url": "https://bofip.impots.gouv.fr/bofip/292-PGP.html/identifiant%3DBOI-RFPI-PVI-20-20-20230718"
        },
        {
          "label": "Code général des impôts, art. 150 U à 150 VH, 200 B — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "plus-value-residence-principale",
        "lmnp-reel-amortissement",
        "exit-tax"
      ]
    },
    {
      "id": "donation-abattements-parente",
      "title": "Droits de donation : abattements par lien de parenté et rappel fiscal de 15 ans",
      "keywords": [
        "donation",
        "donner à mes enfants",
        "abattement 100000",
        "donation petit-enfant",
        "15 ans donation",
        "donner argent enfant"
      ],
      "question": "Combien puis-je donner à mes enfants sans payer de droits ?",
      "answer": "**Abattements 2026** applicables aux donations entre vifs, selon le lien avec le donateur (renouvelables tous les 15 ans, par donateur et par donataire) :\n\n| Lien | Abattement |\n|---|---|\n| Enfant (ligne directe), ou ascendant | **100 000 €** |\n| Petit-enfant | **31 865 €** |\n| Arrière-petit-enfant | **5 310 €** |\n| Conjoint ou partenaire de PACS | **80 724 €** |\n| Frère ou sœur | **15 932 €** |\n| Neveu ou nièce | **7 967 €** |\n| Personne handicapée (cumulable avec tous les autres) | **159 325 €** |\n\nAucun abattement entre concubins (hors PACS ou mariage).\n\n**Rappel fiscal de 15 ans** : les abattements (et les tranches basses du barème) se consomment sur une période glissante de 15 ans par couple donateur/donataire. Une donation enregistrée il y a plus de 15 ans n'est plus prise en compte : l'abattement redevient pleinement utilisable.\n\n*Exemple* : chaque enfant peut recevoir **200 000 €** (2 × 100 000 €) de ses deux parents tous les 15 ans en franchise totale de droits — auxquels peut s'ajouter le don familial de sommes d'argent exonéré de 31 865 € par ascendant.\n\nLe don familial exonéré (CGI, art. 790 G) : **31 865 €** en espèces, chèque ou virement, si le donateur a **moins de 80 ans** et le donataire est majeur (enfant, petit-enfant, arrière-petit-enfant, ou neveu/nièce à défaut de descendance). Il se **cumule** avec l'abattement de 100 000 €.",
      "sources": [
        {
          "label": "Impots.gouv.fr — Calcul et paiement des droits (abattements, périodicité 15 ans), mis à jour 28/11/2025",
          "url": "https://www.impots.gouv.fr/particulier/calcul-et-paiement-des-droits"
        },
        {
          "label": "Service-Public.fr — Droits de donation selon le lien avec le donateur, vérifié le 13/05/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F14203"
        },
        {
          "label": "Code général des impôts, art. 779, 790 B, 790 D, 790 G — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "donation-bareme-ligne-directe",
        "dons-manuels-declaration-2735",
        "donation-partage",
        "demembrement-usufruit-nue-propriete"
      ]
    },
    {
      "id": "donation-bareme-ligne-directe",
      "title": "Droits de donation en ligne directe : barème 2026 et exemple de calcul",
      "keywords": [
        "barème donation",
        "droits donation",
        "calcul donation",
        "donation 200000",
        "tarif ligne directe"
      ],
      "question": "Quel est le barème des droits de donation entre parents et enfants ?",
      "answer": "Après application de l'abattement (100 000 € par parent et par enfant), le surplus taxable est soumis au **barème progressif en ligne directe** (inchangé en 2026) :\n\n| Part taxable après abattement | Taux |\n|---|---|\n| Jusqu'à 8 072 € | 5 % |\n| De 8 073 € à 12 109 € | 10 % |\n| De 12 110 € à 15 932 € | 15 % |\n| De 15 933 € à 552 324 € | 20 % |\n| De 552 325 € à 902 838 € | 30 % |\n| De 902 839 € à 1 805 677 € | 40 % |\n| Au-delà de 1 805 677 € | 45 % |\n\n*Exemple officiel* : donation de 200 000 € d'un parent à un enfant, abattement de 100 000 € → 100 000 € taxables :\n\n- 8 072 € × 5 % = 403,60 €\n- 4 037 € × 10 % = 403,70 €\n- 3 823 € × 15 % = 573,45 €\n- 84 068 € × 20 % = 16 813,60 €\n- **Total des droits : 18 194 €**\n\n**Attention au rappel fiscal** : si une donation du même donateur a été enregistrée dans les 15 années précédentes, les droits sont calculés sur le **cumul** des donations, abattements et tranches déjà consommés ; les droits déjà payés viennent en déduction.\n\nLes droits sont en principe payés par le donataire, mais le donateur peut les régler sans que cela constitue un supplément de donation.",
      "sources": [
        {
          "label": "Service-Public.fr — Droits à payer sur une donation selon le lien avec le donateur, vérifié le 13/05/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F14203"
        },
        {
          "label": "Impots.gouv.fr — Calcul et paiement des droits (barème ligne directe, exemples)",
          "url": "https://www.impots.gouv.fr/particulier/calcul-et-paiement-des-droits"
        },
        {
          "label": "Code général des impôts, art. 777 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "donation-abattements-parente",
        "succession-droits",
        "donation-partage"
      ]
    },
    {
      "id": "succession-droits",
      "title": "Droits de succession 2026 : exonération du conjoint, barème ligne directe, collatéraux et non-parents",
      "keywords": [
        "succession",
        "héritage",
        "droits de succession",
        "hériter",
        "conjoint exonéré",
        "abattement succession",
        "barème héritage"
      ],
      "question": "Quels droits vais-je payer sur un héritage ?",
      "answer": "**Conjoint survivant et partenaire de PACS : totalement exonérés** de droits de succession (sans abattement à calculer).\n\n**Ligne directe** (enfants, parents) : abattement de **100 000 €** par enfant/parent, puis barème progressif (identique aux donations) :\n\n| Part taxable après abattement | Taux |\n|---|---|\n| Jusqu'à 8 072 € | 5 % |\n| De 8 073 € à 12 109 € | 10 % |\n| De 12 110 € à 15 932 € | 15 % |\n| De 15 933 € à 552 324 € | 20 % |\n| De 552 325 € à 902 838 € | 30 % |\n| De 902 839 € à 1 805 677 € | 40 % |\n| Au-delà de 1 805 677 € | 45 % |\n\n**Autres liens** :\n\n| Lien | Abattement | Tarif |\n|---|---|---|\n| Frère/sœur | 15 932 € | 35 % jusqu'à 24 430 €, 45 % au-delà |\n| Neveu/nièce | 7 967 € | 55 % |\n| Parent jusqu'au 4e degré | 1 594 € | 55 % |\n| Non-parent (concubin, ami…) | 1 594 € | 60 % |\n| Personne handicapée (abattement supplémentaire cumulable) | 159 325 € | — |\n\n**Exonération frère/sœur** si les 3 conditions sont réunies au décès : célibataire, veuf, divorcé ou séparé ; plus de 50 ans ou infirme ; avoir vécu avec le défunt les 5 années précédentes.\n\n**Points pratiques** :\n\n- L'actif taxable = actif − dettes ; les **frais funéraires** sont déductibles dans la limite de 1 500 €.\n- Le petit-enfant qui hérite **par représentation** de son parent décédé bénéficie de l'abattement de 100 000 € (partagé entre représentants).\n- Les donations reçues du défunt dans les **15 ans** précédant le décès sont rapportées fiscalement (consommation des abattements).\n- La déclaration de succession doit être déposée dans les **6 mois** du décès (12 mois si décès hors de France).",
      "sources": [
        {
          "label": "Service-Public.fr — Droits à payer sur une succession selon le lien avec le défunt, vérifié le 06/03/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F35794"
        },
        {
          "label": "Impots.gouv.fr — Comment calculer les droits de succession ?, mis à jour 31/03/2026",
          "url": "https://www.impots.gouv.fr/particulier/questions/comment-dois-je-calculer-les-droits-de-succession"
        },
        {
          "label": "Code général des impôts, art. 750 ter, 777, 779 — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "assurance-vie-succession",
        "donation-abattements-parente",
        "donation-partage",
        "demembrement-usufruit-nue-propriete"
      ]
    },
    {
      "id": "assurance-vie-succession",
      "title": "Assurance-vie et transmission : abattement 152 500 € (art. 990 I) et primes après 70 ans (art. 757 B)",
      "keywords": [
        "assurance-vie",
        "152500",
        "décès assurance vie",
        "bénéficiaire assurance vie",
        "transmission assurance vie",
        "70 ans assurance vie"
      ],
      "question": "Comment l'assurance-vie est-elle taxée au décès de l'assuré ?",
      "answer": "L'assurance-vie est **hors succession** : les capitaux versés aux bénéficiaires désignés ne passent pas par la déclaration de succession mais sont soumis à un régime propre, selon l'âge de l'assuré au moment du versement des primes.\n\n**Primes versées avant 70 ans** (contrats souscrits après le 20/11/1991, primes versées depuis le 13/10/1998 — CGI, art. 990 I) :\n\n- Abattement de **152 500 € par bénéficiaire** (tous contrats confondus du même assuré).\n- Au-delà : prélèvement de **20 %** jusqu'à 700 000 € par bénéficiaire, puis **31,25 %**.\n\n**Primes versées après 70 ans** (CGI, art. 757 B) :\n\n- Les primes (hors intérêts, qui restent exonérés) sont soumises aux droits de succession après un abattement **global de 30 500 €** partagé entre bénéficiaires.\n- Le barème appliqué dépend du lien de parenté avec le défunt.\n\n**Bénéficiaires totalement exonérés** : le conjoint marié et le partenaire de PACS (ainsi que les frères/sœurs remplissant les conditions d'exonération des droits de succession).\n\n*Exemple officiel* : 150 000 € versés à 69 ans (avec 2 500 € d'intérêts) au profit d'un voisin → abattement de 152 500 €, impôt 0 €. Si 50 000 € avaient été versés après 70 ans : 50 000 − 30 500 = 19 500 € taxables au tarif selon le lien (pour un non-parent : 60 % après abattement de 1 594 €).\n\nAstuce de transmission : les contrats démembrés (usufruit au conjoint, nue-propriété aux enfants) se valorisent selon le barème de l'art. 669 du CGI.",
      "sources": [
        {
          "label": "Impots.gouv.fr — Je suis bénéficiaire d'une assurance vie, comment la déclarer ?, vérifié le 26/05/2026",
          "url": "https://www.impots.gouv.fr/particulier/questions/je-suis-beneficiaire-dune-assurance-vie-comment-la-declarer"
        },
        {
          "label": "BOFiP — TCAS : prélèvement sur les sommes versées au décès, art. 990 I (BOI-TCAS-AUT-60)",
          "url": "https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant%3DBOI-TCAS-AUT-60-20230330"
        },
        {
          "label": "Code général des impôts, art. 990 I et 757 B — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "succession-droits",
        "demembrement-usufruit-nue-propriete",
        "donation-partage"
      ]
    },
    {
      "id": "donation-partage",
      "title": "Donation-partage : figer la valeur des biens et répartir entre héritiers de son vivant",
      "keywords": [
        "donation-partage",
        "partage enfants",
        "transmission anticipée",
        "donation notaire",
        "égalité héritiers"
      ],
      "question": "Quels sont les avantages d'une donation-partage par rapport à une donation simple ?",
      "answer": "La **donation-partage** (art. 1075 et s. du Code civil) est un acte notarié par lequel un parent (ou un grand-parent) répartit de son vivant tout ou partie de son patrimoine entre ses héritiers présomptifs.\n\n**Avantages fiscaux et civils** :\n\n- **Valeurs figées** : contrairement à la donation simple (rapportée en valeur au jour du partage successoral), les biens donnés sont évalués au jour de la donation-partage. Les plus-values ultérieures ne sont donc pas rééquilibrées entre héritiers : pas de contestation à l'ouverture de la succession.\n- **Égalité maîtrisée** : le donateur peut attribuer des biens différents à chacun (à charge de soulte), tout en préservant la réserve héréditaire.\n- **Fiscalité identique aux donations classiques** : abattement de **100 000 € par parent et par enfant** (renouvelable tous les 15 ans), puis barème en ligne directe (5 % à 45 %).\n- **Donation-partage conjonctive** : les deux parents peuvent donner ensemble, doublant les abattements utilisables (200 000 € par enfant).\n- **Réserve d'usufruit possible** : donation de la seule nue-propriété avec conservation de l'usage ou des revenus (voir le barème de l'art. 669 CGI).\n\n**Conditions** : acte notarié obligatoire ; acceptation des donataires ; possibilité d'y inclure des petits-enfants (donation-partage transgénérationnelle).\n\nLa donation-partage est l'outil privilégié pour transmettre un bien immobilier ou une entreprise familiale en évitant l'indivision successorale conflictuelle.",
      "sources": [
        {
          "label": "Service-Public.fr — Droits à payer sur une donation selon le lien avec le donateur",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F14203"
        },
        {
          "label": "Impots.gouv.fr — Calcul et paiement des droits",
          "url": "https://www.impots.gouv.fr/particulier/calcul-et-paiement-des-droits"
        },
        {
          "label": "Code civil, art. 1075 et suivants — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721/"
        }
      ],
      "related": [
        "donation-abattements-parente",
        "donation-bareme-ligne-directe",
        "demembrement-usufruit-nue-propriete"
      ]
    },
    {
      "id": "demembrement-usufruit-nue-propriete",
      "title": "Démembrement usufruit / nue-propriété : barème fiscal de l'article 669 CGI",
      "keywords": [
        "démembrement",
        "usufruit",
        "nue-propriété",
        "donner nue-propriété",
        "garder usufruit",
        "barème 669",
        "donation réserve usufruit"
      ],
      "question": "Comment est valorisée la nue-propriété lors d'une donation avec réserve d'usufruit ?",
      "answer": "Donner la **nue-propriété** en conservant l'**usufruit** (droit d'habiter le bien ou d'en percevoir les loyers) réduit l'assiette taxable : seule la valeur de la nue-propriété est soumise aux droits, selon le barème fiscal de l'**article 669 du CGI** (inchangé en 2026).\n\n**Usufruit viager — barème selon l'âge de l'usufruitier** :\n\n| Âge de l'usufruitier | Usufruit | Nue-propriété |\n|---|---|---|\n| Moins de 21 ans | 90 % | 10 % |\n| 21 à 30 ans | 80 % | 20 % |\n| 31 à 40 ans | 70 % | 30 % |\n| 41 à 50 ans | 60 % | 40 % |\n| 51 à 60 ans | 50 % | 50 % |\n| 61 à 70 ans | 40 % | 60 % |\n| 71 à 80 ans | 30 % | 70 % |\n| 81 à 90 ans | 20 % | 80 % |\n| 91 ans et plus | 10 % | 90 % |\n\n**Usufruit temporaire** (durée fixe) : 23 % de la pleine propriété par période de 10 ans (23 % jusqu'à 10 ans, 46 % de 11 à 20 ans, 69 % de 21 à 30 ans), sans dépasser la valeur viager.\n\n*Exemple* : à 65 ans, vous donnez la nue-propriété d'un bien de 400 000 € à votre enfant → valeur taxable 60 % × 400 000 = **240 000 €** ; après abattement de 100 000 €, droits calculés sur 140 000 € (au lieu de 300 000 € en pleine propriété).\n\n**Effet au décès** : le nu-propriétaire devient plein propriétaire automatiquement, **sans droits de succession supplémentaires** (art. 1133 CGI).\n\nAttention : ce barème fiscal est obligatoire pour les droits de mutation ; il peut différer des clés « économiques » pratiquées pour les SCPI démembrées.",
      "sources": [
        {
          "label": "Code général des impôts, art. 669 (barème de l'usufruit) — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        },
        {
          "label": "Impots.gouv.fr — Calcul et paiement des droits",
          "url": "https://www.impots.gouv.fr/particulier/calcul-et-paiement-des-droits"
        }
      ],
      "related": [
        "donation-partage",
        "donation-abattements-parente",
        "assurance-vie-succession",
        "ifi-seuil-bareme"
      ]
    },
    {
      "id": "dons-manuels-declaration-2735",
      "title": "Dons manuels et dons familiaux d'argent : déclaration (formulaire 2735) et exonération 31 865 €",
      "keywords": [
        "don manuel",
        "2735",
        "don argent",
        "déclarer un don",
        "don familial",
        "virement parents",
        "présent d'usage"
      ],
      "question": "Dois-je déclarer un don d'argent reçu de mes parents ?",
      "answer": "**Oui.** Tout don manuel (argent, valeurs, objets) doit être déclaré par le donataire, même s'il n'ouvre droit à aucune taxation : c'est la date d'enregistrement qui fait courir le délai de 15 ans pour les abattements.\n\n**Modalités (2026)** :\n\n- Depuis le **1er janvier 2026**, la déclaration est **obligatoirement en ligne** (espace Finances publiques > Déclarer > Déclarer un don), sauf cas de dispense : le formulaire papier **n° 2735** reste alors utilisable, en double exemplaire auprès du service de l'enregistrement.\n- Don de plus de **15 000 €** : option possible pour ne déclarer et payer les droits que dans le mois du décès du donateur (formulaire n° 2734, dépôt spontané dans le mois du don).\n\n**Don familial de sommes d'argent exonéré** (CGI, art. 790 G) : **31 865 €** tous les 15 ans par donateur et par donataire, sous conditions :\n\n- donateur âgé de **moins de 80 ans** ;\n- donataire majeur (ou émancipé), enfant, petit-enfant ou arrière-petit-enfant (neveu/nièce à défaut de descendance) ;\n- versement par chèque, virement ou espèces ;\n- **déclaration dans le mois du don** (délai strict : son dépassement fait perdre l'exonération).\n\nCe dispositif se **cumule** avec l'abattement de 100 000 € en ligne directe.\n\n**Présents d'usage** : les cadeaux d'anniversaire, de mariage, etc., d'un montant raisonnable au regard du train de vie du donateur, n'ont pas à être déclarés et ne sont pas taxés.",
      "sources": [
        {
          "label": "Impots.gouv.fr — Don manuel (déclaration en ligne obligatoire au 01/01/2026, formulaires 2735/2734), vérifié le 20/03/2026",
          "url": "https://www.impots.gouv.fr/particulier/don-manuel"
        },
        {
          "label": "Service-Public.fr — Droits de donation : biens imposables et principales exonérations",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F10203"
        },
        {
          "label": "Code général des impôts, art. 790 G et 635 A — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "donation-abattements-parente",
        "donation-bareme-ligne-directe"
      ]
    },
    {
      "id": "taxe-fonciere-exonerations",
      "title": "Taxe foncière 2026 : exonérations (75 ans, AAH), dégrèvement 100 € et plafonnement selon les revenus",
      "keywords": [
        "taxe foncière",
        "exonération taxe foncière",
        "75 ans",
        "dégrèvement",
        "plafonnement taxe foncière",
        "propriétaire impôt local"
      ],
      "question": "Puis-je être exonéré de taxe foncière en 2026 ?",
      "answer": "La taxe foncière sur les propriétés bâties (TFPB) est due par tout propriétaire, mais plusieurs mécanismes l'allègent selon l'âge et les revenus (résidence principale ; revenus 2025 retenus pour 2026).\n\n**Exonération totale** (résidence principale) :\n\n- **Plus de 75 ans** au 1er janvier 2026, sous conditions de ressources — l'exonération peut s'étendre à une résidence secondaire si vous l'habitez ;\n- Bénéficiaires de l'**AAH**, de l'**ASI** ou de l'**ASPA**, quel que soit l'âge ;\n- Ancien logement des personnes entrées en maison de retraite ou soins de longue durée (Aspa/AAH, ou +75 ans sous conditions de ressources).\n\n**Plafonds de revenu fiscal de référence 2025** pour l'exonération 2026 (métropole) : **12 793 €** pour 1 part, 16 209 € pour 1,5 part, 19 625 € pour 2 parts, + 3 416 € par demi-part supplémentaire.\n\n**Dégrèvement de 100 €** : pour les **65 à 75 ans** sous les mêmes plafonds de ressources.\n\n**Plafonnement à 50 % des revenus** (CGI, art. 1391 B ter) : pour la résidence principale, la part de taxe foncière qui excède 50 % des revenus du foyer est supprimée, si vous n'êtes pas soumis à l'IFI et si votre RFR 2025 ne dépasse pas **30 083 €** (1 part, métropole ; 42 645 € pour 2 parts).\n\n**Autres exonérations** : constructions neuves (2 ans, sauf délibération contraire), logements à haute performance énergétique (3 à 5 ans sur délibération), exonérations temporaires des logements sociaux.\n\nEn cas de perte du droit à exonération, celle-ci est prolongée 2 ans, puis des abattements dégressifs s'appliquent 2 ans.",
      "sources": [
        {
          "label": "Service-Public.fr — Taxe foncière sur les propriétés bâties (TFPB), vérifié le 08/07/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F59"
        },
        {
          "label": "Code général des impôts, art. 1417, 1391 B ter — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "taxe-habitation-residences-secondaires",
        "tlv-thlv-logements-vacants",
        "ifi-seuil-bareme"
      ]
    },
    {
      "id": "taxe-habitation-residences-secondaires",
      "title": "Taxe d'habitation sur les résidences secondaires et majoration en zone tendue (5 % à 60 %)",
      "keywords": [
        "taxe d'habitation",
        "résidence secondaire",
        "majoration zone tendue",
        "taxe habitation 2026",
        "maison vacances impôt"
      ],
      "question": "Quelle taxe d'habitation pour ma résidence secondaire en 2026 ?",
      "answer": "La taxe d'habitation est **supprimée pour les résidences principales** depuis 2023, mais reste due pour les **résidences secondaires** (logements meublés dont vous avez la libre disposition au 1er janvier de l'année).\n\n**Calcul** : valeur locative cadastrale × taux votés par les collectivités. Les résidences secondaires ne bénéficient d'**aucun abattement**.\n\n**Majoration en zone tendue** : les communes situées en zone tendue (déséquilibre marqué entre offre et demande de logements) peuvent, sur délibération, **majorer la part communale de 5 % à 60 %**. Depuis 2023, plusieurs milliers de communes (littoral, montagne, grandes agglomérations) peuvent l'appliquer ; un simulateur officiel permet de vérifier si votre commune est concernée.\n\n**Exonérations de la majoration** (sur demande) :\n\n- double résidence pour raison **professionnelle** ;\n- ancien logement conservé après entrée en établissement de soins ;\n- impossibilité d'occuper le logement comme habitation principale pour une cause indépendante de votre volonté (travaux, logement invendu ou inoccupé malgré une mise en vente/location au prix du marché).\n\n**Obligation déclarative** : chaque propriétaire doit déclarer l'occupation de ses logements dans « Gérer mes biens immobiliers » sur impots.gouv.fr — défaut ou inexactitude : **amende de 150 € par local**.",
      "sources": [
        {
          "label": "Service-Public.fr — Taxe d'habitation sur les résidences secondaires, vérifié le 02/03/2026",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F42"
        },
        {
          "label": "Impots.gouv.fr — Comment est calculée la taxe d'habitation pour ma résidence secondaire ?, vérifié le 06/07/2026",
          "url": "https://www.impots.gouv.fr/particulier/questions/comment-est-calculee-la-taxe-dhabitation-pour-ma-residence-secondaire"
        },
        {
          "label": "Code général des impôts, art. 1407 et 1407 bis — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "tlv-thlv-logements-vacants",
        "taxe-fonciere-exonerations",
        "plus-value-calcul-abattements"
      ]
    },
    {
      "id": "tlv-thlv-logements-vacants",
      "title": "Taxes sur les logements vacants : TLV (17 %/34 %) et THLV",
      "keywords": [
        "TLV",
        "THLV",
        "logement vacant",
        "appartement vide",
        "taxe vacance",
        "logement inoccupé"
      ],
      "question": "Mon logement reste vide : quelles taxes risqué-je de payer ?",
      "answer": "Deux taxes distinctes visent les logements **non meublés et inoccupés** ; elles ne sont pas concernées par la suppression de la taxe d'habitation sur les résidences principales.\n\n**TLV — taxe annuelle sur les logements vacants** (CGI, art. 232) :\n\n- Applicable dans les communes des zones tendues (agglomérations de plus de 50 000 habitants avec déséquilibre offre/demande, liste fixée par décret).\n- Due par le propriétaire ou l'usufruitier d'un logement vacant **depuis au moins 1 an au 1er janvier** de l'année d'imposition.\n- Taux sur la valeur locative : **17 % la 1re année**, **34 % les années suivantes**. Produit versé à l'Anah.\n\n**THLV — taxe d'habitation sur les logements vacants** :\n\n- Dans les communes hors TLV qui l'ont instaurée par délibération.\n- Logement vacant **depuis plus de 2 ans** au 1er janvier.\n- Taux identique à celui de la taxe d'habitation sur les résidences secondaires de la commune.\n\n**Exonérations communes** :\n\n- logement occupé **plus de 90 jours consécutifs** dans l'année ;\n- vacance involontaire (mise en vente ou location au prix du marché sans preneur) ;\n- travaux nécessaires à l'habitabilité dépassant **25 % de la valeur du logement** ;\n- résidence secondaire meublée soumise à la taxe d'habitation.\n\n**Déclaration** : via « Gérer mes biens immobiliers » sur impots.gouv.fr ; défaut de déclaration : amende de **150 € par local**.",
      "sources": [
        {
          "label": "Service-Public.fr — Taxe annuelle sur les logements vacants (TLV) et taxe d'habitation sur les logements vacants (THLV), vérifié le 11/06/2025",
          "url": "https://www.service-public.fr/particuliers/vosdroits/F17293"
        },
        {
          "label": "Impots.gouv.fr — TLV et THLV : qui est concerné ?",
          "url": "https://www.impots.gouv.fr/particulier/questions/taxe-sur-les-logements-vacants-tlv-et-taxe-dhabitation-sur-les-logements"
        },
        {
          "label": "Code général des impôts, art. 232 et 1407 ter — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "taxe-habitation-residences-secondaires",
        "taxe-fonciere-exonerations"
      ]
    },
    {
      "id": "exit-tax",
      "title": "Exit tax : conditions 2026 pour les plus-values latentes en cas de départ de France",
      "keywords": [
        "exit tax",
        "expatriation",
        "quitter la France",
        "plus-values latentes",
        "déménager à l'étranger",
        "sursis paiement"
      ],
      "question": "Je m'expatrie : suis-je concerné par l'exit tax ?",
      "answer": "L'exit tax (CGI, art. 167 bis) impose vos **plus-values latentes** sur titres (actions, parts sociales, titres démembrés, créances de complément de prix et plus-values en report) lorsque vous transférez votre domicile fiscal hors de France.\n\n**Conditions cumulatives** :\n\n1. Avoir été fiscalement domicilié en France **au moins 6 ans au cours des 10 années** précédant le départ ;\n2. Détenir (avec le foyer fiscal) au jour du départ :\n   - soit une participation directe ou indirecte d'**au moins 50 %** des bénéfices sociaux d'une société ;\n   - soit un portefeuille de titres dont la valeur globale excède **800 000 €**.\n\n**Imposition** : la plus-value latente (valeur au départ − prix d'acquisition, abattement pour durée de détention éventuel) est soumise à l'impôt sur le revenu (12,8 % ou barème progressif) et aux prélèvements sociaux — taux global de **17,2 %**, porté à **18,6 % pour les départs intervenus en 2026** (notice officielle 2074-ETD). Les moins-values latentes ne sont ni imputables ni reportables.\n\n**Sursis de paiement** :\n\n- **Automatique** pour un départ vers l'UE ou un État de l'EEE ayant conclu les conventions requises ;\n- **Sur demande** (avec garanties) pour les autres États ; la demande doit être déposée **au moins 90 jours avant** le transfert.\n\n**Dégrèvements** : retour en France dans les 2 ans (5 ans dans certains cas) sans avoir cédé les titres ; conservation des titres 2 ans (cas général) ou 5 ans (participations ≥ 50 %) après le départ, hors sursis sur demande non régularisé.\n\n**Déclaration** : formulaire n° 2074-ETD au moment du départ, puis suivi annuel (2074-ETS) pendant le sursis.",
      "sources": [
        {
          "label": "Impots.gouv.fr — Je quitte la France, suis-je concerné par l'exit tax ?",
          "url": "https://www.impots.gouv.fr/particulier/questions/je-quitte-la-france-suis-je-concerne-par-lexit-tax"
        },
        {
          "label": "Impots.gouv.fr — Notice 2074-ETD 2026 (exit tax, taux et sursis)",
          "url": "https://www.impots.gouv.fr/sites/default/files/formulaires/2074-etd/2026/2074-etd_5518.pdf"
        },
        {
          "label": "Code général des impôts, art. 167 bis — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "plus-value-calcul-abattements",
        "ifi-seuil-bareme"
      ]
    },
    {
      "id": "lmnp-reel-amortissement",
      "title": "Location meublée (LMNP) au réel : amortissement, réintégration à la revente et seuils micro-BIC 2025-2026",
      "keywords": [
        "LMNP",
        "location meublée",
        "amortissement",
        "régime réel BIC",
        "loueur meublé",
        "micro-BIC",
        "Airbnb fiscalité"
      ],
      "question": "Comment fonctionne l'amortissement en LMNP au réel, et que change la loi de finances 2025 ?",
      "answer": "La location meublée relève des **BIC** (bénéfices industriels et commerciaux), pas des revenus fonciers. Au **régime réel**, vous déduisez les charges réelles (intérêts d'emprunt, travaux, taxe foncière, charges de copropriété…) **et l'amortissement** du bien (hors terrain), du mobilier et des travaux, qui réduit fortement — souvent à zéro — le bénéfice imposable les premières années. Le déficit (hors amortissements) s'impute sur les revenus LMNP des 10 années suivantes, jamais sur le revenu global (sauf statut LMP).\n\n**Seuils micro-BIC** (revenus 2025, déclarés en 2026 — loi Le Meur du 19/11/2024, CGI, art. 50-0) :\n\n| Activité | Plafond de recettes | Abattement forfaitaire |\n|---|---|---|\n| Meublés classés et chambres d'hôtes | 77 700 € | 50 % |\n| Meublés de tourisme **non classés** | **15 000 €** | **30 %** |\n| Location meublée longue durée (hors tourisme) | 77 700 € | 50 % |\n\nAu-delà (ou sur option), le régime réel s'impose : déclaration n° 2031 auprès du SIE et comptabilité (expert-comptable recommandé).\n\n**Nouveauté LF 2025 (art. 84)** : pour les **cessions réalisées depuis le 15 février 2025**, les amortissements déduits des loyers sont **réintégrés dans le calcul de la plus-value** de cession, avant abattement pour durée de détention — ce qui augmente l'impôt à la revente. Exception : biens en résidences-services (étudiantes, seniors, pour personnes handicapées). Les exonérations de plus-value après 22 ans (IR) et 30 ans (prélèvements sociaux) restent acquises.\n\nPour l'imposition annuelle des loyers (barème IR + prélèvements sociaux de **17,2 %** pour les revenus 2025, portés à **18,6 %** pour les revenus 2026 — LFSS 2026), voir le domaine « Revenus & IR ».",
      "sources": [
        {
          "label": "Impots.gouv.fr — Je vends mon bien immobilier : nouveautés LMNP (réintégration des amortissements)",
          "url": "https://www.impots.gouv.fr/particulier/questions/je-vends-mon-bien-immobilier-vais-je-payer-de-la-plus-value-immobiliere"
        },
        {
          "label": "Service-Public.fr — Hébergement touristique et micro-entreprise : règles applicables aux revenus 2025, vérifié le 21/02/2026",
          "url": "https://www.service-public.fr/professionnels-entreprises/vosdroits/F39451"
        },
        {
          "label": "Impots.gouv.fr — Brochure pratique IR 2026, nouveautés revenus 2025 (loi Le Meur)",
          "url": "https://www.impots.gouv.fr/www2/fichiers/documentation/brochure/ir_2026/pdf_integral/Brochure-IR-2026.pdf"
        },
        {
          "label": "Code général des impôts, art. 50-0 et 150 VB — Légifrance",
          "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/"
        }
      ],
      "related": [
        "plus-value-calcul-abattements",
        "taxe-habitation-residences-secondaires",
        "ifi-assiette-exonerations"
      ]
    }
  ]
}
;

export default domain;
