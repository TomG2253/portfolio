import type { CompetenceUnit, ChoralItem, TechDomain } from '../types/portfolio';

export const FORMATION_STACK: TechDomain[] = [
  {
    category: 'Langages & Développement applicatif',
    items: [
      { name: 'Java', iconSlug: 'openjdk' },
      { name: 'C', iconSlug: 'c' },
      { name: 'Python', iconSlug: 'python' },
      { name: 'TypeScript', iconSlug: 'typescript' },
      { name: 'JavaScript', iconSlug: 'javascript' },
      { name: 'PHP', iconSlug: 'php' },
      { name: 'Android / iOS', iconSlug: 'android' },
    ],
  },
  {
    category: 'Développement Web',
    items: [
      { name: 'HTML / CSS', iconSlug: 'html5' },
      { name: 'React', iconSlug: 'react' },
      { name: 'Node.js / Express', iconSlug: 'nodedotjs' },
      { name: 'Symfony', iconSlug: 'symfony' },
      { name: 'Bootstrap', iconSlug: 'bootstrap' },
      { name: 'API REST' },
    ],
  },
  {
    category: 'Test, Qualité & CI/CD (IUT Laval)',
    items: [
      { name: 'JUnit / Pytest', iconSlug: 'pytest' },
      { name: 'JMeter', iconSlug: 'apachejmeter' },
      { name: 'Selenium', iconSlug: 'selenium' },
      { name: 'Robot Framework', iconSlug: 'robotframework' },
      { name: 'Jenkins / GitLab CI', iconSlug: 'gitlab' },
      { name: 'ISTQB Foundation' },
    ],
  },
  {
    category: 'Bases de données & Modélisation',
    items: [
      { name: 'PostgreSQL', iconSlug: 'postgresql' },
      { name: 'MySQL', iconSlug: 'mysql' },
      { name: 'MongoDB', iconSlug: 'mongodb' },
      { name: 'PL/SQL' },
      { name: 'MERISE / UML' },
    ],
  },
  {
    category: 'Systèmes, Réseaux & Virtualisation',
    items: [
      { name: 'Linux / Unix', iconSlug: 'linux' },
      { name: 'Docker', iconSlug: 'docker' },
      { name: 'VMware', iconSlug: 'vmware' },
      { name: 'Git', iconSlug: 'git' },
      { name: 'TCP/IP' },
    ],
  },
  {
    category: 'Algorithmique, IA & Réalité Virtuelle',
    items: [
      { name: 'Unreal Engine', iconSlug: 'unrealengine' },
      { name: 'PyTorch / ML', iconSlug: 'pytorch' },
      { name: 'Graphes & Optimisation' },
    ],
  },
];

