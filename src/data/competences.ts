import type { CompetenceUnit } from '../types/portfolio';

export interface TechItem {
  name: string;
  iconSlug?: string;
}

export interface TechDomain {
  domain: string;
  items: TechItem[];
}

export const COMPETENCES: CompetenceUnit[] = [
  {
    id: 'C1',
    title: 'Réaliser',
    levels: [
      {
        year: 1,
        levelTitle: 'Développer des applications informatiques simples',
        ues: 'UE 1.1 · UE 2.1',
        items: [
          {
            code: 'AC11.01',
            label: 'Implémenter des conceptions simples',
            descriptors: {
              'non-acquis': 'Difficulté à traduire une conception en code structuré.',
              'en-cours': 'Implémentation des structures de base avec accompagnement.',
              acquis:
                'Traduction autonome de conceptions algorithmiques et objet en code structuré et lisible.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC11.02',
            label: 'Élaborer des conceptions simples',
            descriptors: {
              'non-acquis': 'Conception préalable absente avant le codage.',
              'en-cours': 'Découpage fonctionnel partiel avant implémentation.',
              acquis:
                'Modélisation préalable des classes, responsabilités et structures de données avant développement.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC11.03',
            label:
              'Faire des essais et évaluer leurs résultats en regard des spécifications',
            descriptors: {
              'non-acquis': 'Validation limitée à des tests manuels ponctuels.',
              'en-cours': 'Rédaction de scénarios de tests unitaires de base.',
              acquis:
                'Vérification systématique de la conformité fonctionnelle via des jeux d’essais et tests unitaires.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC11.04',
            label: 'Développer des interfaces utilisateurs',
            descriptors: {
              'non-acquis': 'Interfaces peu structurées ou non ergonomiques.',
              'en-cours': 'Réalisation de vues graphiques fonctionnelles.',
              acquis:
                'Conception et développement d’interfaces graphiques ergonomiques et événementielles (JavaFX, Web).',
            },
            selectedStatus: 'acquis',
            articleId: 'timeline-informatique',
          },
        ],
      },
      {
        year: 2,
        levelTitle:
          'Partir des exigences et aller jusqu’à une application complète',
        ues: 'UE 3.1 · UE 4.1',
        items: [
          {
            code: 'AC21.01',
            label:
              'Élaborer et implémenter les spécifications fonctionnelles et non fonctionnelles à partir des exigences',
            descriptors: {
              'non-acquis': 'Formalisation incomplète des exigences.',
              'en-cours': 'Rédaction des spécifications principales.',
              acquis:
                'Analyse des besoins, rédaction des spécifications détaillées et implémentation complète de l’architecture applicative.',
            },
            selectedStatus: 'acquis',
            articleId: 'ecogestum',
          },
          {
            code: 'AC21.02',
            label: 'Appliquer des principes d’accessibilité et d’ergonomie',
            descriptors: {
              'non-acquis': 'Prise en compte limitée des critères ergonomiques.',
              'en-cours': 'Application des règles d’ergonomie standard.',
              acquis:
                'Conception d’interfaces cohérentes, lisibles et adaptées aux différents profils utilisateurs.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC21.03',
            label:
              'Adopter de bonnes pratiques de conception et de programmation',
            descriptors: {
              'non-acquis': 'Code peu modulaire ou faiblement documenté.',
              'en-cours': 'Application partielle des patrons de conception.',
              acquis:
                'Structuration modulaire (MVC, séparation des responsabilités, conventions de nommage et gestion de versions Git).',
            },
            selectedStatus: 'acquis',
            articleId: 'adiil',
          },
          {
            code: 'AC21.04',
            label:
              'Vérifier et valider la qualité de l’application par les tests',
            descriptors: {
              'non-acquis': 'Couverture de tests insuffisante.',
              'en-cours': 'Tests fonctionnels sur les cas nominaux.',
              acquis:
                'Validation rigoureuse des cas nominaux et limites, diagnostic d’anomalies et recette fonctionnelle.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 3,
        levelTitle:
          'Adapter des applications sur un ensemble de supports (embarqué, web, mobile, IoT...)',
        ues: 'UE 5.1 · UE 6.1',
        items: [
          {
            code: 'AC31.01',
            label: 'Choisir et implémenter les architectures adaptées',
            descriptors: {
              'non-acquis': 'Choix d’architecture non justifiés.',
              'en-cours':
                'Conception d’architectures multi-tiers, microservices et applications mobiles natives.',
              acquis:
                'Sélection et mise en œuvre d’architectures adaptées aux contraintes techniques et métiers.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC31.02',
            label: 'Faire évoluer une application existante',
            descriptors: {
              'non-acquis': 'Difficulté à reprendre un code existant.',
              'en-cours':
                'Refonte et modernisation d’applications existantes tout en assurant la continuité de service.',
              acquis:
                'Audit, refactorisation et évolution maîtrisée d’une base de code en production.',
            },
            selectedStatus: 'en-cours',
            articleId: 'stage-mailsigner-v3',
          },
          {
            code: 'AC31.03',
            label:
              'Intégrer des solutions dans un environnement de production',
            descriptors: {
              'non-acquis': 'Déploiement manuel sans automatisation.',
              'en-cours':
                'Mise en place de pipelines CI/CD, conteneurisation Docker et déploiement en environnement cible.',
              acquis:
                'Industrialisation complète du déploiement et supervision en production.',
            },
            selectedStatus: 'en-cours',
          },
        ],
      },
    ],
  },
  {
    id: 'C2',
    title: 'Optimiser',
    levels: [
      {
        year: 1,
        levelTitle: 'Appréhender et construire des algorithmes',
        ues: 'UE 1.2 · UE 2.2',
        items: [
          {
            code: 'AC12.01',
            label:
              'Analyser un problème avec méthode (découpage en éléments algorithmiques simples, structure de données...)',
            descriptors: {
              'non-acquis': 'Approche globale sans décomposition.',
              'en-cours': 'Découpage en sous-problèmes simples.',
              acquis:
                'Décomposition méthodique d’un problème complexe en sous-algorithmes et choix des structures linéaires.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC12.02',
            label:
              'Comparer des algorithmes pour des problèmes classiques (tris simples, recherche...)',
            descriptors: {
              'non-acquis': 'Absence d’analyse de complexité.',
              'en-cours': 'Comparaison empirique des temps d’exécution.',
              acquis:
                'Analyse de la complexité temporelle et spatiale des algorithmes classiques de tri et de recherche.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC12.03',
            label:
              'Expérimenter la notion de compilation et les représentations bas niveau des données',
            descriptors: {
              'non-acquis': 'Méconnaissance du fonctionnement bas niveau.',
              'en-cours': 'Compilation simple en C et notions d’assembleur.',
              acquis:
                'Maîtrise de la chaîne de compilation (C/C++, NASM, Make), de la gestion mémoire et du codage binaire.',
            },
            selectedStatus: 'acquis',
            articleId: 'poste-dev-linux',
          },
          {
            code: 'AC12.04',
            label:
              'Formaliser et mettre en œuvre des outils mathématiques pour l’informatique',
            descriptors: {
              'non-acquis': 'Difficulté à relier modèles mathématiques et code.',
              'en-cours': 'Application de notions d’algèbre et de logique.',
              acquis:
                'Modélisation mathématique (logique, graphes, matrices, probabilités) appliquée à la résolution algorithmique.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle:
          'Sélectionner les algorithmes adéquats pour répondre à un problème donné',
        ues: 'UE 3.2 · UE 4.2',
        items: [
          {
            code: 'AC22.01',
            label:
              'Choisir des structures de données complexes adaptées au problème',
            descriptors: {
              'non-acquis': 'Utilisation systématique de structures basiques.',
              'en-cours': 'Manipulation d’arbres et de tables de hachage.',
              acquis:
                'Sélection pertinente d’arbres, graphes et tables associatives selon les contraintes d’accès et de mémoire.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC22.02',
            label:
              'Utiliser des techniques algorithmiques adaptées pour des problèmes complexes (recherche opérationnelle, méthodes arborescentes, IA...)',
            descriptors: {
              'non-acquis': 'Résolution limitée à la force brute.',
              'en-cours': 'Implémentation d’algorithmes de parcours de graphes.',
              acquis:
                'Mise en œuvre d’algorithmes de plus court chemin, programmation dynamique et heuristiques d’exploration.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC22.03',
            label: 'Appréhender la sécurisation des données et du code',
            descriptors: {
              'non-acquis': 'Vulnérabilités courantes non traitées.',
              'en-cours': 'Validation basique des entrées utilisateur.',
              acquis:
                'Protection contre les injections SQL/XSS, validation stricte des flux et gestion sécurisée des sessions.',
            },
            selectedStatus: 'acquis',
            articleId: 'adiil',
          },
          {
            code: 'AC22.04',
            label:
              'Évaluer l’impact environnemental et sociétal des solutions proposées',
            descriptors: {
              'non-acquis': 'Impact numérique non pris en compte.',
              'en-cours': 'Sensibilisation à l’écoconception logicielle.',
              acquis:
                'Prise en compte de la sobriété numérique, de la limitation des requêtes réseau et de la conformité RGPD.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 3,
        levelTitle: 'Analyser et optimiser des applications',
        ues: 'UE 5.2 · UE 6.2',
        items: [
          {
            code: 'AC32.01',
            label:
              'Anticiper les résultats de diverses métriques (temps d’exécution, occupation mémoire, montée en charge...)',
            descriptors: {
              'non-acquis': 'Absence de mesures de performance.',
              'en-cours':
                'Réalisation de tests de charge (JMeter) et mesure des temps de réponse sous forte sollicitation.',
              acquis:
                'Modélisation et prédiction des performances et de la scalabilité d’une application.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC32.02',
            label:
              'Profiler, analyser et justifier le comportement d’un code existant',
            descriptors: {
              'non-acquis': 'Optimisation empirique sans diagnostic.',
              'en-cours':
                'Identification des goulets d’étranglement CPU/mémoire et optimisation ciblée.',
              acquis:
                'Profilage approfondi et justification technique des gains obtenus.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC32.03',
            label:
              'Choisir et utiliser des bibliothèques et méthodes dédiées au domaine d’application (imagerie, immersion, IA, jeux vidéos...)',
            descriptors: {
              'non-acquis': 'Méconnaissance des bibliothèques spécialisées.',
              'en-cours':
                'Exploitation de frameworks spécialisés en apprentissage automatique, traitement d’images et développement 3D.',
              acquis:
                'Intégration experte de bibliothèques spécialisées adaptées aux enjeux métiers.',
            },
            selectedStatus: 'en-cours',
          },
        ],
      },
    ],
  },
  {
    id: 'C3',
    title: 'Administrer',
    stopsAtYear2: true,
    levels: [
      {
        year: 1,
        levelTitle: 'Installer et configurer un poste de travail',
        ues: 'UE 1.3 · UE 2.3',
        items: [
          {
            code: 'AC13.01',
            label:
              'Identifier les différents composants (matériels et logiciels) d’un système numérique',
            descriptors: {
              'non-acquis': 'Vision partielle de l’architecture matérielle.',
              'en-cours': 'Identification des composants principaux.',
              acquis:
                'Compréhension complète de l’architecture matérielle, du noyau système et de la pile logicielle.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC13.02',
            label:
              'Utiliser les fonctionnalités de base d’un système multitâches / multiutilisateurs',
            descriptors: {
              'non-acquis': 'Usage limité à l’interface graphique.',
              'en-cours': 'Utilisation des commandes Shell courantes.',
              acquis:
                'Maîtrise du terminal Linux, de la gestion des processus, des droits (chmod/umask) et du scripting Bash.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC13.03',
            label:
              'Installer et configurer un système d’exploitation et des outils de développement',
            descriptors: {
              'non-acquis': 'Installation assistée uniquement.',
              'en-cours': 'Configuration basique d’une machine virtuelle.',
              acquis:
                'Déploiement complet d’un poste Linux virtualisé (Ubuntu, VirtualBox, IDE, compilateurs) avec documentation technique.',
            },
            selectedStatus: 'acquis',
            articleId: 'poste-dev-linux',
          },
          {
            code: 'AC13.04',
            label:
              'Configurer un poste de travail dans un réseau d’entreprise',
            descriptors: {
              'non-acquis': 'Notions réseau insuffisantes.',
              'en-cours': 'Paramétrage IP basique.',
              acquis:
                'Configuration de l’adressage IP, du routage, de la résolution DNS et diagnostic de connectivité réseau.',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle:
          'Déployer des services dans une architecture réseau',
        ues: 'UE 3.3 · UE 4.3',
        items: [
          {
            code: 'AC23.01',
            label:
              'Concevoir et développer des applications communicantes',
            descriptors: {
              'non-acquis': 'Échanges réseau limités à du local.',
              'en-cours': 'Consommation d’API REST simples.',
              acquis:
                'Conception d’API RESTful sécurisées, communication client-serveur et intégration d’API cloud (Microsoft Graph).',
            },
            selectedStatus: 'acquis',
            articleId: 'stage-mailsigner-v3',
          },
          {
            code: 'AC23.02',
            label:
              'Utiliser des serveurs et des services réseaux virtualisés',
            descriptors: {
              'non-acquis': 'Déploiement limité au poste local.',
              'en-cours': 'Configuration d’un serveur web simple.',
              acquis:
                'Administration de serveurs Linux, conteneurisation Docker et gestion de services multi-instances via systemd.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC23.03',
            label: 'Sécuriser les services et données d’un système',
            descriptors: {
              'non-acquis': 'Absence de chiffrement ou de contrôle d’accès.',
              'en-cours': 'Mise en place d’une authentification basique.',
              acquis:
                'Authentification par certificats, gestion des permissions Entra ID, isolation des environnements et flux HTTPS.',
            },
            selectedStatus: 'acquis',
            articleId: 'stage-mailsigner-v3',
          },
        ],
      },
    ],
  },
  {
    id: 'C4',
    title: 'Gérer',
    stopsAtYear2: true,
    levels: [
      {
        year: 1,
        levelTitle:
          'Concevoir et mettre en place une base de données à partir d’un cahier des charges client',
        ues: 'UE 1.4 · UE 2.4',
        items: [
          {
            code: 'AC14.01',
            label:
              'Mettre à jour et interroger une base de données relationnelle (en requêtes directes ou à travers une application)',
            descriptors: {
              'non-acquis': 'Requêtes SQL limitées aux sélections simples.',
              'en-cours': 'Écriture de jointures et agrégations simples.',
              acquis:
                'Maîtrise du langage SQL (LDD, LMD, jointures complexes, sous-requêtes) et accès via code applicatif.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC14.02',
            label: 'Visualiser des données',
            descriptors: {
              'non-acquis': 'Restitution brute sans synthèse.',
              'en-cours': 'Création de graphiques simples.',
              acquis:
                'Extraction, agrégation et restitution graphique pertinente d’indicateurs issus d’une base de données.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC14.03',
            label:
              'Concevoir une base de données relationnelle à partir d’un cahier des charges',
            descriptors: {
              'non-acquis': 'Modélisation non normalisée.',
              'en-cours': 'Élaboration d’un MCD simple.',
              acquis:
                'Modélisation MERISE complète (MCD, MLD normalisé en 3FN) et implémentation physique sous SGBDR.',
            },
            selectedStatus: 'acquis',
            articleId: 'ecogestum',
          },
        ],
      },
      {
        year: 2,
        levelTitle:
          'Optimiser une base de données, interagir avec une application et mettre en œuvre la sécurité',
        ues: 'UE 3.4 · UE 4.4',
        items: [
          {
            code: 'AC24.01',
            label: 'Optimiser les modèles de données de l’entreprise',
            descriptors: {
              'non-acquis': 'Schémas redondants ou non indexés.',
              'en-cours': 'Ajout d’index sur les clés principales.',
              acquis:
                'Optimisation des schémas relationnels, indexation stratégique et mise en place de stratégies de cache.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC24.02',
            label:
              'Assurer la confidentialité des données (intégrité et sécurité)',
            descriptors: {
              'non-acquis': 'Gestion des droits inexistante.',
              'en-cours': 'Contrôle d’accès basique par rôle.',
              acquis:
                'Contraintes d’intégrité, gestion stricte des privilèges utilisateurs, requêtes préparées et conformité RGPD.',
            },
            selectedStatus: 'acquis',
            articleId: 'adiil',
          },
          {
            code: 'AC24.03',
            label:
              'Organiser la restitution de données à travers la programmation et la visualisation',
            descriptors: {
              'non-acquis': 'Couplage fort entre vues et requêtes SQL.',
              'en-cours': 'Structuration basique des accès aux données.',
              acquis:
                'Architecture DAO/ORM propre et restitution dynamique des données dans des interfaces web et tableaux de bord.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC24.04',
            label: 'Manipuler des données hétérogènes',
            descriptors: {
              'non-acquis': 'Manipulation limitée au format SQL.',
              'en-cours': 'Lecture de fichiers CSV ou JSON simples.',
              acquis:
                'Exploitation, transformation et sérialisation de flux hétérogènes (JSON, XML, CSV, bases NoSQL).',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
    ],
  },
  {
    id: 'C5',
    title: 'Conduire',
    stopsAtYear2: true,
    levels: [
      {
        year: 1,
        levelTitle:
          'Identifier les besoins métiers des clients et des utilisateurs',
        ues: 'UE 1.5 · UE 2.5',
        items: [
          {
            code: 'AC15.01',
            label: 'Appréhender les besoins du client et de l’utilisateur',
            descriptors: {
              'non-acquis': 'Analyse superficielle de la demande.',
              'en-cours': 'Recueil des besoins principaux par entretien.',
              acquis:
                'Conduite d’entretiens clients, formalisation QQOQCP et rédaction de scénarios d’utilisation.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC15.02',
            label: 'Mettre en place les outils de gestion de projet',
            descriptors: {
              'non-acquis': 'Organisation informelle sans suivi.',
              'en-cours': 'Utilisation d’un tableau de tâches simple.',
              acquis:
                'Déploiement d’outils collaboratifs, matrices de priorisation, diagrammes de GANTT et réseaux PERT.',
            },
            selectedStatus: 'acquis',
            articleId: 'voyage-paris',
          },
          {
            code: 'AC15.03',
            label:
              'Identifier les acteurs et les différentes phases d’un cycle de développement',
            descriptors: {
              'non-acquis': 'Méconnaissance des cycles de vie logiciel.',
              'en-cours': 'Identification des grandes étapes d’un projet.',
              acquis:
                'Cartographie des parties prenantes et structuration des jalons du cycle de vie (analyse, conception, recette).',
            },
            selectedStatus: 'acquis',
          },
        ],
      },
      {
        year: 2,
        levelTitle:
          'Appliquer une démarche de suivi de projet en fonction des besoins métiers des clients et des utilisateurs',
        ues: 'UE 3.5 · UE 4.5',
        items: [
          {
            code: 'AC25.01',
            label:
              'Identifier les processus présents dans une organisation en vue d’améliorer les systèmes d’information',
            descriptors: {
              'non-acquis': 'Vision isolée de l’application.',
              'en-cours': 'Repérage des flux métiers principaux.',
              acquis:
                'Analyse des processus métiers existants et proposition d’évolutions intégrées au système d’information.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC25.02',
            label: 'Formaliser les besoins du client et de l’utilisateur',
            descriptors: {
              'non-acquis': 'Expression des besoins imprécise.',
              'en-cours': 'Rédaction d’un cahier des charges partiel.',
              acquis:
                'Rédaction complète de cahiers des charges normés (IEEE 830), critères d’acceptabilité et maquettes fonctionnelles.',
            },
            selectedStatus: 'acquis',
            articleId: 'ecogestum',
          },
          {
            code: 'AC25.03',
            label:
              'Identifier les critères de faisabilité d’un projet informatique',
            descriptors: {
              'non-acquis': 'Absence d’étude de risques ou de coûts.',
              'en-cours': 'Estimation sommaire des charges.',
              acquis:
                'Évaluation de la faisabilité technique, budgétaire et organisationnelle (analyse financière, AMDEC, Ishikawa).',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC25.04',
            label:
              'Définir et mettre en œuvre une démarche de suivi de projet',
            descriptors: {
              'non-acquis': 'Suivi irrégulier de l’avancement.',
              'en-cours': 'Points d’avancement ponctuels.',
              acquis:
                'Pilotage continu des délais, des risques et des livrables avec ajustement des priorités en équipe.',
            },
            selectedStatus: 'acquis',
            articleId: 'voyage-paris',
          },
        ],
      },
    ],
  },
  {
    id: 'C6',
    title: 'Collaborer',
    levels: [
      {
        year: 1,
        levelTitle:
          'Identifier ses aptitudes pour travailler dans une équipe',
        ues: 'UE 1.6 · UE 2.6',
        items: [
          {
            code: 'AC16.01',
            label: 'Appréhender l’écosystème numérique',
            descriptors: {
              'non-acquis': 'Connaissance limitée du secteur.',
              'en-cours': 'Identification des principaux acteurs du numérique.',
              acquis:
                'Compréhension des enjeux économiques, juridiques et technologiques de l’écosystème numérique.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC16.02',
            label:
              'Découvrir les aptitudes requises selon les différents secteurs informatiques',
            descriptors: {
              'non-acquis': 'Méconnaissance des métiers de l’informatique.',
              'en-cours': 'Exploration des grandes familles de métiers.',
              acquis:
                'Identification précise des compétences attendues entre développement, infrastructure, données et conseil.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC16.03',
            label:
              'Identifier les statuts, les fonctions et les rôles de chaque membre d’une équipe pluridisciplinaire',
            descriptors: {
              'non-acquis': 'Répartition floue des responsabilités.',
              'en-cours': 'Attribution basique des tâches.',
              acquis:
                'Organisation claire en pôles complémentaires et coordination efficace des rôles au sein d’une équipe projet.',
            },
            selectedStatus: 'acquis',
            articleId: 'voyage-paris',
          },
          {
            code: 'AC16.04',
            label:
              'Acquérir les compétences interpersonnelles pour travailler en équipe',
            descriptors: {
              'non-acquis': 'Communication difficile en groupe.',
              'en-cours': 'Participation aux échanges collectifs.',
              acquis:
                'Écoute active, communication constructive et connaissance de son profil comportemental (DISC, moteurs de motivation).',
            },
            selectedStatus: 'acquis',
            articleId: 'synthese-analyse-personnelle',
          },
        ],
      },
      {
        year: 2,
        levelTitle:
          'Situer son rôle et ses missions au sein d’une équipe informatique',
        ues: 'UE 3.6 · UE 4.6',
        items: [
          {
            code: 'AC26.01',
            label:
              'Comprendre la diversité, la structure et la dimension de l’informatique dans une organisation (ESN, DSI, ...)',
            descriptors: {
              'non-acquis': 'Vision théorique de l’entreprise.',
              'en-cours': 'Découverte des modes de fonctionnement internes.',
              acquis:
                'Compréhension des codes, des bonnes pratiques et de l’organisation des structures informatiques (ESN, DSI).',
            },
            selectedStatus: 'acquis',
            articleId: 'abecedaire-entreprise',
          },
          {
            code: 'AC26.02',
            label:
              'Appliquer une démarche pour intégrer une équipe informatique au sein d’une organisation',
            descriptors: {
              'non-acquis': 'Adaptation lente à l’environnement professionnel.',
              'en-cours': 'Appropriation progressive des outils internes.',
              acquis:
                'Intégration rapide dans une équipe professionnelle, respect des processus internes et autonomie opérationnelle.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC26.03',
            label:
              'Mobiliser les compétences interpersonnelles pour intégrer une équipe informatique',
            descriptors: {
              'non-acquis': 'Difficulté à argumenter ou négocier.',
              'en-cours': 'Communication adaptée avec les pairs.',
              acquis:
                'Argumentation structurée, adaptation du discours aux interlocuteurs techniques et métiers.',
            },
            selectedStatus: 'acquis',
          },
          {
            code: 'AC26.04',
            label: 'Rendre compte de son activité professionnelle',
            descriptors: {
              'non-acquis': 'Restitution orale ou écrite incomplète.',
              'en-cours': 'Rédaction de comptes rendus simples.',
              acquis:
                'Rédaction de rapports techniques rigoureux, documentation (README) et soutenances professionnelles devant jury.',
            },
            selectedStatus: 'acquis',
            articleId: 'stage-mailsigner-v3',
          },
        ],
      },
      {
        year: 3,
        levelTitle: 'Manager une équipe informatique',
        ues: 'UE 5.6 · UE 6.6',
        items: [
          {
            code: 'AC36.01',
            label:
              'Organiser et partager une veille technologique et informationnelle',
            descriptors: {
              'non-acquis': 'Veille ponctuelle et non structurée.',
              'en-cours':
                'Suivi régulier des évolutions technologiques (IA, architectures web, cybersécurité) et partage en équipe.',
              acquis:
                'Mise en place d’une veille systématique et diffusion synthétique auprès de l’équipe.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC36.02',
            label:
              'Identifier les enjeux de l’économie de l’innovation numérique',
            descriptors: {
              'non-acquis': 'Approche purement technique sans vision économique.',
              'en-cours':
                'Analyse des modèles économiques, de la propriété intellectuelle et du financement de l’innovation.',
              acquis:
                'Évaluation stratégique de la valeur créée par une innovation numérique.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC36.03',
            label:
              'Guider la conduite du changement informatique au sein d’une organisation',
            descriptors: {
              'non-acquis': 'Résistance au changement non anticipée.',
              'en-cours':
                'Accompagnement des utilisateurs et rédaction de supports de transition lors du déploiement de nouveaux outils.',
              acquis:
                'Pilotage complet de l’adoption d’une solution numérique auprès des équipes métiers.',
            },
            selectedStatus: 'en-cours',
          },
          {
            code: 'AC36.04',
            label: 'Accompagner le management de projet informatique',
            descriptors: {
              'non-acquis': 'Participation passive au pilotage.',
              'en-cours':
                'Coordination technique, animation de points d’équipe et suivi qualité des livrables.',
              acquis:
                'Direction opérationnelle d’une équipe de développement et arbitrage des priorités.',
            },
            selectedStatus: 'en-cours',
          },
        ],
      },
    ],
  },
];

export const FORMATION_STACK: TechDomain[] = [
  {
    domain: 'Développement applicatif & mobile',
    items: [
      { name: 'Java / JavaFX', iconSlug: 'openjdk' },
      { name: 'C / C++', iconSlug: 'cplusplus' },
      { name: 'Kotlin (Android)', iconSlug: 'kotlin' },
      { name: 'Python', iconSlug: 'python' },
      { name: 'C# / Unity', iconSlug: 'unity' },
    ],
  },
  {
    domain: 'Développement Web & API',
    items: [
      { name: 'HTML5 / CSS3', iconSlug: 'html5' },
      { name: 'JavaScript / TypeScript', iconSlug: 'typescript' },
      { name: 'React', iconSlug: 'react' },
      { name: 'PHP (MVC)', iconSlug: 'php' },
      { name: 'Node.js / Express', iconSlug: 'nodedotjs' },
      { name: 'Spring Boot', iconSlug: 'springboot' },
    ],
  },
  {
    domain: 'Bases de données & Modélisation',
    items: [
      { name: 'MySQL / MariaDB', iconSlug: 'mariadb' },
      { name: 'PostgreSQL', iconSlug: 'postgresql' },
      { name: 'Firebase Firestore', iconSlug: 'firebase' },
      { name: 'MERISE / UML' },
      { name: 'JSON / XML' },
    ],
  },
  {
    domain: 'Systèmes, Réseaux & DevOps',
    items: [
      { name: 'Linux (Ubuntu / Debian)', iconSlug: 'ubuntu' },
      { name: 'Bash / Shell', iconSlug: 'gnubash' },
      { name: 'Docker', iconSlug: 'docker' },
      { name: 'Git / GitLab CI', iconSlug: 'gitlab' },
      { name: 'VirtualBox', iconSlug: 'virtualbox' },
    ],
  },
  {
    domain: 'Qualité logicielle, Tests & IA',
    items: [
      { name: 'JUnit / Pytest', iconSlug: 'pytest' },
      { name: 'Apache JMeter', iconSlug: 'apachejmeter' },
      { name: 'Machine Learning / Deep Learning' },
      { name: 'Jupyter Notebook', iconSlug: 'jupyter' },
    ],
  },
  {
    domain: 'Gestion de projet & Communication',
    items: [
      { name: 'Méthodes Agiles / Scrum' },
      { name: 'GANTT / PERT / AMDEC' },
      { name: 'Spécifications IEEE 830' },
      { name: 'Communication professionnelle' },
    ],
  },
];