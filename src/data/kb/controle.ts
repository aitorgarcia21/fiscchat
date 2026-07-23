import type { KbDomain } from "@/types/kb";

const domain: KbDomain = {
  "domain": "controle",
  "label": "Contrôle & sanctions",
  "updatedAt": "2026-07",
  "entries": [
    {
      "id": "types-controle",
      "title": "Les types de contrôle fiscal",
      "keywords": ["contrôle des impôts", "contrôle fiscal", "vérification de comptabilité", "contrôle sur pièces", "examen de situation fiscale personnelle", "ESFP", "examen de comptabilité", "avis de vérification", "redressement"],
      "question": "Quels sont les différents types de contrôle fiscal ?",
      "answer": "L'administration des impôts contrôle les déclarations ainsi que les actes utilisés pour l'établissement des impôts, droits, taxes et redevances (art. L10 du Livre des procédures fiscales — **LPF**). Quatre formes de contrôle coexistent :\n\n| Type de contrôle | Qui est concerné | Modalités | Encadrement |\n|---|---|---|---|\n| **Contrôle sur pièces** | Tous les contribuables | Examen au bureau du service, à partir des déclarations ; demandes écrites de renseignements ou de justifications | Sans déplacement ; limité par les délais de reprise |\n| **Vérification de comptabilité** (art. L13, L47 s. LPF) | Entreprises et professionnels tenant une comptabilité | Sur place, après envoi d'un **avis de vérification** ; examen de la comptabilité | Présence sur place limitée à **3 mois** pour les petites entreprises (art. L52 LPF, seuils du micro-fiscal) |\n| **Examen de comptabilité** (art. L13 O A, L47 A LPF) | Contribuables dont la comptabilité est informatisée | À distance, à partir du **fichier des écritures comptables (FEC)** | Délais de reprise classiques |\n| **Examen contradictoire de la situation fiscale personnelle (ESFP)** (art. L12, L16 LPF) | Personnes physiques | Contrôle de cohérence de l'ensemble des revenus ; échanges écrits contradictoires | Maximum **1 an** à compter de la réception de l'avis de vérification |\n\nDes procédures exceptionnelles existent en outre pour les suspicions de fraude grave : la **visite et saisie** (perquisition fiscale autorisée par un juge, art. L16 B LPF) et la **flagrance fiscale** (art. L16-0 BA LPF).\n\nQuelle que soit la forme, le contrôle est encadré par la **charte des droits et obligations du contribuable vérifié**, annexée au LPF, et par les délais de prescription.",
      "sources": [
        { "label": "LPF, titre II — Le droit de contrôle de l'administration (art. L10 à L80 E) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069583/LEGISCTA000006147328/" },
        { "label": "LPF, art. L47 (avis de vérification et garanties) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033815149" }
      ],
      "related": ["deroulement-controle", "garanties-charte", "delais-reprise"]
    },
    {
      "id": "deroulement-controle",
      "title": "Déroulement d'un contrôle et marges d'intervention",
      "keywords": ["déroulement contrôle", "proposition de rectification", "redressement", "débat oral et contradictoire", "délai 30 jours", "observations contribuable", "avis de vérification", "mise en recouvrement"],
      "question": "Comment se déroule un contrôle fiscal et quand puis-je intervenir ?",
      "answer": "Un contrôle contradictoire suit des étapes strictement encadrées par le LPF :\n\n1. **Avis de vérification** : l'administration informe le contribuable du contrôle et des années vérifiées (art. L47 LPF pour la vérification de comptabilité, art. L16 LPF pour l'ESFP). L'avis mentionne, **sous peine de nullité**, la faculté de se faire assister d'un conseil de son choix ; il est accompagné de la charte du contribuable vérifié.\n2. **Débat oral et contradictoire** : échanges avec le vérificateur pendant les opérations, puis réunion de synthèse avant toute conclusion. Le contribuable peut aussi demander un entretien avec le supérieur hiérarchique du vérificateur.\n3. **Proposition de rectification (PR)** : document écrit et **motivé** exposant les rehaussements envisagés (art. L57 LPF). Le contribuable dispose de **30 jours** pour répondre (art. L11 LPF), délai **prorogeable de 30 jours supplémentaires** sur simple demande adressée avant son expiration.\n4. **Réponse de l'administration** : elle doit être motivée. Pour les petites entreprises (chiffre d'affaires inférieur à **1 526 000 €** — ventes — ou **460 000 €** — prestations et activités non commerciales), la réponse est due dans **60 jours** : le silence vaut alors acceptation des observations (art. L58 LPF).\n5. **Mise en recouvrement** : émission de l'avis d'imposition ou de l'avis de mise en recouvrement ; une réclamation contentieuse reste ensuite possible (art. L190 LPF).\n\n**Vos leviers à chaque étape** : observations écrites, pièces justificatives, entretiens, saisine d'une commission consultative (art. L59 LPF) ou de l'interlocuteur départemental / conciliateur fiscal de votre département. Même en l'absence de redressement, l'administration peut vous adresser un avis d'absence de rectification, utile pour la sécurité juridique.",
      "sources": [
        { "label": "LPF — Procédures de rectification (art. L54 B à L64 C) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069583/LEGISCTA000006163091/" },
        { "label": "LPF, art. L47 (avis de vérification et garanties) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033815149" }
      ],
      "related": ["types-controle", "garanties-charte", "conciliation-commissions"]
    },
    {
      "id": "garanties-charte",
      "title": "La charte du contribuable vérifié et les garanties procédurales",
      "keywords": ["charte du contribuable vérifié", "garanties contribuable", "droits du contribuable", "assistance avocat contrôle", "nullité procédure", "contrôle des impôts", "recours"],
      "question": "Quelles garanties me protègent pendant un contrôle fiscal ?",
      "answer": "Le contribuable vérifié bénéficie d'un faisceau de garanties légales, récapitulées dans la **charte des droits et obligations du contribuable vérifié**, annexée au LPF et remise avec l'avis de vérification :\n\n- **Pas de double contrôle** : l'administration ne peut pas procéder à une nouvelle vérification des mêmes écritures, pour les mêmes impôts et la même période (art. L10 LPF).\n- **Assistance** : vous pouvez vous faire assister à tout moment par un conseil de votre choix (avocat, expert-comptable…) ; cette faculté doit figurer dans l'avis de vérification, **sous peine de nullité** de la procédure (art. L47, L16 LPF).\n- **Débat oral et contradictoire** : le vérificateur doit échanger avec vous sur les points litigieux avant de conclure ; une réunion de synthèse clôt les opérations sur place.\n- **Délais contradictoires** : proposition de rectification motivée, 30 jours de réponse prorogeables de 30 jours (art. L57, L11 LPF), réponse motivée de l'administration ; réponse en 60 jours — sinon acceptation — pour les petites entreprises (art. L58 LPF).\n- **Prescription** : l'administration ne peut pas contrôler au-delà des délais de reprise (art. L169 s. LPF).\n- **Voies de recours** : saisine d'une commission consultative (art. L59 LPF), réclamation contentieuse (art. L190 LPF), puis juge administratif.\n\n**Point essentiel** : la violation d'une garantie substantielle (absence de mention de l'assistance, défaut de motivation, dépassement des durées légales) entraîne la **nullité de la procédure** et des impositions qui en résultent. Faites-vous conseiller dès la réception de l'avis de vérification.",
      "sources": [
        { "label": "Livre des procédures fiscales (charte annexée) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069583/" },
        { "label": "LPF, art. L47 (avis de vérification et garanties) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033815149" }
      ],
      "related": ["deroulement-controle", "delais-reprise", "recours-gracieux-reclamation"]
    },
    {
      "id": "delais-reprise",
      "title": "Délais de reprise de l'administration (prescription fiscale)",
      "keywords": ["délai prescription", "prescription fiscale", "droit de reprise", "délai de reprise", "3 ans", "6 ans", "10 ans", "activité occulte", "combien d'années contrôle"],
      "question": "Combien d'années en arrière l'administration fiscale peut-elle contrôler ?",
      "answer": "Le droit de reprise de l'administration est limité dans le temps par l'art. L169 et suivants du LPF :\n\n| Situation | Délai de reprise | Fondement |\n|---|---|---|\n| **Droit commun** (IR, IS, TVA…) | **3 ans** : jusqu'au 31 décembre de la 3e année suivant celle au titre de laquelle l'imposition est due | art. L169, al. 1 LPF |\n| **Cas particuliers** : droits de mutation à titre gratuit (succession, donation) ; omissions ou insuffisances révélées par une procédure judiciaire passée en force de chose jugée | **6 ans** | LPF, titre II, chapitre IV (art. L168 à L189) |\n| **Activité occulte** (activité non déclarée + non déclarée au registre des entreprises, ou activité illicite) | **10 ans** | art. L169, al. 2 LPF |\n| **Fausse domiciliation fiscale à l'étranger** | **10 ans** | art. L169, al. 3 LPF |\n| **Comptes, contrats, trusts ou actifs numériques à l'étranger non déclarés** | **10 ans** (sauf si les soldes cumulés des comptes n'ont jamais dépassé **50 000 €** dans l'année) | art. L169 LPF renvoyant aux art. 123 bis, 209 B, 1649 A, 1649 AA, 1649 AB et 1649 bis C CGI |\n| **Procès-verbal de flagrance fiscale** (art. L16-0 BA LPF) | **10 ans** | art. L169 LPF |\n\n**Exemple (en 2026)** : sauf cas particulier, l'administration peut contrôler les revenus de **2023** (jusqu'au 31/12/2026), **2024** (31/12/2027) et **2025** (31/12/2028).\n\n**Attention** : l'activité occulte cumule délai de 10 ans **et** majoration de 80 %. À ne pas confondre avec la **prescription du recouvrement** : une fois l'impôt mis en recouvrement, l'administration dispose de **4 ans** pour le recouvrer (art. L274 LPF).\n\n**Conseil pratique** : conservez vos documents comptables et justificatifs au moins **6 ans** (art. L102 B LPF), et 10 ans si vous avez des avoirs à l'étranger.",
      "sources": [
        { "label": "LPF, art. L169 (délais de reprise) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051759330" },
        { "label": "LPF, titre II, chapitre IV — Les délais de prescription (art. L168 à L189) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006147335" }
      ],
      "related": ["types-controle", "majorations-sanctions", "poursuites-saisies"]
    },
    {
      "id": "interet-retard",
      "title": "L'intérêt de retard : taux 2026 et calcul",
      "keywords": ["intérêt de retard", "taux intérêt de retard 2026", "0,20 %", "pénalités retard", "amende retard paiement", "calcul intérêts"],
      "question": "Quel est le taux de l'intérêt de retard fiscal en 2026 ?",
      "answer": "L'intérêt de retard **n'est pas une sanction** : il compense le préjudice du Trésor du fait d'un paiement tardif et s'applique même en cas de totale bonne foi.\n\n**Taux applicable en 2026** : **0,20 % par mois, soit 2,4 % par an** (art. 1727, III du CGI), inchangé depuis le 1er janvier 2018.\n\n**Calcul** : il court par mois entiers, du premier jour du mois suivant celui où l'impôt devait être acquitté jusqu'au dernier jour du mois du paiement. Pour l'**impôt sur le revenu**, le point de départ est fixé au **1er juillet de l'année suivant celle des revenus** : pour les revenus 2025 déclarés au printemps 2026, il court à compter du **1er juillet 2026**. Exemple : 2 000 € dus, dépôt en octobre 2026 → 4 mois × 0,20 % = **16 €** d'intérêts (auxquels s'ajoute, le cas échéant, la majoration de retard).\n\n**Cas où il n'est pas dû** (art. 1727, II CGI) :\n- insuffisance de déclaration n'excédant pas **5 %** de la base d'imposition (IR/IS) ou **10 %** (droits d'enregistrement), sauf manquement délibéré ;\n- position prise par une **mention expresse et motivée** dans la déclaration (ou note annexée), si l'administration la remet en cause ensuite.\n\n**Taux réduits** : **0,10 %/mois** en cas de droit à l'erreur (régularisation spontanée de bonne foi, art. 1727, V CGI) ; **0,14 %/mois** en cas de régularisation en cours de contrôle (art. L62 LPF : intérêt réduit de 30 %).",
      "sources": [
        { "label": "CGI, art. 1727 (intérêt de retard) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051213330" },
        { "label": "BOFiP BOI-CF-INF-10-10-20 — Taux de l'intérêt de retard", "url": "https://bofip.impots.gouv.fr/bofip/1458-PGP.html/identifiant%3DBOI-CF-INF-10-10-20-20210707" }
      ],
      "related": ["retard-declaration", "majorations-sanctions", "droit-erreur-essoc"]
    },
    {
      "id": "retard-declaration",
      "title": "Retard ou défaut de déclaration : majorations de 10 %, 40 %, 80 %",
      "keywords": ["retard déclaration", "majoration 10 %", "majoration 40 %", "majoration 80 %", "mise en demeure", "taxation d'office", "amende", "pénalité déclaration"],
      "question": "Quelles pénalités en cas de retard ou d'absence de déclaration ?",
      "answer": "Le défaut de production d'une déclaration dans les délais entraîne une **majoration proportionnelle aux droits** mis à la charge du contribuable (art. 1728, 1 du CGI) :\n\n| Situation | Majoration |\n|---|---|\n| Dépôt tardif **spontané**, ou dépôt dans les **30 jours** suivant la réception d'une mise en demeure | **10 %** |\n| Déclaration toujours non déposée **30 jours après une mise en demeure** | **40 %** |\n| Découverte d'une **activité occulte** (activité jamais déclarée à l'administration ni au registre des entreprises) | **80 %** |\n\nCes majorations **s'ajoutent à l'intérêt de retard** de 0,20 % par mois (art. 1727 CGI). Exemple en 2026 : impôt sur le revenu 2025 de 2 000 € déclaré spontanément en octobre 2026 → 200 € de majoration (10 %) + 16 € d'intérêts de retard (4 mois).\n\n**Si vous ne réagissez pas** : après une mise en demeure restée sans réponse, l'administration peut établir l'imposition par voie de **taxation d'office** (art. L66, L69 et L70 LPF). En cas de **défaut de paiement** des droits à l'échéance, une majoration de **5 %** peut en outre s'appliquer (art. 1731 CGI).\n\n**Bon réflexe** : déposez et payez au plus vite, même tardivement — la majoration reste alors de 10 % et le droit à l'erreur peut réduire l'intérêt de retard de moitié pour une première erreur de bonne foi.",
      "sources": [
        { "label": "CGI — Sanctions fiscales (art. 1728 et suivants) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006162915" },
        { "label": "CGI, art. 1727 (intérêt de retard) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051213330" }
      ],
      "related": ["interet-retard", "majorations-sanctions", "regularisation-spontanee"]
    },
    {
      "id": "majorations-sanctions",
      "title": "Majorations pour comportement fautif : 40 %, 80 %, 100 %",
      "keywords": ["majoration", "sanctions fiscales", "manquement délibéré", "mauvaise foi", "manœuvres frauduleuses", "abus de droit", "80 %", "amende", "activité occulte", "opposition à contrôle"],
      "question": "Majorations fiscales de 40 %, 80 % ou 100 % : quand s'appliquent-elles ?",
      "answer": "Lorsque l'administration relève des **inexactitudes, omissions ou insuffisances** dans une déclaration, elle applique une majoration graduée selon le comportement du contribuable (art. 1729 du CGI) :\n\n| Comportement | Taux | Texte |\n|---|---|---|\n| **Manquement délibéré** (mauvaise foi : intention d'éluder l'impôt démontrée) | **40 %** | art. 1729, a CGI |\n| **Manœuvres frauduleuses** (fausses factures, sociétés écrans, falsifications…) | **80 %** | art. 1729, c CGI |\n| **Abus de droit** (montage à but exclusivement fiscal, art. L64 LPF) | **80 %** — ramené à **40 %** si le contribuable n'a pas eu l'initiative principale du montage ni n'en a été le principal bénéficiaire | art. 1729, b CGI |\n| **Activité occulte** ou procès-verbal de flagrance fiscale | jusqu'à **100 %** | art. 1728, 1-c et 1729, dernier al. CGI |\n| **Opposition à contrôle fiscal** | **100 %** | art. 1732 CGI |\n\n**Points clés** :\n- La **charge de la preuve** de l'intention frauduleuse pèse sur l'administration, qui doit motiver la majoration dans la proposition de rectification.\n- Ces majorations se **cumulent avec l'intérêt de retard** (0,20 %/mois) ; appliquées à une déclaration tardive rehaussée, les majorations de l'art. 1729 se substituent à celle de l'art. 1728 sur la fraction concernée.\n- Les majorations de 40 % et 80 % peuvent être **contestées** (observations, réclamation, juge administratif) ou faire l'objet d'une **remise gracieuse** (art. L247 LPF).\n- Au-delà de certains seuils, l'application de ces majorations déclenche une **dénonciation automatique au procureur** (voir l'entrée sur la fraude pénale).",
      "sources": [
        { "label": "CGI, art. 1729 (majorations pour insuffisance de déclaration) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020051904" },
        { "label": "BOFiP BOI-CF-INF-10-20-20 — Majorations de l'article 1729 du CGI", "url": "https://bofip.impots.gouv.fr/bofip/2592-PGP.html/identifiant%3DBOI-CF-INF-10-20-20-20170308" }
      ],
      "related": ["retard-declaration", "interet-retard", "fraude-penale"]
    },
    {
      "id": "droit-erreur-essoc",
      "title": "Le droit à l'erreur (loi ESSOC)",
      "keywords": ["droit à l'erreur", "loi ESSOC", "bonne foi", "rectification", "correction déclaration", "régularisation spontanée", "première erreur"],
      "question": "Qu'est-ce que le droit à l'erreur et comment en bénéficier ?",
      "answer": "Institué par la **loi n°2018-727 du 10 août 2018** pour un État au service d'une société de confiance (« loi ESSOC »), le droit à l'erreur reconnaît qu'un contribuable de bonne foi peut se tromper sans être traité comme un fraudeur.\n\n**Conditions cumulatives** (art. 1727, V du CGI) :\n- il s'agit d'une **première erreur** commise de **bonne foi** ;\n- la déclaration initiale a été déposée **dans les délais** ;\n- vous déposez **spontanément une déclaration rectificative**, avant que l'administration n'exerce son droit de reprise ;\n- vous **payez les droits dus** avec la rectification (ou dans le délai de paiement de l'avis d'imposition rectificatif, ou via un plan de règlement accepté).\n\n**Effets** :\n- **intérêt de retard réduit de moitié** : 0,10 % par mois au lieu de 0,20 % ;\n- en pratique, **pas de majoration de 10 %** pour le dépôt rectificatif spontané de bonne foi (doctrine administrative).\n\n**Limites** : le dispositif ne s'applique ni aux comportements de mauvaise foi, ni aux infractions dites « exclusives de bonne foi ». En cas de contrôle déjà engagé, un régime voisin s'applique : la régularisation en cours de vérification (art. L62 LPF, intérêt réduit de 30 %).\n\n**En pratique** : corrigez depuis votre espace sécurisé impots.gouv.fr (« corriger ma déclaration ») ou par courrier, et conservez les justificatifs de l'erreur réparée.",
      "sources": [
        { "label": "CGI, art. 1727, V (réduction d'intérêt de retard — droit à l'erreur) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051213330" },
        { "label": "BOFiP BOI-CF-INF-10-10-20 — Intérêt de retard : cas particuliers (droit à l'erreur, régularisation)", "url": "https://bofip.impots.gouv.fr/bofip/1458-PGP.html/identifiant%3DBOI-CF-INF-10-10-20-20210707" }
      ],
      "related": ["regularisation-spontanee", "interet-retard", "rescrits"]
    },
    {
      "id": "rescrits",
      "title": "Les rescrits fiscaux : sécuriser sa situation",
      "keywords": ["rescrit", "rescrit fiscal", "prise de position", "sécuriser situation fiscale", "rescrit TVA", "rescrit crédit d'impôt", "accord tacite", "délai rescrit"],
      "question": "Comment obtenir une prise de position formelle de l'administration (rescrit fiscal) ?",
      "answer": "Le **rescrit fiscal** permet à un contribuable de bonne foi de demander à l'administration sa prise de position formelle sur une situation de fait au regard d'un texte fiscal (art. L80 B du LPF). La demande doit être **écrite, précise et complète**.\n\n| Type de rescrit | Délai de réponse | Silence de l'administration |\n|---|---|---|\n| **Rescrit général** — toute question fiscale, y compris une question de TVA (art. L80 B, 1° LPF) | 3 mois (indicatif) | **Ne vaut pas accord** : seule une réponse expresse engage l'administration |\n| **Rescrits spéciaux** : crédit d'impôt recherche (3°), jeune entreprise innovante (4°), établissement stable (6°), prix de transfert (7°), fusion-scission-apport (9°), etc. (art. L80 B, 2° à 13° LPF) | 3 mois | **Vaut accord** (accord tacite opposable) |\n| **Rescrit dons / mécénat** (art. L80 C LPF) | 6 mois | Vaut accord |\n| **Rescrit valeur** (évaluation d'entreprise avant transmission, art. L18 LPF) | 6 mois | Vaut accord |\n| **Rescrit anti-abus** (montage soumis au regard de l'abus de droit, art. L64 B LPF) | 6 mois | Vaut accord |\n\n**Valeur de la réponse** : une prise de position formelle (ou un accord tacite) est **opposable à l'administration** en cas de contrôle ultérieur, tant que la situation de fait et le droit restent inchangés. Rappel utile : la doctrine publiée au BOFiP est elle-même opposable à l'administration (art. L80 A LPF).\n\n**En cas de refus** : vous pouvez demander un **second examen** collégial dans les **2 mois** (art. L80 CB LPF). Depuis le décret n°2025-366 du 22 avril 2025, les demandes se déposent **en ligne** via l'espace sécurisé impots.gouv.fr (particuliers et professionnels).",
      "sources": [
        { "label": "LPF, art. L80 B (rescrit fiscal) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053544570" },
        { "label": "LPF, titre II — Le droit de contrôle de l'administration (art. L10 à L80 E) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069583/LEGISCTA000006147328/" }
      ],
      "related": ["droit-erreur-essoc", "garanties-charte"]
    },
    {
      "id": "regularisation-spontanee",
      "title": "Régularisation spontanée ou en cours de contrôle",
      "keywords": ["régularisation", "déclaration rectificative", "rattrapage impôts", "spontané", "L62", "erreur déclaration", "correction"],
      "question": "Vaut-il mieux régulariser une erreur avant ou après le début d'un contrôle ?",
      "answer": "Plus vous régularisez tôt, moins cela coûte. Trois situations :\n\n| Moment de la régularisation | Intérêt de retard | Majorations |\n|---|---|---|\n| **Spontanée, avant tout contrôle** (droit à l'erreur, art. 1727, V CGI) | Réduit de **50 %** (0,10 %/mois) | En principe **aucune** pour une première erreur de bonne foi |\n| **En cours de contrôle** ou dans les **30 jours** d'une demande de l'administration ou d'une proposition de rectification (art. L62 LPF) | Réduit de **30 %** (70 % de l'intérêt, soit 0,14 %/mois) | Évite l'aggravation à 40 % ou 80 % |\n| **Après redressement notifié** | Taux plein (0,20 %/mois) | 10 %, 40 %, 80 % voire 100 % selon le comportement |\n\n**Conditions de la régularisation en cours de contrôle (art. L62 LPF)** :\n- dépôt d'une **déclaration complémentaire dans les 30 jours** de la demande de régularisation ;\n- **paiement intégral** des droits supplémentaires et des intérêts (immédiat, au plus tard à la date limite de l'avis d'imposition, ou via un plan de règlement accepté par le comptable) ;\n- la régularisation ne doit pas concerner une infraction « exclusive de bonne foi ».\n\n**En résumé** : la régularisation spontanée est toujours la meilleure stratégie — elle préserve votre bonne foi, réduit les intérêts et écarte les majorations. Une **remise gracieuse** des pénalités restantes reste ensuite possible (art. L247 LPF).",
      "sources": [
        { "label": "LPF, art. L62 (procédure de régularisation) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037312536" },
        { "label": "CGI, art. 1727, V (droit à l'erreur) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051213330" }
      ],
      "related": ["droit-erreur-essoc", "recours-gracieux-reclamation", "interet-retard"]
    },
    {
      "id": "recours-gracieux-reclamation",
      "title": "Réclamation contentieuse et recours gracieux",
      "keywords": ["réclamation contentieuse", "recours gracieux", "remise gracieuse", "contester impôt", "délai réclamation", "sursis de paiement", "transaction fiscale", "tribunal administratif"],
      "question": "Comment contester un avis d'imposition ou demander une remise ?",
      "answer": "Deux voies complémentaires existent :\n\n**1. La réclamation contentieuse** (art. L190 LPF) — pour contester le bien-fondé ou le montant de l'imposition :\n- **Délai** : jusqu'au **31 décembre de la deuxième année** suivant celle de la mise en recouvrement (impôts d'État ; art. R*196-1 LPF). Pour les **impôts directs locaux**, jusqu'au 31 décembre de l'année suivante. En cas de reprise par l'administration, vous disposez d'un **délai égal au sien** pour vos propres réclamations.\n- **Traitement** : l'administration répond dans **6 mois** (prolongeable de 3 mois maximum) ; tout rejet doit être **motivé**.\n- **Suite** : en cas de rejet ou de réponse implicite, saisine du **tribunal administratif** dans un délai de 2 mois.\n\n**2. Le recours gracieux** (art. L247 LPF) — pour demander une remise ou une modération :\n- Porte sur les **majorations, amendes fiscales, intérêts de retard** et, en impôts directs, parfois sur l'impôt lui-même (générosité fiscale, difficultés financières). Le principal des droits d'enregistrement, de l'IFI et de la taxe de publicité foncière ne peut pas être remis.\n- Une **transaction** peut être proposée : depuis le décret n°2025-366 du 22 avril 2025, la proposition écrite de l'administration précise les pénalités réclamées en cas d'acceptation ; vous avez **30 jours** pour accepter ou refuser.\n\n**Pendant le litige** : le paiement reste exigible, sauf **sursis de paiement** (art. L277 LPF) accordé sous réserve de garanties suffisantes (caution, hypothèque) — il suspend l'exigibilité jusqu'à la décision.",
      "sources": [
        { "label": "LPF — Le contentieux de l'impôt (art. R*190-1 et suivants) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069583/LEGISCTA000006133985/" },
        { "label": "LPF, art. L247 (remises, modérations et transactions) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049633806" }
      ],
      "related": ["conciliation-commissions", "poursuites-saisies", "garanties-charte"]
    },
    {
      "id": "conciliation-commissions",
      "title": "Les commissions de conciliation",
      "keywords": ["commission départementale", "conciliation", "commission des impôts directs", "avis commission", "désaccord redressement", "recours amiable"],
      "question": "Qu'est-ce que la commission départementale (de conciliation) et comment la saisir ?",
      "answer": "Lorsque le désaccord persiste après la proposition de rectification et vos observations, l'administration doit, **si vous le demandez**, soumettre le litige pour avis à une commission consultative (art. L59 du LPF) ; elle peut aussi la saisir de sa propre initiative.\n\n**Deux commissions principales** :\n- **Commission des impôts directs et des taxes sur le chiffre d'affaires** — départementale (art. 1651 CGI) ou nationale (art. 1651 H CGI) : compétente pour les désaccords sur le montant du résultat (BIC, BNC, BA) ou du chiffre d'affaires déterminés selon un mode réel, certaines exonérations d'entreprises nouvelles, les rémunérations non déductibles ou les valeurs vénales retenues pour la TVA (champ fixé par l'art. L59 A LPF).\n- **Commission départementale de conciliation** (art. 667 CGI ; art. L59 B LPF) : compétente en cas d'insuffisance des prix ou évaluations ayant servi de base aux **droits d'enregistrement**, à la **taxe de publicité foncière** ou à l'**IFI**.\n\n**Déroulement** : procédure contradictoire — le rapport de l'administration et les documents invoqués doivent être tenus à votre disposition ; vous pouvez être entendu et assisté.\n\n**Portée** : l'avis est **consultatif** — il ne lie pas l'administration, mais il est souvent suivi et constitue un argument de poids pour la suite. Après l'établissement du rôle, la **réclamation contentieuse** reste ouverte (art. L190 LPF), puis le juge administratif.",
      "sources": [
        { "label": "LPF, art. L59 (saisine des commissions consultatives) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045764241" },
        { "label": "LPF, art. L59 B (commission départementale de conciliation) — Légifrance", "url": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000036428550" }
      ],
      "related": ["deroulement-controle", "recours-gracieux-reclamation"]
    },
    {
      "id": "poursuites-saisies",
      "title": "Saisies et poursuites : SATD, hypothèque légale",
      "keywords": ["saisie", "SATD", "saisie administrative à tiers détenteur", "hypothèque légale", "poursuites", "recouvrement", "impayé impôts", "saisie conservatoire", "avis de mise en recouvrement"],
      "question": "Impôts impayés : quelles saisies l'administration peut-elle pratiquer ?",
      "answer": "Après l'**avis de mise en recouvrement** et les relances, le comptable public dispose de mesures d'exécution forcée puissantes, sans passer par un juge :\n\n**La saisie administrative à tiers détenteur (SATD)** — art. L262 du LPF :\n- elle est notifiée à un tiers qui détient des sommes vous appartenant : **banque, employeur, locataire, client**… ;\n- l'exemplaire notifié au redevable doit mentionner les **délais et voies de recours**, sous peine de nullité ;\n- elle emporte **effet d'attribution immédiate** : le tiers saisi doit verser les fonds dans les **30 jours**, sous peine de devoir les payer majorés de l'intérêt légal ;\n- elle peut porter sur un **contrat d'assurance-vie rachetable** (rachat forcé dans la limite de la créance) ;\n- protections : le **solde bancaire insaisissable (SBI)** est préservé (montant fixé par décret, compris entre 500 € et 3 000 €) et les frais bancaires sont plafonnés à 10 % du montant dû, dans la limite d'un plafond réglementaire.\n\n**L'hypothèque légale du Trésor** — art. L269 du LPF : pour garantir ses créances, le comptable dispose d'une hypothèque sur **tous les immeubles** du redevable, rendue opposable par inscription.\n\n**Saisies conservatoires** — art. L272 B s. du LPF : en cas de menace sur le recouvrement (organisation d'insolvabilité, départ à l'étranger…), des biens peuvent être bloqués avant même toute poursuite.\n\n**Limite** : l'action en recouvrement se prescrit par **4 ans** (art. L274 LPF). Bon réflexe : contactez vite le service recouvrement pour un **délai de paiement**, ou le conciliateur fiscal, plutôt que de laisser courir.",
      "sources": [
        { "label": "LPF, art. L262 (saisie administrative à tiers détenteur) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000036365793/" },
        { "label": "LPF, art. L269 (hypothèque légale du Trésor) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044981737" },
        { "label": "LPF — Les procédures de recouvrement (art. L252 à L275 A) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006147339" }
      ],
      "related": ["recours-gracieux-reclamation", "fraude-penale"]
    },
    {
      "id": "fraude-penale",
      "title": "Fraude fiscale pénale : délits et peines",
      "keywords": ["fraude fiscale", "pénal", "prison", "amende fraude", "1741", "verrou de Bercy", "commission des infractions fiscales", "dénonciation procureur", "bande organisée"],
      "question": "Quels risques pénaux en cas de fraude fiscale ?",
      "answer": "La fraude fiscale est un **délit** (art. 1741 du CGI) : quiconque s'est **frauduleusement soustrait** — ou a tenté — à l'établissement ou au paiement de l'impôt (déclaration volontairement omise, dissimulation de sommes imposables, organisation d'insolvabilité, toute autre manière frauduleuse) encourt, **indépendamment des sanctions fiscales** :\n\n- **peine de principe** : **5 ans d'emprisonnement et 500 000 € d'amende**, le montant de l'amende pouvant être porté au **double du produit de l'infraction** ;\n- **peines aggravées** : **7 ans d'emprisonnement et 3 000 000 € d'amende** lorsque les faits sont commis **en bande organisée** ou facilités par des comptes ou contrats à l'étranger, l'interposition de personnes ou d'entités, une fausse identité ou de faux documents, une domiciliation fiscale fictive à l'étranger ou un acte fictif.\n\nL'art. 1743 du CGI punit des mêmes peines les **écritures comptables omises ou fictives** (ex. falsification du FEC). En cas de dissimulation, le délit n'est constitué que si elle excède **1/10 de la somme imposable ou 153 €**.\n\n**Engagement des poursuites** (« verrou de Bercy », art. L228 et L231 LPF) : les poursuites supposent en principe une **plainte de l'administration** déposée après avis conforme de la **Commission des infractions fiscales**. Mais l'administration **dénonce d'office au procureur** les dossiers portant sur plus de **100 000 €** de droits assortis des majorations les plus graves (40 % en récidive, 80 %, 100 %). La **loi n°2026-534 du 25 juin 2026** relative à la lutte contre les fraudes sociales et fiscales a encore renforcé ce dispositif : les agents fiscaux sont **déliés du secret professionnel** à l'égard du procureur pour échanger des informations (art. L142 LPF) et les hypothèses de peines aggravées ont été étendues.\n\n**Cumul et garanties** : sanctions fiscales et pénales peuvent se cumuler, sous le contrôle de **proportionnalité** du juge pénal — le Conseil constitutionnel a réservé l'art. 1741 aux cas **les plus graves** (décision n°2016-545 QPC du 24 juin 2016). La peine privative de liberté est **réduite des deux tiers** pour l'auteur ou le complice qui, ayant averti l'autorité, permet de faire cesser l'infraction ou d'identifier les autres auteurs. Les condamnations peuvent enfin être **publiées**.",
      "sources": [
        { "label": "CGI — Pénalités (art. 1741 et suivants) — Légifrance", "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006114518" },
        { "label": "Loi n°2026-534 du 25 juin 2026 relative à la lutte contre les fraudes sociales et fiscales — Légifrance (JORF)", "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054309429" },
        { "label": "Fraudes sociales et fiscales : une loi pour mieux les détecter et lutter — economie.gouv.fr (29/06/2026)", "url": "https://www.economie.gouv.fr/actualites/fraudes-sociales-et-fiscales-une-loi-pour-mieux-les-detecter-et-lutter" }
      ],
      "related": ["majorations-sanctions", "poursuites-saisies", "delais-reprise"]
    }
  ]
}
;

export default domain;