export const COMPETENCES: CompetenceUnit[] = [
  {
    id: 'C1',
    title: 'C1 — Réaliser un développement d’application',
    levels: [
      {
        year: 1,
        levelTitle: 'Niveau 1 — Développer des applications informatiques simples',
        ues: 'UE 1.1 & UE 2.1 (BUT 1)',
        items: [
          {
            code: 'AC11.01',
            label: 'Implémenter des conceptions simples',
            descriptors: {
              'non-acquis': 'Difficulté à traduire un algorithme ou un schéma simple en code fonctionnel.',
              'en-cours': 'Implémentation fonctionnelle sur des cas guidés mais structure perfectible.',
              acquis: 'Code propre, structuré et fidèle aux conceptions définies.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC11.02',
            label: 'Élaborer des conceptions simples',
            descriptors: {
              'non-acquis': 'Conception absente ou inadaptée avant la phase de codage.',
              'en-cours': 'Découpage en classes ou fonctions réalisé avec accompagnement.',
              acquis: 'Modélisation claire (UML, découpage modulaire) adaptée au besoin.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC11.03',
            label: 'Faire des essais et évaluer leurs résultats en regard des spécifications',
            descriptors: {
              'non-acquis': 'Vérification manuelle superficielle sans jeu d’essais.',
              'en-cours': 'Tests réalisés sur les cas nominaux mais oubli des cas limites.',
              acquis: 'Jeux de tests complets couvrant les cas nominaux et limites.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC11.04',
            label: 'Développer des interfaces utilisateurs',
            descriptors: {
              'non-acquis': 'Interface peu lisible ou non reliée aux traitements.',
              'en-cours': 'Interface fonctionnelle mais ergonomie et hiérarchie visuelle à améliorer.',
              acquis: 'Interface claire, réactive et cohérente avec les attentes utilisateurs.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle: 'Niveau 2 — Partir des exigences et aller jusqu’à une application complète',
        ues: 'UE 3.1 & UE 4.1 (BUT 2)',
        items: [
          {
            code: 'AC21.01',
            label: 'Élaborer et implémenter les spécifications fonctionnelles et non fonctionnelles à partir des exigences',
            descriptors: {
              'non-acquis': 'Spécifications incomplètes ou non respectées lors du développement.',
              'en-cours': 'Traduction des besoins fonctionnels acquise, contraintes techniques partiellement intégrées.',
              acquis: 'Spécifications détaillées et implémentées en conformité avec le cahier des charges.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC21.02',
            label: 'Appliquer des principes d’accessibilité et d’ergonomie',
            descriptors: {
              'non-acquis': 'Navigation complexe et critères d’accessibilité ignorés.',
              'en-cours': 'Bonnes pratiques visuelles appliquées mais contrastes ou navigation clavier incomplets.',
              acquis: 'Parcours utilisateur fluide respectant les normes d’ergonomie et d’accessibilité.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC21.03',
            label: 'Adopter de bonnes pratiques de conception et de programmation',
            descriptors: {
              'non-acquis': 'Code monolithique, dupliqué et difficile à maintenir.',
              'en-cours': 'Application partielle des principes SOLID et patrons de conception.',
              acquis: 'Architecture modulaire, respect des conventions et patrons de conception adaptés.',
            },
            selectedStatus: 'acquis',
            articleId: 'jdr-manager',
          },
          {
            code: 'AC21.04',
            label: 'Vérifier et valider la qualité de l’application par les tests',
            descriptors: {
              'non-acquis': 'Absence de tests automatisés.',
              'en-cours': 'Tests unitaires écrits sur les composants principaux.',
              acquis: 'Couverture de tests unitaires et d’intégration automatisés garantissant la non-régression.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 3,
        levelTitle: 'Niveau 3 — Adapter des applications sur un ensemble de supports',
        ues: 'UE 5.1 & UE 6.1 (BUT 3 — S5 en cours)',
        items: [
          {
            code: 'AC31.01',
            label: 'Choisir et implémenter les architectures adaptées',
            descriptors: {
              'non-acquis': 'Choix d’architecture non justifié au regard des contraintes du projet.',
              'en-cours': 'Mise en œuvre d’architectures distribuées/microservices en cours d’expérimentation au S5.',
              acquis: 'Architecture logicielle argumentée, résiliente et déployée sur plusieurs supports.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC31.02',
            label: 'Faire évoluer une application existante',
            descriptors: {
              'non-acquis': 'Difficulté à reprendre un code existant sans introduire de régressions.',
              'en-cours': 'Refactorisation et ajout de fonctionnalités sur une base existante en cours de validation.',
              acquis: 'Analyse d’impact maîtrisée, refactorisation propre et intégration fluide d’évolutions.',
            },
            selectedStatus: 'en-cours',
            articleId: 'jdr-manager',
          },
          {
            code: 'AC31.03',
            label: 'Intégrer des solutions dans un environnement de production',
            descriptors: {
              'non-acquis': 'Déploiement manuel sans pipeline ni contrôle d’environnement.',
              'en-cours': 'Conteneurisation et pipelines CI/CD mis en place en projet S5, mise en production complète prévue au S6.',
              acquis: 'Chaîne CI/CD automatisée, supervision et déploiement maîtrisé en production.',
            },
            selectedStatus: 'en-cours',
          },
        ],
      },
    ],
  },
  {
    id: 'C2',
    title: 'C2 — Optimiser des applications informatiques',
    levels: [
      {
        year: 1,
        levelTitle: 'Niveau 1 — Appréhender et construire des algorithmes',
        ues: 'UE 1.2 & UE 2.2 (BUT 1)',
        items: [
          {
            code: 'AC12.01',
            label: 'Analyser un problème avec méthode',
            descriptors: {
              'non-acquis': 'Approche intuitive sans découpage ni identification des structures de données.',
              'en-cours': 'Découpage en sous-problèmes correct mais choix de structures parfois sous-optimal.',
              acquis: 'Décomposition rigoureuse et choix pertinent des structures de données.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC12.02',
            label: 'Comparer des algorithmes pour des problèmes classiques',
            descriptors: {
              'non-acquis': 'Méconnaissance des ordres de grandeur de complexité.',
              'en-cours': 'Comparaison empirique réalisée mais justification théorique incomplète.',
              acquis: 'Évaluation précise des complexités temporelles et spatiales (tri, recherche, parcours).',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC12.03',
            label: 'Formaliser et mettre en œuvre des outils mathématiques pour l’informatique',
            descriptors: {
              'non-acquis': 'Difficulté à relier les notions mathématiques (graphes, matrices, logique) au code.',
              'en-cours': 'Application guidée des modèles mathématiques dans un programme.',
              acquis: 'Traduction autonome de modèles mathématiques en algorithmes opérationnels.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle: 'Niveau 2 — Sélectionner les algorithmes adéquats pour répondre à un problème donné',
        ues: 'UE 3.2 & UE 4.2 (BUT 2)',
        items: [
          {
            code: 'AC22.01',
            label: 'Choisir des structures de données complexes adaptées au problème',
            descriptors: {
              'non-acquis': 'Utilisation systématique de structures basiques (tableaux/listes) sans justification.',
              'en-cours': 'Utilisation d’arbres, graphes ou tables de hachage avec aide à la conception.',
              acquis: 'Sélection justifiée de structures avancées optimisant les accès et la mémoire.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC22.02',
            label: 'Utiliser des techniques algorithmiques adaptées pour des problèmes complexes',
            descriptors: {
              'non-acquis': 'Solutions naïves de force brute face à des problèmes combinatoires.',
              'en-cours': 'Mise en œuvre d’heuristiques, parcours de graphes ou IA sur des cas encadrés.',
              acquis: 'Conception d’algorithmes avancés (IA, recherche opérationnelle, optimisation).',
            },
            selectedStatus: 'acquis',
            articleId: 'bot-codenames',
          },
          {
            code: 'AC22.03',
            label: 'Comprendre les enjeux et moyens de sécurisation des données et du code',
            descriptors: {
              'non-acquis': 'Failles courantes (injections, validation des entrées) non prises en compte.',
              'en-cours': 'Contrôles de base appliqués sur les formulaires et requêtes.',
              acquis: 'Prévention systématique des vulnérabilités et protection des traitements sensibles.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 3,
        levelTitle: 'Niveau 3 — Analyser et optimiser des applications',
        ues: 'UE 5.2 & UE 6.2 (BUT 3 — S5 en cours)',
        items: [
          {
            code: 'AC32.01',
            label: 'Anticiper les résultats de diverses métriques (temps d’exécution, occupation mémoire…)',
            descriptors: {
              'non-acquis': 'Absence d’estimation préalable de la montée en charge.',
              'en-cours': 'Tests de charge (JMeter) et mesure de métriques en cours d’apprentissage au S5.',
              acquis: 'Modélisation et anticipation fiable des performances sous contrainte.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC32.02',
            label: 'Profiler, analyser et justifier le comportement d’un code existant',
            descriptors: {
              'non-acquis': 'Optimisation à l’aveugle sans outil de profilage.',
              'en-cours': 'Identification des goulots d’étranglement en cours d’expérimentation sur projets S5.',
              acquis: 'Diagnostic chiffré via profileur et justification des gains obtenus.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC32.03',
            label: 'Choisir et utiliser des bibliothèques et méthodes dédiées au domaine d’application',
            descriptors: {
              'non-acquis': 'Réécriture inutile de composants spécialisés ou choix d’outils inadaptés.',
              'en-cours': 'Prise en main de bibliothèques spécialisées (Machine Learning / Deep Learning) au S5.',
              acquis: 'Intégration maîtrisée et argumentée de frameworks spécialisés selon le domaine.',
            },
            selectedStatus: 'en-cours',
          },
        ],
      },
    ],
  },
  {
    id: 'C3',
    title: 'C3 — Administrer des systèmes informatiques communicants complexes',
    stopsAtYear2: true,
    levels: [
      {
        year: 1,
        levelTitle: 'Niveau 1 — Installer et configurer un poste de travail',
        ues: 'UE 1.3 & UE 2.3 (BUT 1)',
        items: [
          {
            code: 'AC13.01',
            label: 'Identifier les différents composants (matériels et logiciels) d’un système numérique',
            descriptors: {
              'non-acquis': 'Confusion entre les couches matérielles, système d’exploitation et applicatives.',
              'en-cours': 'Identification correcte des composants principaux d’une machine.',
              acquis: 'Compréhension claire de l’architecture matérielle et logicielle d’un système.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC13.02',
            label: 'Utiliser les fonctionnalités de base d’un système multitâches / multiutilisateurs',
            descriptors: {
              'non-acquis': 'Difficulté à naviguer en ligne de commande et à gérer les droits.',
              'en-cours': 'Commandes courantes maîtrisées mais gestion des processus et droits perfectible.',
              acquis: 'Maîtrise du shell Linux, des permissions, des processus et des scripts de base.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC13.03',
            label: 'Installer et configurer un système d’exploitation et des outils de développement',
            descriptors: {
              'non-acquis': 'Installation incomplète ou environnement de travail non opérationnel.',
              'en-cours': 'Installation réussie en suivant une procédure détaillée.',
              acquis: 'Déploiement autonome d’un OS et configuration complète de la chaîne de développement.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC13.04',
            label: 'Configurer un poste de travail dans un réseau d’entreprise',
            descriptors: {
              'non-acquis': 'Paramétrage réseau (IP, masque, passerelle, DNS) non maîtrisé.',
              'en-cours': 'Configuration fonctionnelle sur réseau local simple.',
              acquis: 'Paramétrage réseau complet et diagnostic de connectivité.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle: 'Niveau 2 — Déployer des services dans une architecture réseau',
        ues: 'UE 3.3 & UE 4.3 (BUT 2 — Fin de compétence en Parcours A)',
        items: [
          {
            code: 'AC23.01',
            label: 'Concevoir et développer des applications communicantes',
            descriptors: {
              'non-acquis': 'Échanges client-serveur instables ou protocoles mal utilisés.',
              'en-cours': 'Développement d’API ou sockets fonctionnels avec gestion d’erreurs basique.',
              acquis: 'Applications client-serveur et API REST robustes et documentées.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC23.02',
            label: 'Utiliser des serveurs et des services réseaux virtualisés',
            descriptors: {
              'non-acquis': 'Difficulté à déployer ou isoler un service dans une VM ou un conteneur.',
              'en-cours': 'Utilisation de conteneurs Docker et machines virtuelles sur des configurations guidées.',
              acquis: 'Déploiement et orchestration de services virtualisés et conteneurisés.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC23.03',
            label: 'Sécuriser les services et données d’un système',
            descriptors: {
              'non-acquis': 'Services exposés sans chiffrement ni contrôle d’accès.',
              'en-cours': 'Mise en place de règles de pare-feu et authentification de base.',
              acquis: 'Sécurisation des échanges (HTTPS/SSH), gestion des accès et durcissement des services.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
    ],
  },
  {
    id: 'C4',
    title: 'C4 — Gérer des données de l’information',
    stopsAtYear2: true,
    levels: [
      {
        year: 1,
        levelTitle: 'Niveau 1 — Concevoir et mettre en place une base de données à partir d’un cahier des charges client',
        ues: 'UE 1.4 & UE 2.4 (BUT 1)',
        items: [
          {
            code: 'AC14.01',
            label: 'Mettre à jour et interroger une base de données relationnelle',
            descriptors: {
              'non-acquis': 'Erreurs fréquentes sur les jointures et les requêtes d’agrégation.',
              'en-cours': 'Requêtes SQL courantes maîtrisées mais requêtes imbriquées complexes fragiles.',
              acquis: 'Écriture fluide de requêtes SQL complexes et intégration applicative sécurisée.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC14.02',
            label: 'Visualiser des données',
            descriptors: {
              'non-acquis': 'Restitution brute peu lisible ou inadaptée aux données.',
              'en-cours': 'Création de graphiques standards répondant partiellement à l’analyse.',
              acquis: 'Tableaux de bord et graphiques pertinents facilitant l’interprétation.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC14.03',
            label: 'Concevoir une base de données relationnelle à partir d’un cahier des charges',
            descriptors: {
              'non-acquis': 'Modèle conceptuel (MCD/MLD) redondant ou non normalisé.',
              'en-cours': 'Modélisation cohérente sur des périmètres simples.',
              acquis: 'Modélisation normalisée (3FN), contraintes d’intégrité et script DDL complet.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle: 'Niveau 2 — Optimiser une base de données, interagir avec une application et mettre en œuvre la sécurité',
        ues: 'UE 3.4 & UE 4.4 (BUT 2 — Fin de compétence en Parcours A)',
        items: [
          {
            code: 'AC24.01',
            label: 'Optimiser les modèles de données de l’entreprise',
            descriptors: {
              'non-acquis': 'Absence d’indexation ou requêtes lentes non analysées.',
              'en-cours': 'Ajustement ponctuel du schéma et ajout d’index simples.',
              acquis: 'Analyse des plans d’exécution, indexation ciblée et optimisation des schémas.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC24.02',
            label: 'Assurer la confidentialité des données (intégrité et sécurité)',
            descriptors: {
              'non-acquis': 'Droits utilisateurs trop permissifs ou données sensibles non protégées.',
              'en-cours': 'Gestion des rôles SGBD et chiffrement basique des mots de passe.',
              acquis: 'Politique de droits granulaire, transactions maîtrisées et conformité RGPD.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC24.03',
            label: 'Organiser la restitution de données à travers la programmation et la visualisation',
            descriptors: {
              'non-acquis': 'Extraction manuelle sans automatisation.',
              'en-cours': 'Scripts d’extraction fonctionnels avec mise en forme basique.',
              acquis: 'Pipelines d’extraction et restitutions dynamiques intégrées aux applications.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC24.04',
            label: 'Manipuler des données hétérogènes',
            descriptors: {
              'non-acquis': 'Difficulté à traiter des formats non relationnels (JSON, XML, NoSQL).',
              'en-cours': 'Exploitation basique de documents JSON ou bases orientées documents.',
              acquis: 'Croisement et manipulation fluide de sources relationnelles, NoSQL et fichiers structurés.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
    ],
  },
  {
    id: 'C5',
    title: 'C5 — Conduire un projet',
    stopsAtYear2: true,
    levels: [
      {
        year: 1,
        levelTitle: 'Niveau 1 — Identifier les besoins métiers des clients et des utilisateurs',
        ues: 'UE 1.5 & UE 2.5 (BUT 1)',
        items: [
          {
            code: 'AC15.01',
            label: 'Appréhender les besoins du client et de l’utilisateur',
            descriptors: {
              'non-acquis': 'Compréhension partielle du besoin sans reformulation.',
              'en-cours': 'Recueil des besoins principaux mais oubli de contraintes métiers.',
              acquis: 'Analyse claire des attentes utilisateurs et rédaction de cas d’utilisation.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC15.02',
            label: 'Mettre en place les outils de gestion de projet',
            descriptors: {
              'non-acquis': 'Suivi informel sans outil partagé.',
              'en-cours': 'Utilisation basique d’un dépôt Git et d’un tableau de tâches.',
              acquis: 'Organisation structurée (Git, issues, kanban, planification) suivie par l’équipe.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC15.03',
            label: 'Identifier les acteurs et les différentes phases d’un cycle de développement',
            descriptors: {
              'non-acquis': 'Méconnaissance des rôles et étapes d’un projet informatique.',
              'en-cours': 'Repérage des grandes phases (analyse, dev, recette) dans un cadre guidé.',
              acquis: 'Identification précise des parties prenantes et structuration du cycle de vie.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle: 'Niveau 2 — Appliquer une démarche de suivi de projet en fonction des besoins métiers des clients et des utilisateurs',
        ues: 'UE 3.5 & UE 4.5 (BUT 2 — Fin de compétence en Parcours A)',
        items: [
          {
            code: 'AC25.01',
            label: 'Identifier les processus présents dans une organisation en vue d’améliorer les systèmes d’information',
            descriptors: {
              'non-acquis': 'Difficulté à cartographier les flux métiers existants.',
              'en-cours': 'Modélisation partielle des processus avec accompagnement.',
              acquis: 'Cartographie claire des processus et proposition d’améliorations pertinentes.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC25.02',
            label: 'Formaliser les besoins du client et de l’utilisateur',
            descriptors: {
              'non-acquis': 'Cahier des charges ou user stories flous et non priorisés.',
              'en-cours': 'Rédaction de user stories correcte mais critères d’acceptation incomplets.',
              acquis: 'Spécifications et backlog priorisés avec critères d’acceptation précis.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC25.03',
            label: 'Identifier les critères de faisabilité d’un projet informatique',
            descriptors: {
              'non-acquis': 'Absence d’évaluation des risques, délais ou contraintes techniques.',
              'en-cours': 'Estimation des charges réalisée mais prise en compte partielle des risques.',
              acquis: 'Étude de faisabilité technique, temporelle et organisationnelle argumentée.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC25.04',
            label: 'Définir et mettre en œuvre une démarche de suivi de projet',
            descriptors: {
              'non-acquis': 'Absence de jalons et dérive non détectée du planning.',
              'en-cours': 'Rituels agiles appliqués mais ajustement des priorités perfectible.',
              acquis: 'Pilotage itératif efficace, suivi des indicateurs et livraison dans les délais.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
    ],
  },
  {
    id: 'C6',
    title: 'C6 — Collaborer au sein d’une équipe informatique',
    levels: [
      {
        year: 1,
        levelTitle: 'Niveau 1 — Identifier ses aptitudes pour travailler dans une équipe',
        ues: 'UE 1.6 & UE 2.6 (BUT 1)',
        items: [
          {
            code: 'AC16.01',
            label: 'Appréhender l’écosystème numérique',
            descriptors: {
              'non-acquis': 'Vision très limitée des acteurs et enjeux du secteur numérique.',
              'en-cours': 'Connaissance des principaux domaines du numérique.',
              acquis: 'Compréhension globale de l’écosystème numérique, juridique et économique.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC16.02',
            label: 'Découvrir les aptitudes requises selon les différents secteurs informatiques',
            descriptors: {
              'non-acquis': 'Méconnaissance des métiers et compétences associées.',
              'en-cours': 'Identification des principaux métiers du développement et des systèmes.',
              acquis: 'Analyse claire des compétences attendues selon les métiers de l’informatique.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC16.03',
            label: 'Identifier les statuts, les fonctions et les rôles de chaque membre d’une équipe pluridisciplinaire',
            descriptors: {
              'non-acquis': 'Confusion dans la répartition des responsabilités au sein du groupe.',
              'en-cours': 'Répartition des tâches définie mais coordination perfectible.',
              acquis: 'Rôles clairement identifiés et respectés au sein d’une équipe.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC16.04',
            label: 'Acquérir les compétences interpersonnelles pour travailler en équipe',
            descriptors: {
              'non-acquis': 'Travail isolé et difficulté d’écoute en groupe.',
              'en-cours': 'Participation active mais gestion des désaccords à consolider.',
              acquis: 'Écoute, entraide et communication constructive au sein du groupe.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle: 'Niveau 2 — Situer son rôle et ses missions au sein d’une équipe informatique',
        ues: 'UE 3.6 & UE 4.6 (BUT 2)',
        items: [
          {
            code: 'AC26.01',
            label: 'Comprendre la diversité, la structure et la dimension de l’informatique dans une organisation',
            descriptors: {
              'non-acquis': 'Méconnaissance du fonctionnement d’une DSI ou d’une ESN.',
              'en-cours': 'Compréhension générale des services informatiques en entreprise.',
              acquis: 'Analyse précise de l’organisation des équipes IT et de leurs interactions.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC26.02',
            label: 'Appliquer une démarche pour intégrer une équipe informatique au sein d’une organisation',
            descriptors: {
              'non-acquis': 'Difficulté à comprendre le fonctionnement de l’équipe.',
              'en-cours': 'Intégration progressive avec accompagnement.',
              acquis: 'Intégration rapide et efficace dans une équipe.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC26.03',
            label: 'Mobiliser les compétences interpersonnelles pour travailler dans une équipe informatique',
            descriptors: {
              'non-acquis': 'Communication limitée ou inefficace.',
              'en-cours': 'Communication correcte mais perfectible.',
              acquis: 'Communication claire, constructive et professionnelle.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC26.04',
            label: 'Rendre compte de son activité professionnelle',
            descriptors: {
              'non-acquis': 'Difficulté à rendre compte du travail réalisé.',
              'en-cours': 'Compte rendu compréhensible mais incomplet.',
              acquis: 'Compte rendu clair, structuré et argumenté.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 3,
        levelTitle: 'Niveau 3 — Manager une équipe informatique',
        ues: 'UE 5.6 & UE 6.6 (BUT 3 — S5 en cours)',
        items: [
          {
            code: 'AC36.01',
            label: 'Organiser et partager une veille numérique',
            descriptors: {
              'non-acquis': 'Absence de démarche régulière de veille technologique.',
              'en-cours': 'Collecte et synthèse d’informations techniques en cours de structuration au S5.',
              acquis: 'Veille outillée, régulière et partagée de manière synthétique à l’équipe.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC36.02',
            label: 'Identifier les enjeux de l’économie de l’innovation numérique',
            descriptors: {
              'non-acquis': 'Méconnaissance des modèles économiques et enjeux d’innovation.',
              'en-cours': 'Analyse des modèles économiques numériques abordée en cours au S5.',
              acquis: 'Évaluation pertinente de la viabilité et de l’impact d’une innovation numérique.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC36.03',
            label: 'Guider la conduite du changement informatique au sein d’une organisation',
            descriptors: {
              'non-acquis': 'Impact humain et organisationnel d’un nouvel outil ignoré.',
              'en-cours': 'Préparation de supports d’accompagnement et formation en cours d’apprentissage.',
              acquis: 'Accompagnement structuré des utilisateurs et levée des freins au changement.',
            },
            selectedStatus: 'non-acquis',
          },
          {
            code: 'AC36.04',
            label: 'Accompagner le management de projet informatique',
            descriptors: {
              'non-acquis': 'Absence de coordination ou de prise d’initiative collective.',
              'en-cours': 'Animation d’équipe et coordination technique expérimentées sur le projet S5.',
              acquis: 'Animation d’équipe, arbitrage technique et suivi collaboratif maîtrisés.',
            },
            selectedStatus: 'en-cours',
          },
        ],
      },
    ],
  },
];

export const CHORAL_VIDEOS: ChoralItem[] = [
  {
    id: 'concert-printemps',
    title: 'Cantique de Jean Racine',
    composer: 'Gabriel Fauré',
    year: '2025',
    context: 'Concert de printemps — Ensemble vocal universitaire',
    voicePart: 'Baryton / Basse',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    id: 'concert-hiver',
    title: 'O Magnum Mysterium',
    composer: 'Morten Lauridsen',
    year: '2024',
    context: 'Concert d’hiver — Chapelle Saint-Julien',
    voicePart: 'Baryton',
    youtubeId: 'dQw4w9WgXcQ',
  },
];