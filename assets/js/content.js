/* =====================================================================
   CONTENU DU PORTFOLIO — c'est le seul fichier à modifier.
   PORTFOLIO CONTENT — this is the only file you need to edit.

   1. Toute valeur qui commence par "TODO:" s'affiche en pointillés
      (en mode brouillon) : remplacez-la par votre vraie information.
   2. Chaque texte existe en deux langues : { fr: "...", en: "..." }.
   3. Quand un projet est terminé : done: true, puis remplissez
      results, recommendation et links.
   4. Avant d'envoyer le lien aux recruteurs : draft: false.
   ===================================================================== */

window.SITE = {
  draft: true,           // true = surligne les champs à compléter. Mettre false avant publication.
  hideUnfinished: false, // true = masque les projets dont done = false.
  // ordre d'affichage des projets / display order of the projects
  order: ["retail", "olist", "tgv", "dvf", "carburant", "accidents", "velib", "eco2mix", "maintenance", "air"],

  profile: {
    name: "Chukwuemeka Okwor",
    initials: "CO",
    photo: "assets/img/photo.jpg",          // photo carrée (640×640)
    email: "okworcloud@gmail.com",
    phone: "+33 7 80 88 44 36",
    linkedin: "https://www.linkedin.com/in/okworchukwuemeka",
    github: "TODO:https://github.com/votre-compte",
    cv: { fr: "assets/cv/CV-FR.pdf", en: "assets/cv/CV-EN.pdf" }, // déposez vos PDF ici
    city: { fr: "Basé à Saint-Étienne (France), mobile dans toute l'Europe", en: "Based in Saint-Étienne, France, open to relocating across Europe" },
    // deux stages recherchés / two internships sought
    stage1: { fr: "Stage de M1 : avril – sept.\u00a02027", en: "M1 internship: Apr – Sep\u00a02027" },
    stage2: { fr: "Stage de fin d'études : dès janv.\u00a02028", en: "End-of-studies internship: from Jan\u00a02028" },
    languages: [
      { fr: "Anglais : langue maternelle", en: "English: native" },
      { fr: "Français : B2–C1 (professionnel)", en: "French: B2–C1 (professional working proficiency)" }
    ]
  },

  education: [
    {
      when: "2026 – 2028",
      title: { fr: "Master Informatique, parcours Cyber-Physical & Social Systems (CPS²) : IA et IoT", en: "Master's in Computer Science, Cyber-Physical & Social Systems track (CPS²): AI and IoT" },
      where: "Université Jean Monnet, Saint-Étienne",
      text: {
        fr: "Systèmes cyber-physiques, IoT et edge computing, jumeaux numériques, apprentissage automatique pour systèmes physiques. Formation internationale enseignée en anglais.",
        en: "Cyber-physical systems, IoT and edge computing, digital twins, machine learning for physical systems. International programme taught in English."
      }
    },
    {
      when: "2018 – 2024",
      title: { fr: "Licence en ingénierie électronique", en: "Bachelor's in Electronic Engineering" },
      where: { fr: "University of Nigeria, Nigéria", en: "University of Nigeria, Nigeria" },
      text: { fr: "Une formation d'ingénieur électronicien : je comprends comment les capteurs et les circuits produisent les données que j'analyse aujourd'hui.", en: "An electronic engineering degree: I understand how the sensors and circuits that generate the data I now analyse actually work." }
    }
  ],

  experience: [
    {
      when: { fr: "Janv. 2025 – janv. 2026", en: "Jan 2025 – Jan 2026" },
      title: { fr: "Ingénieur junior infrastructure & cloud", en: "Junior Infrastructure & Cloud Engineer" },
      where: "CyberSwitch",
      bullets: [
        { fr: "Audit des serveurs d'hébergement web physiques et virtuels : identification des goulets d'étranglement de performance et des améliorations de sécurité.", en: "Audited physical and virtual web-hosting servers, identifying performance bottlenecks and security improvements." },
        { fr: "Configuration de la supervision (Zabbix, CloudWatch), suivi des performances et gestion des journaux (logs).", en: "Set up system monitoring (Zabbix, CloudWatch), tracked performance and managed logs." },
        { fr: "Scripts Python et Bash pour automatiser les déploiements, les configurations et les tâches récurrentes.", en: "Wrote Python and Bash scripts to automate deployments, configuration and recurring admin tasks." },
        { fr: "Gestion d'une infrastructure hybride reliant services web locaux et cloud, pour la haute disponibilité.", en: "Managed hybrid infrastructure linking on-premise web services to the cloud for high availability." }
      ],
      transfer: {
        fr: "Ce que j'en garde pour la data : les logs et les métriques de supervision sont des séries temporelles. J'ai appris à les collecter, à y repérer une anomalie et à automatiser le travail répétitif en Python.",
        en: "What I bring to data work: logs and monitoring metrics are time series. I learned to collect them, spot anomalies in them and automate repetitive work in Python."
      }
    },
    {
      when: { fr: "Nov. 2022 – déc. 2024", en: "Nov 2022 – Dec 2024" },
      title: { fr: "Ingénieur logiciel Flutter", en: "Flutter Software Engineer" },
      where: { fr: "Nubiaville Ltd · Teachally · Cardio Autotech, Lagos (Nigéria)", en: "Nubiaville Ltd · Teachally · Cardio Autotech, Lagos (Nigeria)" },
      bullets: [
        { fr: "Persistance des données locales et synchronisation hors ligne avec SQLite et Hive.", en: "Local data persistence and seamless offline sync with SQLite and Hive." },
        { fr: "Intégration Firebase : authentification, Cloud Firestore et notifications push.", en: "Firebase integration: authentication, Cloud Firestore and push notifications." },
        { fr: "Tests unitaires, de widgets et d'intégration ; revues de code entre pairs.", en: "Unit, widget and integration tests; peer code reviews." }
      ],
      transfer: {
        fr: "Ce que j'en garde pour la data : structurer des données dans SQLite et Firestore, et la rigueur des tests, que j'applique aujourd'hui à la vérification de chaque chiffre.",
        en: "What I bring to data work: structuring data in SQLite and Firestore, and a testing discipline I now apply to checking every number."
      }
    }
  ],

  certifications: [
    { name: "Microsoft Certified: Azure Administrator Associate (AZ-104)", year: "TODO:Année", url: "TODO:https://learn.microsoft.com/…/credentials/…" },
    { name: "AWS Certified Solutions Architect – Associate", year: "TODO:Année", url: "TODO:https://www.credly.com/…" }
  ],

  /* -------------------------------------------------------------------
     PROJETS. tools : excel | sql | python | powerbi
     viz : motif animé décoratif de la carte (bars, line, heat, scatter, map, wave, flow, cohort, funnel, grid)
     ------------------------------------------------------------------- */
  projects: [
    {
      id: "tgv", tools: ["excel"], viz: "bars", done: false,
      sector: { fr: "Transport ferroviaire", en: "Rail transport" },
      title: { fr: "Ponctualité des TGV : quelles liaisons traiter en premier ?", en: "TGV punctuality: which routes should be fixed first?" },
      hook: {
        fr: "Classer les liaisons TGV selon le nombre de voyageurs touchés par les retards, pas seulement selon leur taux.",
        en: "Ranking TGV routes by how many trains are actually late, not only by their late rate."
      },
      context: {
        fr: "SNCF Voyageurs publie chaque mois la régularité de chaque liaison TGV. Un taux moyen national cache l'essentiel : une poignée d'axes à fort trafic concentre la plupart des trains en retard, et toutes les causes de retard ne dépendent pas de l'entreprise. Un responsable qualité a besoin d'une liste courte d'axes prioritaires, pas d'un classement par pourcentage.",
        en: "SNCF Voyageurs publishes monthly punctuality for every TGV route. A national average hides what matters: a handful of busy routes carry most of the late trains, and not every cause of delay is within the company's control. A quality manager needs a short list of priority routes, not a ranking by percentage."
      },
      questions: [
        { fr: "Quelles liaisons concentrent le plus de trains en retard en volume, et pas seulement en taux ?", en: "Which routes account for the most late trains in volume, not just in rate?" },
        { fr: "La ponctualité s'améliore-t-elle ou se dégrade-t-elle d'une année sur l'autre, liaison par liaison ?", en: "Is punctuality improving or worsening year on year, route by route?" },
        { fr: "Quelle part des retards relève de causes maîtrisables (matériel roulant, gestion en gare) plutôt qu'externes ?", en: "What share of delays comes from controllable causes (rolling stock, station operations) rather than external ones?" }
      ],
      data: {
        name: "SNCF Open Data · Régularité mensuelle TGV par liaisons",
        url: "https://ressources.data.sncf.com/explore/dataset/regularite-mensuelle-tgv-aqst/",
        meta: { fr: "≈ 12 900 lignes, 26 colonnes · licence ODbL", en: "≈ 12,900 rows, 26 columns · ODbL licence" }
      },
      steps: [
        { fr: "Import et typage avec Power Query, traitement des mois sans circulation et des valeurs manquantes.", en: "Import and typing with Power Query; handling months with no trains and missing values." },
        { fr: "Calcul du taux de ponctualité à l'arrivée et des moyennes pondérées par le nombre de circulations (SOMMEPROD), pour qu'une petite liaison ne pèse pas autant que Paris–Lyon.", en: "Arrival punctuality and averages weighted by number of trains (SUMPRODUCT), so a small route doesn't weigh as much as Paris–Lyon." },
        { fr: "Tableaux croisés dynamiques avec segments par année, axe et cause de retard.", en: "Pivot tables with slicers by year, route and cause of delay." },
        { fr: "Matrice volume × taux pour isoler les axes prioritaires.", en: "Volume × rate matrix to isolate the priority routes." },
        { fr: "Tableau de bord d'une page et note de synthèse pour un responsable qualité.", en: "One-page dashboard and a summary note for a quality manager." }
      ],
      kpis: [
        { fr: "Taux de ponctualité à l'arrivée", en: "On-time arrival rate" },
        { fr: "Trains en retard de plus de 15 min", en: "Trains more than 15 min late" },
        { fr: "Taux d'annulation", en: "Cancellation rate" },
        { fr: "Part des causes maîtrisables", en: "Share of controllable causes" }
      ],
      deliverables: [
        { fr: "Classeur Excel : données, calculs, TCD, tableau de bord", en: "Excel workbook: data, calculations, pivots, dashboard" },
        { fr: "Note de synthèse d'une page", en: "One-page summary note" }
      ],
      skills: ["Power Query", "TCD / PivotTables", "SOMMEPROD", "RECHERCHEX", "Mise en forme conditionnelle"],
      limits: {
        fr: "Données mensuelles agrégées par liaison : pas de détail train par train. Les causes sont des pourcentages déclarés par SNCF.",
        en: "Monthly data aggregated by route: no train-level detail. Causes are percentages reported by SNCF."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "carburant", tools: ["excel"], viz: "line", done: false,
      sector: { fr: "Logistique", en: "Logistics" },
      title: { fr: "Coût carburant d'une flotte : combien économiser en choisissant ses stations ?", en: "Fleet fuel costs: how much can choosing stations save?" },
      hook: {
        fr: "Un modèle de scénarios pour une PME de livraison, construit sur les prix publiés chaque jour par les stations françaises.",
        en: "A scenario model for a delivery SME, built on the prices French fuel stations publish every day."
      },
      context: {
        fr: "Une PME de livraison fait le plein au hasard des tournées. Les stations publient leurs prix chaque jour, et l'écart entre deux stations d'un même secteur peut être important. Le dirigeant veut savoir si une politique d'approvisionnement simple vaut l'effort. La flotte et le kilométrage sont des hypothèses documentées, faciles à remplacer par les chiffres réels d'une entreprise.",
        en: "A delivery SME refuels wherever its routes happen to pass. Stations publish their prices daily, and the gap between two stations in the same area can be large. The owner wants to know whether a simple refuelling policy is worth the effort. Fleet size and mileage are documented assumptions, easy to replace with a real company's figures."
      },
      questions: [
        { fr: "Quel est l'écart de prix du gazole entre stations d'un même secteur, et est-il stable dans le temps ?", en: "How large is the diesel price gap between stations in the same area, and is it stable over time?" },
        { fr: "Quelles stations retenir sur les axes de tournée habituels ?", en: "Which stations should the usual delivery routes use?" },
        { fr: "Quel gain annuel selon trois scénarios de prix et de kilométrage ?", en: "What is the annual saving under three price and mileage scenarios?" }
      ],
      data: {
        name: "data.gouv.fr · Prix des carburants en France, flux quotidien",
        url: "https://www.data.gouv.fr/datasets/prix-des-carburants-en-france-flux-quotidien-1",
        meta: { fr: "Mis à jour chaque jour · Licence Ouverte", en: "Updated daily · Etalab Open Licence" }
      },
      steps: [
        { fr: "Power Query : import du fichier quotidien, dépivotage des carburants, filtre sur le gazole et un département (Loire, 42).", en: "Power Query: import the daily file, unpivot fuel types, filter on diesel and one département (Loire, 42)." },
        { fr: "Historique de plusieurs semaines en ajoutant chaque fichier quotidien à une table.", en: "Several weeks of history by appending each daily file to a table." },
        { fr: "RECHERCHEX et LET pour rapprocher stations et tournées, calcul du coût aux 100 km.", en: "XLOOKUP and LET to match stations to routes, cost per 100 km." },
        { fr: "Gestionnaire de scénarios et table de données pour la sensibilité prix × kilométrage.", en: "Scenario Manager and data table for price × mileage sensitivity." },
        { fr: "Tableau de bord avec segments et une recommandation chiffrée.", en: "Dashboard with slicers and a costed recommendation." }
      ],
      kpis: [
        { fr: "Écart médian entre stations (€/L)", en: "Median gap between stations (€/L)" },
        { fr: "Coût carburant aux 100 km", en: "Fuel cost per 100 km" },
        { fr: "Économie annuelle par scénario", en: "Annual saving per scenario" }
      ],
      deliverables: [
        { fr: "Modèle Excel paramétrable (hypothèses dans un onglet dédié)", en: "Parameterised Excel model (assumptions on their own sheet)" },
        { fr: "Tableau de bord et recommandation au dirigeant", en: "Dashboard and recommendation for the owner" }
      ],
      skills: ["Power Query", "RECHERCHEX / LET", "Gestionnaire de scénarios", "Table de données", "Graphiques"],
      limits: {
        fr: "Les prix sont déclarés par les stations. La flotte, les tournées et le kilométrage sont des hypothèses.",
        en: "Prices are reported by the stations. Fleet, routes and mileage are assumptions."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "accidents", tools: ["sql"], viz: "heat", done: false,
      sector: { fr: "Sécurité routière", en: "Road safety" },
      title: { fr: "Accidents de la route : quels facteurs aggravent la gravité ?", en: "Road accidents: which factors make them more severe?" },
      hook: {
        fr: "Relier les quatre tables officielles (accidents, lieux, véhicules, usagers) pour comprendre ce qui transforme un accident en accident grave.",
        en: "Joining the four official tables (accidents, locations, vehicles, people) to understand what turns an accident into a serious one."
      },
      context: {
        fr: "L'Observatoire national interministériel de la sécurité routière publie chaque année la base des accidents corporels. Une préfecture ou une collectivité doit décider où concentrer contrôles et aménagements. La donnée est riche mais éclatée en quatre fichiers, avec des codes « non renseigné » partout : c'est un vrai travail SQL.",
        en: "France's road safety observatory publishes the national injury accident database every year. A prefecture or local authority has to decide where to focus enforcement and road works. The data is rich but split across four files, with 'not recorded' codes everywhere: real SQL work."
      },
      questions: [
        { fr: "Comment la gravité varie-t-elle selon la luminosité, la météo, le type de route et l'heure ?", en: "How does severity vary with lighting, weather, road type and time of day?" },
        { fr: "Quels départements ont la plus forte part d'accidents graves, et comment évolue-t-elle ?", en: "Which départements have the highest share of serious accidents, and how is it changing?" },
        { fr: "Quels usagers (âge, catégorie de véhicule) sont les plus exposés ?", en: "Which road users (age, vehicle category) are most exposed?" }
      ],
      data: {
        name: "data.gouv.fr · Bases annuelles des accidents corporels (BAAC), 2005–2025",
        url: "https://www.data.gouv.fr/datasets/bases-de-donnees-annuelles-des-accidents-corporels-de-la-circulation-routiere-annees-de-2005-a-2025",
        meta: { fr: "4 fichiers par an · Licence Ouverte", en: "4 files per year · Etalab Open Licence" }
      },
      steps: [
        { fr: "Modèle relationnel dans PostgreSQL : quatre tables reliées par l'identifiant d'accident, contraintes et clés.", en: "Relational model in PostgreSQL: four tables linked by accident id, with keys and constraints." },
        { fr: "Contrôles qualité en SQL : doublons, codes « non renseigné », valeurs hors nomenclature.", en: "Quality checks in SQL: duplicates, 'not recorded' codes, values outside the code lists." },
        { fr: "CTE pour remonter la gravité maximale au niveau de l'accident.", en: "CTEs to roll up the most severe outcome to accident level." },
        { fr: "Fonctions de fenêtre : classement des départements (RANK) et évolution annuelle (LAG).", en: "Window functions: ranking départements (RANK) and year-on-year change (LAG)." },
        { fr: "Vues SQL documentées, réutilisables pour un tableau de bord.", en: "Documented SQL views, ready to feed a dashboard." }
      ],
      kpis: [
        { fr: "Part d'accidents avec tué ou blessé hospitalisé", en: "Share of accidents with a death or hospitalised injury" },
        { fr: "Taux de gravité par condition", en: "Severity rate by condition" },
        { fr: "Évolution annuelle par département", en: "Year-on-year change by département" }
      ],
      deliverables: [
        { fr: "Dépôt GitHub : schéma, scripts SQL commentés, vues", en: "GitHub repo: schema, commented SQL scripts, views" },
        { fr: "README avec les résultats et les requêtes clés", en: "README with findings and key queries" }
      ],
      skills: ["PostgreSQL", "JOIN multi-tables", "CTE", "RANK / LAG", "Contrôle qualité"],
      limits: {
        fr: "Ce sont des corrélations, pas des causes. Les nomenclatures évoluent selon les années : les comparaisons longues demandent de la prudence.",
        en: "These are correlations, not causes. Code lists change over the years, so long comparisons need care."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "dvf", tools: ["sql"], viz: "scatter", done: false,
      sector: { fr: "Immobilier", en: "Real estate" },
      title: { fr: "Marché immobilier : des prix au m² fiables sur des millions de ventes", en: "Property market: reliable prices per m² across millions of sales" },
      hook: {
        fr: "Calculer des prix médians justes en SQL, en déjouant le piège des données DVF où une vente occupe plusieurs lignes.",
        en: "Computing correct median prices in SQL while avoiding the DVF trap where one sale spans several rows."
      },
      context: {
        fr: "Les « Demandes de valeurs foncières » recensent toutes les ventes immobilières en France. Une agence ou une banque veut comparer les prix entre communes. Le piège : une même vente (un appartement et sa cave, par exemple) apparaît sur plusieurs lignes avec le prix total répété. Sans dédoublonnage, tous les prix sont faux.",
        en: "France's DVF data records every property sale. An agency or a bank wants to compare prices between towns. The trap: one sale (a flat and its cellar, for example) appears on several rows with the full price repeated. Without deduplication, every price is wrong."
      },
      questions: [
        { fr: "Quel est le prix médian au m² par commune et par type de bien ?", en: "What is the median price per m² by town and property type?" },
        { fr: "Comment le volume de ventes a-t-il évolué depuis 2021 ?", en: "How has sales volume changed since 2021?" },
        { fr: "Quelles communes de la Loire et du Rhône s'écartent le plus de la tendance ?", en: "Which towns in the Loire and Rhône départements deviate most from the trend?" }
      ],
      data: {
        name: "data.gouv.fr · DVF géolocalisées (DGFiP, Etalab)",
        url: "https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres-geolocalisees",
        meta: { fr: "Un CSV par département et par année · plusieurs millions de lignes", en: "One CSV per département and year · millions of rows" }
      },
      steps: [
        { fr: "Chargement en masse avec COPY dans PostgreSQL.", en: "Bulk load with COPY into PostgreSQL." },
        { fr: "Dédoublonnage par identifiant de mutation et filtres métier : ventes simples d'un seul logement.", en: "Deduplication by sale id and business filters: simple sales of a single dwelling." },
        { fr: "Médianes avec PERCENTILE_CONT et exclusion des valeurs aberrantes selon une règle documentée.", en: "Medians with PERCENTILE_CONT and outlier removal with a documented rule." },
        { fr: "Index et EXPLAIN ANALYZE pour passer d'une requête lente à une requête rapide.", en: "Indexes and EXPLAIN ANALYZE to turn a slow query into a fast one." },
        { fr: "Vues matérialisées par commune et par année.", en: "Materialised views by town and year." }
      ],
      kpis: [
        { fr: "Prix médian au m²", en: "Median price per m²" },
        { fr: "Nombre de ventes", en: "Number of sales" },
        { fr: "Évolution annuelle", en: "Year-on-year change" },
        { fr: "Temps d'exécution avant et après index", en: "Query time before and after indexing" }
      ],
      deliverables: [
        { fr: "Scripts SQL commentés et plan d'exécution comparé", en: "Commented SQL scripts and compared query plans" },
        { fr: "Tableau des prix par commune", en: "Price table by town" }
      ],
      skills: ["PostgreSQL", "COPY", "PERCENTILE_CONT", "Index / EXPLAIN", "Vues matérialisées"],
      limits: {
        fr: "Alsace-Moselle et Mayotte ne sont pas couverts. Les données ne disent rien de l'état du bien.",
        en: "Alsace-Moselle and Mayotte are not covered. The data says nothing about a property's condition."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "air", tools: ["python"], viz: "wave", done: false,
      sector: { fr: "IoT et environnement", en: "IoT and environment" },
      title: { fr: "Capteurs citoyens de qualité de l'air à Saint-Étienne : peut-on s'y fier ?", en: "Citizen air-quality sensors in Saint-Étienne: can we trust them?" },
      hook: {
        fr: "Nettoyer les séries temporelles de capteurs PM2.5 bon marché et les confronter à une station officielle. C'est le cœur de mon master : des données de systèmes cyber-physiques.",
        en: "Cleaning time series from low-cost PM2.5 sensors and comparing them with an official station. This is the core of my master's: data from cyber-physical systems."
      },
      context: {
        fr: "Le réseau Sensor.Community rassemble des capteurs installés par des habitants. La donnée est abondante mais bruitée : coupures, dérive, sensibilité à l'humidité. Une collectivité qui voudrait s'en servir pour informer le public doit d'abord savoir quelle part est exploitable.",
        en: "The Sensor.Community network gathers sensors installed by residents. The data is plentiful but noisy: outages, drift, sensitivity to humidity. A local authority that wants to use it to inform the public first needs to know how much of it is usable."
      },
      questions: [
        { fr: "Quelle part des mesures reste exploitable après nettoyage ?", en: "What share of the readings is still usable after cleaning?" },
        { fr: "L'humidité biaise-t-elle les mesures, et peut-on corriger ce biais ?", en: "Does humidity bias the readings, and can the bias be corrected?" },
        { fr: "Les capteurs suivent-ils les tendances de la station de référence ?", en: "Do the sensors follow the reference station's trends?" }
      ],
      data: {
        name: "Sensor.Community (archive) et station de référence Atmo Auvergne-Rhône-Alpes",
        url: "https://archive.sensor.community/",
        meta: { fr: "Un CSV par capteur et par jour", en: "One CSV per sensor per day" }
      },
      steps: [
        { fr: "Collecte automatisée des fichiers journaliers avec requests.", en: "Automated download of the daily files with requests." },
        { fr: "pandas : index temporel, rééchantillonnage horaire, mesure du taux de complétude.", en: "pandas: time index, hourly resampling, completeness rate." },
        { fr: "Détection d'anomalies : bornes physiques et écart à une médiane glissante.", en: "Anomaly detection: physical bounds and deviation from a rolling median." },
        { fr: "Analyse de l'effet de l'humidité et correction simple.", en: "Analysis of the humidity effect and a simple correction." },
        { fr: "Comparaison avec la station officielle : corrélation, écarts, graphiques.", en: "Comparison with the official station: correlation, gaps, charts." }
      ],
      kpis: [
        { fr: "Taux de complétude des données", en: "Data completeness rate" },
        { fr: "Corrélation horaire avec la référence", en: "Hourly correlation with the reference" },
        { fr: "Jours au-dessus du seuil OMS (15 µg/m³ en moyenne journalière)", en: "Days above the WHO guideline (15 µg/m³ daily mean)" }
      ],
      deliverables: [
        { fr: "Notebook Jupyter reproductible", en: "Reproducible Jupyter notebook" },
        { fr: "Fonctions de nettoyage réutilisables", en: "Reusable cleaning functions" }
      ],
      skills: ["pandas", "Séries temporelles", "requests", "matplotlib", "Qualité de mesure"],
      limits: {
        fr: "Capteurs non certifiés, installés chez des particuliers. La comparaison dépend de la distance à la station de référence.",
        en: "Uncertified sensors installed at people's homes. The comparison depends on distance from the reference station."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "maintenance", tools: ["python"], viz: "funnel", done: false,
      sector: { fr: "Industrie 4.0", en: "Industry 4.0" },
      title: { fr: "Maintenance prédictive : quelles conditions précèdent une panne ?", en: "Predictive maintenance: which conditions come before a failure?" },
      hook: {
        fr: "Analyser 10 000 cycles machine pour repérer les conditions de fonctionnement associées aux pannes, et proposer un seuil d'alerte.",
        en: "Analysing 10,000 machine cycles to find the operating conditions linked to failures, and proposing an alert threshold."
      },
      context: {
        fr: "Une panne non prévue arrête une ligne de production. Les capteurs mesurent déjà température, vitesse, couple et usure de l'outil. Un responsable maintenance veut savoir quelles combinaisons annoncent une panne. Le jeu AI4I 2020 est un jeu synthétique de référence qui reproduit ce type de données industrielles.",
        en: "An unplanned failure stops a production line. Sensors already record temperature, speed, torque and tool wear. A maintenance manager wants to know which combinations signal a failure. AI4I 2020 is a reference synthetic dataset that mirrors this kind of industrial data."
      },
      questions: [
        { fr: "Quelles variables distinguent les cycles en panne des cycles normaux ?", en: "Which variables separate failing cycles from normal ones?" },
        { fr: "Quels types de panne dominent, et dans quelles conditions ?", en: "Which failure types dominate, and under what conditions?" },
        { fr: "Un modèle simple et interprétable peut-il alerter à temps ? Avec quel coût de fausses alertes ?", en: "Can a simple, interpretable model raise the alert in time? At what cost in false alarms?" }
      ],
      data: {
        name: "UCI Machine Learning Repository · AI4I 2020 Predictive Maintenance",
        url: "https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset",
        meta: { fr: "10 000 lignes · données synthétiques · CC BY 4.0", en: "10,000 rows · synthetic data · CC BY 4.0" }
      },
      steps: [
        { fr: "Analyse exploratoire avec pandas et seaborn : distributions, taux de panne par tranche.", en: "Exploratory analysis with pandas and seaborn: distributions, failure rate by band." },
        { fr: "Variables métier : puissance (couple × vitesse), écart de température.", en: "Domain features: power (torque × speed), temperature difference." },
        { fr: "Régression logistique (scikit-learn) avec coefficients interprétés, classes déséquilibrées gérées.", en: "Logistic regression (scikit-learn) with interpreted coefficients and class imbalance handled." },
        { fr: "Matrice de confusion, rappel et précision.", en: "Confusion matrix, recall and precision." },
        { fr: "Choix du seuil d'alerte selon le coût d'une panne et celui d'une fausse alerte.", en: "Alert threshold chosen from the cost of a failure versus a false alarm." }
      ],
      kpis: [
        { fr: "Taux de panne par condition", en: "Failure rate by condition" },
        { fr: "Rappel et précision du modèle", en: "Model recall and precision" },
        { fr: "Coût évité selon le seuil (hypothèse)", en: "Cost avoided by threshold (assumption)" }
      ],
      deliverables: [
        { fr: "Notebook commenté et graphique de seuil", en: "Commented notebook and threshold chart" },
        { fr: "Fiche d'une page pour un responsable maintenance", en: "One-page brief for a maintenance manager" }
      ],
      skills: ["pandas", "seaborn", "scikit-learn", "Statistiques", "Coût / bénéfice"],
      limits: {
        fr: "Données synthétiques et classes très déséquilibrées (environ 3 % de pannes) : la démarche compte plus que les chiffres.",
        en: "Synthetic data with heavily imbalanced classes (about 3% failures): the method matters more than the numbers."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "eco2mix", tools: ["powerbi"], viz: "heat", done: false,
      sector: { fr: "Énergie", en: "Energy" },
      title: { fr: "Mix électrique français : quand le réseau est-il le plus carboné ?", en: "France's power mix: when is the grid most carbon-intensive?" },
      hook: {
        fr: "Un tableau de bord Power BI sur plus de dix ans de données du réseau électrique (RTE), de l'heure de pointe à la saison.",
        en: "A Power BI dashboard on more than ten years of grid data from RTE, from peak hour to season."
      },
      context: {
        fr: "RTE publie la consommation, la production par filière et l'intensité carbone du réseau français. Un énergéticien, un industriel électro-intensif ou une collectivité veut savoir quand consommer pour réduire son empreinte. C'est aussi un cas typique de séries temporelles issues d'un système cyber-physique : le réseau électrique.",
        en: "RTE publishes consumption, production by source and the carbon intensity of the French grid. An energy supplier, an energy-intensive manufacturer or a local authority wants to know when to consume to cut emissions. It is also a classic case of time series from a cyber-physical system: the power grid."
      },
      questions: [
        { fr: "À quelles heures et quelles saisons l'intensité carbone (g CO₂/kWh) est-elle la plus forte ?", en: "At what hours and seasons is carbon intensity (g CO₂/kWh) highest?" },
        { fr: "Quelle est la part du nucléaire, des renouvelables et du gaz selon la période ?", en: "What share do nuclear, renewables and gas take, by period?" },
        { fr: "Comment la production solaire et éolienne a-t-elle évolué ?", en: "How have solar and wind output changed?" }
      ],
      data: {
        name: "ODRE / RTE · Données éCO2mix nationales consolidées et définitives",
        url: "https://odre.opendatasoft.com/explore/dataset/eco2mix-national-cons-def/",
        meta: { fr: "≈ 514 000 relevés depuis 2012 · Licence Ouverte", en: "≈ 514,000 readings since 2012 · Etalab Open Licence" }
      },
      steps: [
        { fr: "Power Query : import, typage, colonnes de filières, gestion des pas de temps manquants.", en: "Power Query: import, typing, source columns, handling missing time steps." },
        { fr: "Modèle en étoile avec une table de dates et une table d'heures.", en: "Star schema with a date table and a time-of-day table." },
        { fr: "Mesures DAX : CALCULATE, intelligence temporelle (SAMEPERIODLASTYEAR), moyennes pondérées.", en: "DAX measures: CALCULATE, time intelligence (SAMEPERIODLASTYEAR), weighted averages." },
        { fr: "Carte de chaleur heure × mois, info-bulles et signets.", en: "Hour × month heatmap, tooltips and bookmarks." },
        { fr: "Page de synthèse avec trois messages clés.", en: "Summary page with three key messages." }
      ],
      kpis: [
        { fr: "Intensité carbone moyenne (g CO₂/kWh)", en: "Average carbon intensity (g CO₂/kWh)" },
        { fr: "Consommation et pointe", en: "Consumption and peak" },
        { fr: "Part des renouvelables", en: "Renewables share" },
        { fr: "Solde des échanges", en: "Net cross-border exchange" }
      ],
      deliverables: [
        { fr: "Rapport Power BI de 3 pages (.pbix)", en: "3-page Power BI report (.pbix)" },
        { fr: "Vidéo de démonstration de 2 minutes", en: "2-minute walkthrough video" }
      ],
      skills: ["Power Query", "Modèle en étoile", "DAX", "Intelligence temporelle", "Carte de chaleur"],
      limits: {
        fr: "L'intensité carbone est une estimation de RTE. La donnée est nationale : pas de détail régional dans ce jeu.",
        en: "Carbon intensity is an RTE estimate. The data is national: no regional detail in this dataset."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "retail", tools: ["powerbi"], viz: "cohort", done: false,
      sector: { fr: "Commerce en ligne", en: "Online retail" },
      title: { fr: "Segmentation clients RFM : qui fidéliser, qui réactiver ?", en: "RFM customer segmentation: who to retain, who to win back?" },
      hook: {
        fr: "Transformer un million de lignes de ventes en segments clients que l'équipe marketing peut utiliser dès lundi.",
        en: "Turning a million sales rows into customer segments the marketing team can use on Monday."
      },
      context: {
        fr: "Un e-commerçant envoie la même campagne à tous ses clients. Ses meilleurs clients et ceux qui s'éloignent reçoivent le même message. Une segmentation RFM (récence, fréquence, montant) indique où concentrer le budget, et une analyse de cohortes montre si la fidélisation progresse.",
        en: "An online retailer sends the same campaign to every customer. Its best customers and those drifting away get the same message. RFM segmentation (recency, frequency, monetary value) shows where to put the budget, and cohort analysis shows whether retention is improving."
      },
      questions: [
        { fr: "Quels segments existent (fidèles, à risque, perdus) et quel est leur poids dans le chiffre d'affaires ?", en: "Which segments exist (loyal, at risk, lost) and what share of revenue does each bring?" },
        { fr: "Comment la rétention évolue-t-elle selon le mois du premier achat ?", en: "How does retention change by month of first purchase?" },
        { fr: "Quels produits les meilleurs clients achètent-ils ?", en: "Which products do the best customers buy?" }
      ],
      data: {
        name: "UCI Machine Learning Repository · Online Retail II",
        url: "https://archive.ics.uci.edu/dataset/502/online+retail+ii",
        meta: { fr: "1 067 371 lignes, 2009–2011 · CC BY 4.0", en: "1,067,371 rows, 2009–2011 · CC BY 4.0" }
      },
      steps: [
        { fr: "Power Query : retours et annulations, clients non identifiés, prix nuls.", en: "Power Query: returns and cancellations, unidentified customers, zero prices." },
        { fr: "Mesures DAX de récence, fréquence et montant, puis scores en quintiles.", en: "DAX measures for recency, frequency and monetary value, then quintile scores." },
        { fr: "Matrice de cohortes de rétention mensuelle.", en: "Monthly retention cohort matrix." },
        { fr: "Pages avec extraction (drill-through) du segment vers le client.", en: "Pages with drill-through from segment to customer." },
        { fr: "Une action marketing proposée par segment.", en: "One proposed marketing action per segment." }
      ],
      kpis: [
        { fr: "Chiffre d'affaires et panier moyen", en: "Revenue and average order value" },
        { fr: "Taux de réachat", en: "Repeat purchase rate" },
        { fr: "Rétention à 3 mois par cohorte", en: "3-month retention by cohort" },
        { fr: "Part du CA par segment", en: "Revenue share by segment" }
      ],
      deliverables: [
        { fr: "Rapport Power BI (.pbix) et captures commentées", en: "Power BI report (.pbix) and annotated screenshots" },
        { fr: "Plan d'action marketing d'une page", en: "One-page marketing action plan" }
      ],
      skills: ["Power Query", "DAX", "RFM", "Cohortes", "Drill-through"],
      limits: {
        fr: "Détaillant britannique en ligne dont une partie des clients sont des grossistes : les segments reflètent ce mélange.",
        en: "A UK online retailer whose customers include wholesalers: the segments reflect that mix."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "velib", tools: ["python", "sql", "powerbi"], viz: "map", done: false,
      sector: { fr: "Mobilité urbaine", en: "Urban mobility" },
      title: { fr: "Vélib' en temps réel : où et quand les stations se vident-elles ?", en: "Vélib' in real time: where and when do stations run empty?" },
      hook: {
        fr: "Mon propre flux de données : l'état des 1 500 stations collecté toutes les 10 minutes en Python, stocké en SQL, piloté dans Power BI.",
        en: "My own data feed: the status of 1,500 stations collected every 10 minutes in Python, stored in SQL and monitored in Power BI."
      },
      context: {
        fr: "Une station vide à 8 h, c'est un usager qui prend sa voiture. L'opérateur rééquilibre les stations par camion et doit savoir où intervenir en priorité. L'API ouverte ne donne que l'état instantané : l'historique n'existe que si on le construit. Le projet relie collecte, stockage et restitution, comme un capteur IoT branché à un tableau de bord.",
        en: "An empty station at 8 am is a rider who takes the car instead. The operator rebalances stations by van and needs to know where to act first. The open API only gives the current state: history exists only if you build it. The project links collection, storage and reporting, like an IoT sensor wired to a dashboard."
      },
      questions: [
        { fr: "Quelles stations sont vides ou pleines aux heures de pointe ?", en: "Which stations are empty or full at peak hours?" },
        { fr: "Combien de temps une station reste-t-elle indisponible ?", en: "How long does a station stay unavailable?" },
        { fr: "Où concentrer le rééquilibrage pour toucher le plus d'usagers ?", en: "Where should rebalancing focus to help the most riders?" }
      ],
      data: {
        name: "data.gouv.fr · Vélib' : vélos et bornes, disponibilité en temps réel (GBFS)",
        url: "https://www.data.gouv.fr/datasets/velib-velos-et-bornes-disponibilite-temps-reel",
        meta: { fr: "≈ 1 500 stations · collecte maison toutes les 10 min", en: "≈ 1,500 stations · self-built collection every 10 min" }
      },
      steps: [
        { fr: "Script Python planifié (cron, ou AWS Lambda / Azure Functions) qui interroge l'API et horodate chaque relevé.", en: "Scheduled Python script (cron, or AWS Lambda / Azure Functions) that calls the API and timestamps each reading." },
        { fr: "Stockage dans PostgreSQL : table de stations et table d'historique indexée.", en: "Storage in PostgreSQL: a stations table and an indexed history table." },
        { fr: "SQL « gaps and islands » avec fonctions de fenêtre pour mesurer la durée des épisodes de station vide.", en: "'Gaps and islands' SQL with window functions to measure how long stations stay empty." },
        { fr: "Power BI : carte, carte de chaleur heure × jour, top des stations critiques, actualisation planifiée.", en: "Power BI: map, hour × day heatmap, top critical stations, scheduled refresh." },
        { fr: "Recommandation : liste de stations à rééquilibrer par créneau.", en: "Recommendation: stations to rebalance, by time slot." }
      ],
      kpis: [
        { fr: "Part du temps où la station est vide ou pleine", en: "Share of time a station is empty or full" },
        { fr: "Épisodes de plus de 30 minutes", en: "Episodes longer than 30 minutes" },
        { fr: "Stations critiques par créneau", en: "Critical stations by time slot" }
      ],
      deliverables: [
        { fr: "Dépôt GitHub : collecteur Python, schéma et requêtes SQL", en: "GitHub repo: Python collector, SQL schema and queries" },
        { fr: "Rapport Power BI actualisé automatiquement", en: "Automatically refreshed Power BI report" }
      ],
      skills: ["Python", "API REST", "PostgreSQL", "Fonctions de fenêtre", "Power BI", "Cloud (planification)"],
      limits: {
        fr: "Quelques semaines de collecte : la saisonnalité n'est que partiellement visible. Les vélos en panne peuvent fausser le décompte.",
        en: "A few weeks of collection: seasonality is only partly visible. Broken bikes can skew the counts."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    },

    {
      id: "olist", tools: ["python", "sql", "powerbi", "excel"], viz: "flow", done: false,
      sector: { fr: "E-commerce et cloud", en: "E-commerce and cloud" },
      title: { fr: "E-commerce : les retards de livraison coûtent-ils des clients ?", en: "E-commerce: do late deliveries cost customers?" },
      hook: {
        fr: "Une chaîne complète dans le cloud : données brutes, entrepôt SQL, tableau de bord Power BI et export Excel pour l'équipe logistique.",
        en: "A complete cloud pipeline: raw data, SQL warehouse, Power BI dashboard and an Excel export for the logistics team."
      },
      context: {
        fr: "Une place de marché en ligne voit ses notes clients baisser. La direction soupçonne la livraison, la logistique accuse les vendeurs. Pour trancher, il faut relier commandes, livraisons, vendeurs et avis : neuf tables. C'est aussi l'occasion de mettre en pratique mes certifications Azure et AWS sur un cas d'analyse réel.",
        en: "An online marketplace is seeing its customer ratings fall. Management suspects delivery, logistics blames the sellers. Settling it means joining orders, deliveries, sellers and reviews: nine tables. It is also a chance to put my Azure and AWS certifications to work on a real analytics case."
      },
      questions: [
        { fr: "Les commandes livrées en retard reçoivent-elles de moins bonnes notes, et de combien ?", en: "Do late orders get worse ratings, and by how much?" },
        { fr: "Quels vendeurs et quelles régions concentrent les retards ?", en: "Which sellers and regions account for the delays?" },
        { fr: "Un client livré en retard rachète-t-il moins ?", en: "Does a customer whose order arrived late buy again less often?" }
      ],
      data: {
        name: "Kaggle · Brazilian E-Commerce Public Dataset by Olist",
        url: "https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce",
        meta: { fr: "≈ 100 000 commandes, 2016–2018, 9 tables · CC BY-NC-SA 4.0", en: "≈ 100,000 orders, 2016–2018, 9 tables · CC BY-NC-SA 4.0" }
      },
      steps: [
        { fr: "Python : contrôles qualité (dates incohérentes, doublons) puis chargement vers Azure SQL Database via Blob Storage.", en: "Python: quality checks (inconsistent dates, duplicates), then load into Azure SQL Database via Blob Storage." },
        { fr: "SQL : modèle en étoile, avec une table de faits au niveau ligne de commande. Les paiements sont joints à part pour éviter de dupliquer le chiffre d'affaires.", en: "SQL: star schema with an order-line fact table. Payments are joined separately so revenue isn't duplicated." },
        { fr: "Power BI : pages Direction, Logistique et Clients, mesures DAX, connexion à la base cloud.", en: "Power BI: Management, Logistics and Customers pages, DAX measures, connected to the cloud database." },
        { fr: "Excel : liste mensuelle des vendeurs en retard, actualisée par Power Query, pour l'équipe opérationnelle.", en: "Excel: monthly list of late sellers, refreshed through Power Query, for the operations team." },
        { fr: "Note de recommandations à la direction.", en: "Recommendations memo for management." }
      ],
      kpis: [
        { fr: "Taux de livraison en retard", en: "Late delivery rate" },
        { fr: "Note moyenne : en retard ou à l'heure", en: "Average rating: late vs on time" },
        { fr: "Délai moyen de livraison", en: "Average delivery time" },
        { fr: "Taux de réachat", en: "Repeat purchase rate" }
      ],
      deliverables: [
        { fr: "Architecture documentée (schéma et choix techniques)", en: "Documented architecture (diagram and technical choices)" },
        { fr: "Rapport Power BI, fichier Excel opérationnel, note de recommandations", en: "Power BI report, operational Excel file, recommendations memo" }
      ],
      skills: ["Python", "Azure SQL", "Modèle en étoile", "Power BI / DAX", "Excel Power Query", "Cloud"],
      limits: {
        fr: "Place de marché brésilienne, données 2016–2018. Pour un client français, la démarche est transposable telle quelle.",
        en: "A Brazilian marketplace, 2016–2018 data. For a French company, the method carries over as is."
      },
      results: [], recommendation: null,
      links: { repo: "", report: "", dashboard: "" }
    }
  ],

  skills: [
    { tool: "biz", name: { fr: "Analyse métier", en: "Business analysis" }, items: { fr: ["Traduire une question métier en indicateurs (KPI)", "Segmentation clients (RFM, cohortes)", "Analyse coût / bénéfice et scénarios", "Recommandation chiffrée pour les décideurs", "Documenter les limites d'une analyse"], en: ["Turning a business question into KPIs", "Customer segmentation (RFM, cohorts)", "Cost / benefit and scenario analysis", "Quantified recommendations for decision-makers", "Documenting an analysis's limits"] }, proof: ["retail", "olist", "carburant", "maintenance", "tgv"] },
    { tool: "powerbi", name: "Power BI", items: { fr: ["Power Query", "Modèle en étoile", "DAX (CALCULATE, intelligence temporelle)", "Drill-through, info-bulles, signets", "Publication et actualisation"], en: ["Power Query", "Star schema", "DAX (CALCULATE, time intelligence)", "Drill-through, tooltips, bookmarks", "Publishing and refresh"] }, proof: ["eco2mix", "retail", "velib", "olist"] },
    { tool: "sql", name: "SQL (PostgreSQL)", items: { fr: ["Jointures multi-tables", "CTE", "Fonctions de fenêtre", "Percentiles et agrégations", "Index et EXPLAIN", "Vues"], en: ["Multi-table joins", "CTEs", "Window functions", "Percentiles and aggregations", "Indexes and EXPLAIN", "Views"] }, proof: ["accidents", "dvf", "velib", "olist"] },
    { tool: "python", name: "Python", items: { fr: ["pandas, NumPy", "matplotlib, seaborn", "scikit-learn (bases)", "API et requests", "Jupyter"], en: ["pandas, NumPy", "matplotlib, seaborn", "scikit-learn (basics)", "APIs and requests", "Jupyter"] }, proof: ["air", "maintenance", "velib", "olist"] },
    { tool: "excel", name: "Excel", items: { fr: ["Power Query", "Tableaux croisés dynamiques", "RECHERCHEX, LET, SOMMEPROD", "Scénarios et tables de données", "Tableaux de bord"], en: ["Power Query", "PivotTables", "XLOOKUP, LET, SUMPRODUCT", "Scenarios and data tables", "Dashboards"] }, proof: ["tgv", "carburant", "olist"] },
    { tool: "cloud", name: { fr: "Cloud et données techniques", en: "Cloud and technical data" }, items: { fr: ["Azure : SQL Database, Blob Storage, Functions", "AWS : S3, Lambda, Athena", "Séries temporelles (capteurs, logs, supervision)", "Git et GitHub"], en: ["Azure: SQL Database, Blob Storage, Functions", "AWS: S3, Lambda, Athena", "Time series (sensors, logs, monitoring)", "Git and GitHub"] }, proof: ["velib", "olist", "eco2mix", "air"] }
  ],

  method: [
    { t: { fr: "Comprendre la question", en: "Understand the question" }, d: { fr: "Qui décide, quoi, et avec quel indicateur ? Je reformule la demande en une question mesurable avant d'ouvrir les données.", en: "Who decides what, and with which metric? I restate the request as a measurable question before opening the data." }, out: { fr: "Une question et un KPI définis", en: "A defined question and KPI" } },
    { t: { fr: "Explorer et nettoyer", en: "Explore and clean" }, d: { fr: "Complétude, doublons, valeurs aberrantes, unités. Chaque choix de nettoyage est noté pour être relu.", en: "Completeness, duplicates, outliers, units. Every cleaning choice is written down so it can be reviewed." }, out: { fr: "Un jeu de données fiable et documenté", en: "A reliable, documented dataset" } },
    { t: { fr: "Analyser", en: "Analyse" }, d: { fr: "Comparer, segmenter, tester. Je sépare ce que les données montrent de ce qu'elles suggèrent.", en: "Compare, segment, test. I keep what the data shows apart from what it only suggests." }, out: { fr: "Des résultats vérifiés", en: "Checked findings" } },
    { t: { fr: "Visualiser", en: "Visualise" }, d: { fr: "Le bon graphique pour le message, un tableau de bord qui répond à la question en moins d'une minute.", en: "The right chart for the message, a dashboard that answers the question in under a minute." }, out: { fr: "Un tableau de bord lisible", en: "A readable dashboard" } },
    { t: { fr: "Recommander", en: "Recommend" }, d: { fr: "Une décision proposée, son impact estimé et ses limites. Le chiffre clé d'abord, le détail ensuite.", en: "A proposed decision, its estimated impact and its limits. The key number first, the detail after." }, out: { fr: "Une note d'une page", en: "A one-page note" } }
  ],

  checks: [
    { fr: "Le total retombe-t-il sur la source après chaque jointure ?", en: "Does the total still match the source after every join?" },
    { fr: "Les moyennes sont-elles pondérées quand elles doivent l'être ?", en: "Are averages weighted when they should be?" },
    { fr: "Les valeurs manquantes sont-elles comptées, et pas ignorées ?", en: "Are missing values counted rather than ignored?" },
    { fr: "Le résultat survit-il si je retire les valeurs extrêmes ?", en: "Does the finding hold when I remove the extremes?" },
    { fr: "Les données personnelles sont-elles traitées dans le respect du RGPD ?", en: "Is personal data handled in line with the GDPR?" }
  ]
};
