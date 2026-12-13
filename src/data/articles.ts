import type { ProjectArticle } from '../types/portfolio';

export const ARTICLES: ProjectArticle[] = [
  {
    id: 'ecogestum',
    category: 'projets-tech',
    title: 'ÉcoGestUM — Plateforme universitaire de réemploi et recyclage',
    subtitle:
      'Conception complète et développement web MVC d’une application de mutualisation d’objets entre les campus de Laval et du Mans.',
    date: '2025 · SAÉ S2 / S3',
    tags: ['PHP', 'MySQL', 'JavaScript', 'MVC', 'UML / MERISE', 'Gestion de projet'],
    pdfUrl: '/projects/ecogestum/cdc-ecogestum.pdf',
    sections: [
      {
        heading: 'Contexte et objectifs du projet',
        paragraphs: [
          'Réalisé en équipe de trois étudiants (Bastien Delaunay, Kélyan Guilbert et Tom Gaudin) dans le cadre des SAÉ de gestion de projet et de développement web, ÉcoGestUM répond à un besoin concret de Le Mans Université : faciliter le tri, le don et la réutilisation du matériel informatique, mobilier et pédagogique entre les campus de Laval et du Mans.',
          'La plateforme met en relation les détenteurs et demandeurs d’équipements via un système d’offres, de demandes et d’événements de collecte, tout en offrant un suivi statistique de l’impact environnemental.',
        ],
      },
      {
        heading: 'Cahier des charges et ingénierie des exigences',
        paragraphs: [
          'Avant toute ligne de code, nous avons rédigé un cahier des charges complet de 136 pages structuré selon la recommandation IEEE 830. Cette phase d’analyse a permis de cadrer précisément le périmètre fonctionnel et les contraintes techniques :',
        ],
        bullets: [
          'Modélisation de 9 profils utilisateurs hiérarchisés par héritage UML (Visiteur, Utilisateur connecté, Étudiant, Enseignant, Bureau des associations, Responsable de service, Chef de département, Directeur de composante, Présidence et Administrateur).',
          'Spécification détaillée de 40 fonctions générales (FG001 à FG040) avec fiches d’entrées/sorties, conditions de déclenchement et cas d’erreur.',
          'Planification et pilotage via diagrammes de Gantt et PERT, analyse QQOQCP, diagramme d’Ishikawa, matrice de criticité des risques (RGPD, sécurité OWASP, accessibilité RGAA) et étude financière prévisionnelle.',
        ],
        images: [
          {
            src: '/projects/ecogestum/sommaire.png',
            caption: 'Structure du cahier des charges (norme IEEE 830)',
          },
          {
            src: '/projects/ecogestum/schemanav.png',
            caption: 'Diagramme des domaines utilisateurs et navigation',
          },
        ],
      },
      {
        heading: 'Maquettage et intégration dans l’écosystème ENT',
        paragraphs: [
          'Afin de garantir une prise en main immédiate par la communauté universitaire, les maquettes ont été conçues dans la continuité graphique de l’ENT « Campus & Moi » et d’UMTICE (codes couleurs bleu et orange, accès direct depuis la rubrique Mes Services Numériques).',
          'L’interface distingue clairement par un code couleur les trois types de publications sur le fil d’accueil : Offre, Demande et Événement.',
        ],
        images: [
          {
            src: '/projects/ecogestum/accueil.png',
            caption: 'Maquette de la page d’accueil et du fil d’annonces',
          },
          {
            src: '/projects/ecogestum/publier.png',
            caption: 'Maquette du formulaire de publication d’offre',
          },
        ],
      },
      {
        heading: 'Modélisation et base de données relationnelle',
        paragraphs: [
          'La persistance repose sur une base de données relationnelle MySQL conçue via la méthode MERISE (MCD puis MLD normalisé). Elle gère l’unicité des objets recyclables, leurs statuts d’évolution (en attente, disponible, réservé, réutilisé), la messagerie et la traçabilité des actions.',
        ],
        images: [
          {
            src: '/projects/ecogestum/mld.png',
            caption: 'Modèle Logique de Données (MLD) de l’application',
          },
          {
            src: '/projects/ecogestum/bdd.png',
            caption: 'Implémentation des tables sous MySQL',
          },
        ],
      },
      {
        heading: 'Développement de l’application (Architecture MVC)',
        paragraphs: [
          'L’application a été développée en PHP, HTML/CSS, JavaScript et SQL suivant une architecture Modèle-Vue-Contrôleur (MVC) pour séparer l’accès aux données, la logique métier et le rendu.',
          'Sur la phase de réalisation, j’ai plus particulièrement pris en charge la couche d’accès à la base de données, la structure générale de l’application, l’intégration de la carte interactive des points de collecte sur les campus ainsi que le cycle complet de publication et de modification des annonces.',
        ],
        images: [
          {
            src: '/projects/ecogestum/accueilvrai.png',
            caption: 'Rendu final de la page d’accueil développée',
          },
          {
            src: '/projects/ecogestum/carte2.png',
            caption: 'Carte interactive des points de collecte et campus',
          },
          {
            src: '/projects/ecogestum/publierdemande.png',
            caption: 'Interface de création d’une demande ou offre',
          },
          {
            src: '/projects/ecogestum/modifier.png',
            caption: 'Contrôleur et vue de modification d’annonce',
          },
        ],
      },
      {
        heading: 'Bilan et compétences mobilisées',
        paragraphs: [
          'Ce projet fil rouge m’a permis de relier l’ensemble du cycle de vie logiciel : recueillir un besoin client complexe auprès de multiples acteurs, formaliser des spécifications rigoureuses, concevoir une base relationnelle cohérente puis livrer une application web interactive en équipe.',
          'Il illustre directement les compétences C1 (Réaliser), C4 (Gérer des données), C5 (Conduire un projet) et C6 (Collaborer au sein d’une équipe informatique).',
        ],
      },
    ],
  },
  {
    id: 'adiil',
    category: 'projets-tech',
    date: '2026 · SAÉ S4',
    title: 'Site web de l’ADIIL — Diagnostic et amélioration d’une application web existante',
    subtitle:
      'Audit fonctionnel, correction de bugs et développement de nouvelles fonctionnalités sur l’application web du Bureau des Étudiants (SAÉ S4).',
    tags: ['PHP', 'MySQL / MySQLi', 'JavaScript', 'HTML / CSS', 'API REST'],
    pdfUrl: '/projects/adiil/rapport-adiil.pdf',
    sections: [
      {
        heading: 'Contexte et objectifs du projet',
        paragraphs: [
          'Réalisé en équipe de trois étudiants dans le cadre de la SAÉ du semestre 4, ce projet consistait à réaliser un audit complet puis une refonte fonctionnelle du site web du Bureau des Étudiants (ADIIL).',
          'L’objectif était d’analyser l’existant, de corriger les dysfonctionnements identifiés et d’intégrer de nouvelles fonctionnalités attendues par les utilisateurs.',
        ],
      },
      {
        heading: 'Audit et diagnostic de l’existant',
        paragraphs: [
          'Avant d’intervenir sur le code, nous avons mené une phase d’audit visant à recenser et hiérarchiser par niveau de criticité les problèmes présents sur l’application. Ce diagnostic a permis d’identifier plus de 45 anomalies réparties ainsi :',
        ],
        bullets: [
          '23 bugs affectant le fonctionnement de l’application.',
          '22 fonctionnalités manquantes par rapport aux besoins du BDE.',
          '12 défauts d’ergonomie nuisant à l’utilisation du site.',
        ],
      },
      {
        heading: 'Corrections back-end et sécurisation (PHP / MySQL)',
        paragraphs: [
          'Sur la partie serveur et base de données, plusieurs corrections techniques ont été apportées :',
        ],
        bullets: [
          'Gestion des fichiers : réécriture de l’upload d’images via flux binaire (php://input) accompagnée d’une validation des types MIME afin de supporter les requêtes PATCH et PUT.',
          'Base de données et sécurité : correction des requêtes SQL avec jointures (notamment pour l’historique d’achats), sécurisation du changement de mot de passe et mise en place d’un cast explicite des permissions de rôles.',
        ],
      },
      {
        heading: 'Développement des nouvelles fonctionnalités',
        paragraphs: [
          'En complément des correctifs, plusieurs fonctionnalités ont été développées et intégrées au site :',
        ],
        bullets: [
          'Messagerie / Tchat : développement complet d’un module de messagerie utilisant des requêtes GET et POST avec un système de polling.',
          'Boutique en ligne : ajout de l’affichage en temps réel des stocks, blocage des achats en cas de rupture de stock et intégration du paiement en espèces.',
          'Contenus et conformité : mise en place du tri et de la pagination des actualités, ainsi que la création de la page FAQ et des pages légales conformes au RGPD.',
        ],
      },
      {
        heading: 'Bilan',
        paragraphs: [
          'Ce projet m’a permis de travailler sur la reprise et la maintenance d’une application web existante en équipe, en combinant phase d’audit rigoureuse, sécurisation back-end en PHP/MySQL et développement de nouvelles fonctionnalités front-end et API.',
        ],
      },
    ],
  },
  {
    id: 'poste-dev-linux',
    category: 'projets-tech',
    date: '2024 - 2025 · SAÉ 1.03',
    title: 'Poste de développement Linux — Installation, configuration et documentation',
    subtitle:
      'Création d’un environnement de développement complet et reproductible sous machine virtuelle Ubuntu (SAÉ 1.03).',
    tags: ['Linux (Ubuntu)', 'VirtualBox', 'Bash', 'Java / JavaFX', 'C / C++', 'NASM / Vim'],
    pdfs: [
      {
        label: 'Guide de conception (PDF)',
        url: '/projects/poste-dev-linux/guide-conception.pdf',
      },
      {
        label: 'Guide d’utilisation (PDF)',
        url: '/projects/poste-dev-linux/guide-utilisation.pdf',
      },
    ],
    sections: [
      {
        heading: 'Contexte et objectifs du projet',
        paragraphs: [
          'Réalisé en trinôme dans le cadre de la SAÉ 1.03, ce projet avait pour objectif de mettre en place un environnement de développement complet et reproductible sous forme de machine virtuelle Linux.',
          'Le travail incluait également la rédaction d’une documentation technique complète destinée à un public non-informaticien.',
        ],
      },
      {
        heading: 'Virtualisation et configuration système',
        paragraphs: [
          'Nous avons déployé une machine virtuelle sous Ubuntu 24.04 LTS avec Oracle VirtualBox en configurant les ressources matérielles (allocation RAM et CPU, création du disque virtuel) ainsi que la gestion des utilisateurs et des groupes (root et info avec configuration des droits sudoers).',
        ],
      },
      {
        heading: 'Installation des outils de développement',
        paragraphs: [
          'L’environnement a été équipé de l’ensemble des outils nécessaires au développement logiciel :',
        ],
        bullets: [
          'Environnement Java : installation et configuration d’Eclipse IDE avec intégration du SDK JavaFX et de Scene Builder.',
          'Éditeurs, compilateurs et débogage : installation de VS Code, des compilateurs C/C++ (gcc et g++), de l’assembleur (nasm) ainsi que des outils de compilation et de débogage (make, gdb, ddd).',
        ],
      },
      {
        heading: 'Personnalisation du Shell et de l’éditeur Vim',
        paragraphs: [
          'Pour adapter l’environnement de travail en ligne de commande, nous avons configuré le fichier .bashrc : gestion des variables PATH, ajout d’alias personnalisés, personnalisation de l’invite de commande colorée (PS1) et définition des droits par défaut via umask 027. La coloration syntaxique a également été activée sous Vim.',
        ],
      },
      {
        heading: 'Livrables et bilan',
        paragraphs: [
          'En plus de la machine virtuelle opérationnelle, nous avons rédigé deux documents illustrés pas à pas : un Guide de conception et un Guide d’utilisation. Ce projet m’a permis de maîtriser la configuration d’un système Linux et la rédaction de documentation technique accessible.',
        ],
      },
    ],
  },
  {
    id: 'timeline-informatique',
    category: 'projets-tech',
    date: '2025 · SAÉ 2.01',
    title: 'Timeline : Histoire de l’Informatique — Jeu éducatif en JavaFX',
    subtitle:
      'Conception et développement en équipe d’une application de bureau adaptée du jeu de société Timeline (SAÉ 2.01).',
    tags: ['Java', 'JavaFX', 'FXML / CSS', 'JSON (Jackson)', 'Sérialisation', 'Git'],
    pdfUrl: '/projects/timeline-informatique/rapport.pdf',

    sections: [
      {
        heading: 'Contexte et objectifs du projet',
        paragraphs: [
          'Réalisé en équipe de quatre étudiants dans le cadre de la SAÉ 2.01, ce projet consistait à concevoir et développer une application de bureau éducative adaptée du jeu de société Timeline, sur le thème de l’histoire de l’informatique.',
          'L’application propose deux modes de jeu en local : un mode 1 joueur et un mode 2 joueurs.',
        ],
      },
      {
        heading: 'Fonctionnalités de jeu et interface utilisateur',
        paragraphs: [
          'L’interface graphique permet de manipuler les cartes via un système de glisser-déposer (Drag & Drop) et intègre :',
        ],
        bullets: [
          'La vérification chronologique automatique des cartes posées.',
          'La gestion du score et d’un chronomètre paramétrable.',
          'L’affichage de fiches descriptives détaillées pour chaque carte.',
        ],
      },
      {
        heading: 'Gestionnaire de decks et persistance des données',
        paragraphs: [
          'L’application intègre un gestionnaire permettant de créer, éditer et supprimer des decks thématiques (langages, systèmes d’exploitation, consoles, protocoles, etc.) avec validation de l’intégrité des données et système de cache d’images.',
          'La persistance repose sur deux mécanismes :',
        ],
        bullets: [
          'Le chargement des decks depuis un fichier JSON unique exploité avec la librairie Jackson.',
          'La sauvegarde et la reprise de partie en cours par sérialisation binaire (Serializable).',
        ],
      },
      {
        heading: 'Contribution personnelle et bilan',
        paragraphs: [
          'Au sein de l’équipe, j’ai pris en charge le maquettage de l’écran de partie, l’élaboration des arbres de tâches, le parsing JSON, le prototypage et la refonte des vues FXML (cardview.fxml) ainsi que la réalisation des captures d’écran pour le rapport. Ce projet m’a permis d’approfondir le développement d’interfaces JavaFX et le travail collaboratif avec Git.',
        ],
      },
    ],
  },
  {
    id: 'voyage-paris',
    category: 'projets-tech',
    date: '2025 · SAÉ 2.06',
    title: 'Projet Voyage à Paris — Organisation d’un travail d’équipe',
    subtitle:
      'Pilotage organisationnel, budgétaire et logistique d’une journée culturelle pour 57 participants (SAÉ 2.06).',
    tags: ['Gestion de projet', 'GANTT / PERT', 'Eisenhower', 'Ishikawa / QQOQCP', 'AMDEC'],
    pdfUrl: '/projects/voyage-paris/dossier.pdf',
    sections: [
      {
        heading: 'Contexte et objectifs du projet',
        paragraphs: [
          'Réalisé dans le cadre de la SAÉ 2.06 au sein d’une équipe de 13 étudiants structurée en 4 pôles, ce projet consistait à simuler le fonctionnement du BDE ADIIL afin d’organiser une journée culturelle à Paris pour 57 participants (étudiants et enseignants).',
        ],
      },
      {
        heading: 'Organisation d’équipe et planification',
        paragraphs: [
          'La gestion du projet s’est appuyée sur une cartographie des compétences pour répartir les membres dans les différents pôles. Le pilotage et l’ordonnancement ont été réalisés à l’aide des outils suivants :',
        ],
        bullets: [
          'Suivi de l’avancement par matrices d’Eisenhower et réunions de synchronisation toutes les 1h30.',
          'Modélisation des dépendances et du planning via tableaux d’antériorité, diagrammes de GANTT et réseaux PERT.',
        ],
      },
      {
        heading: 'Gestion financière, logistique et analyse des risques',
        paragraphs: [],
        bullets: [
          'Budget et logistique : élaboration d’un budget prévisionnel équilibré (3 028 € de produits pour 2 450 € de charges), planification d’actions de financement BDE, démarchage de transporteurs, rédaction du règlement intérieur et conception de l’itinéraire détaillé en 13 étapes.',
          'Étude des risques : réalisation d’une analyse complète combinant cadrage QQOQCP, diagramme d’Ishikawa et grille AMDEC avec calcul des criticités initiales et finales après actions correctives.',
        ],
      },
      {
        heading: 'Bilan',
        paragraphs: [
          'Ce projet m’a permis de mettre en pratique les méthodes et outils de gestion de projet, la planification financière et l’analyse des risques au sein d’une équipe de 13 personnes.',
        ],
      },
    ],
  },
  {
    id: 'eyes-on-you',
    category: 'projets-tech',
    date: 'En cours',
    inProgress: true,
    title: 'Eyes on You',
    subtitle: 'Projet en réalité virtuelle actuellement en cours de développement.',
    tags: ['C#', 'Unity', 'VR', 'Blender'],
    sections: [],
  },
  {
    id: 'stage-mailsigner-v3',
    category: 'stage',
    date: 'Avril – Juillet 2026 · Stage 2e année (THEM-IS, Nancy)',
    title: 'Mailsigner v3 — Gestion centralisée des signatures Outlook 365',
    subtitle:
      'Stage de 12 semaines chez THEM-IS : conception et développement d’un complément Outlook moderne couplé à un backend Node.js, Microsoft Graph et Entra ID.',
    tags: ['Office.js', 'Node.js / Express', 'Microsoft Graph', 'Entra ID', 'MariaDB', 'Linux'],
    pdfs: [
      {
        label: 'Rapport de stage (PDF)',
        url: '/projects/mailsigner-v3/rapport-stage-mailsigner-v3.pdf',
      }
    ],
    sections: [
      {
        heading: 'Contexte et périmètre du stage',
        paragraphs: [
          'Réalisé au sein de l’entreprise THEM-IS à Nancy sur une durée de 12 semaines, ce stage portait sur la refonte de Mailsigner, un outil de gestion centralisée des signatures e-mail sous Microsoft 365 destiné à environ 11 000 collaborateurs.',
          'L’objectif principal était de remplacer le déploiement lourd sur les postes clients par une architecture web moderne reposant sur un complément Office.js et les API Microsoft Graph, sans installation locale requise.',
          'Note sur les livrables : le rapport de stage au format PDF disponible ci-dessus a été rédigé à l’issue des 8 premières semaines afin de respecter les délais de remise au jury. La présentation ci-dessous s’appuie également sur la documentation technique finale (README) rédigée au terme des 12 semaines, reflétant une version plus aboutie de la solution.',
        ],
      },
      {
        heading: 'Architecture technique globale',
        paragraphs: [
          'La solution repose sur une architecture découplée en trois ensembles communiquant de manière sécurisée :',
        ],
        bullets: [
          'Poste utilisateur et Microsoft 365 : le complément Outlook (Office.js), déployé depuis le tenant Microsoft 365 de l’organisation, interroge le serveur Mailsigner et s’appuie sur les Exchange Roaming Settings de l’utilisateur.',
          'Serveur Mailsigner (THEM-IS) : un backend Node.js / Express expose les routes /api/checkIfUpToDate et /api/getSignature, relié à une base de données MariaDB ainsi qu’aux modèles HTML et ressources graphiques.',
          'Microsoft Graph et Entra ID : le serveur s’authentifie par certificat auprès du tenant client pour lire les profils utilisateurs et leurs paramètres de signature.',
        ],
        images: [
          {
            src: '/projects/mailsigner-v3/README_UML.png',
            caption:
              'Architecture générale de Mailsigner v3 : interactions entre le complément Outlook, le serveur Node.js/MariaDB et Microsoft Graph / Entra ID',
          },
        ],
      },
      {
        heading: 'Intégration Microsoft Entra ID et Graph API',
        paragraphs: [
          'Le pilotage des signatures est entièrement centralisé dans l’annuaire Microsoft Entra ID (Azure AD) du client, évitant toute interface d’administration tierce à maintenir.',
          'L’application enregistrée sur le tenant utilise deux permissions d’application Microsoft Graph approuvées par l’administrateur : User.Read.All (lecture des informations de profil) et CustomSecAttributeAssignment.Read.All (lecture des attributs personnalisés).',
          'Trois Custom Security Attributes (jeu d’attributs Mailsigner) permettent de paramétrer finement le comportement par utilisateur :',
        ],
        bullets: [
          'Mailsigner.Template : identifiant du modèle de signature HTML associé à l’utilisateur (ex. _DEFAULT).',
          'Mailsigner.RefreshTTL : durée de validité en minutes (ex. 1440) avant vérification d’un changement auprès d’Entra ID.',
          'Mailsigner.RecreateOnSend : booléen déterminant si la signature doit être régénérée automatiquement au moment de l’envoi d’un mail.',
        ],
        images: [
          {
            src: '/projects/mailsigner-v3/README_Permissions.png',
            caption:
              'Permissions API Microsoft Graph accordées sur le tenant Entra ID (CustomSecAttributeAssignment.Read.All et User.Read.All)',
          },
          {
            src: '/projects/mailsigner-v3/README_CSA.png',
            caption:
              'Configuration des Custom Security Attributes (Template, RefreshTTL, RecreateOnSend) sur un profil utilisateur Entra ID',
          },
        ],
      },
      {
        heading: 'Moteur de modèles HTML et double stratégie de cache',
        paragraphs: [
          'Lorsqu’une signature doit être générée, le backend Node.js récupère les attributs de l’utilisateur via Microsoft Graph et les injecte dynamiquement dans le gabarit HTML correspondant en remplaçant les balises dédiées ($$$ DisplayName $$$, $$$ JobTitle $$$, $$$ StreetAddress $$$, $$$ PostalCode $$$, $$$ City $$$, $$$ BusinessPhone $$$).',
          'Afin de garantir une insertion quasi instantanée dans Outlook et de limiter les requêtes vers Microsoft Graph, une double stratégie de cache avec horodatage (generatedAt) a été mise en place :',
        ],
        bullets: [
          'Cache serveur (MariaDB) : mémorise les signatures HTML générées et contrôle l’expiration du TTL avant de réinterroger Entra ID.',
          'Cache client (Exchange Roaming Settings) : stocke directement la signature dans le profil Outlook synchronisé de l’utilisateur et vérifie sa validité via /api/checkIfUpToDate.',
        ],
        images: [
          {
            src: '/projects/mailsigner-v3/README_Signature.png',
            caption:
              'Exemple de modèle de signature HTML avec variables dynamiques avant injection des données Entra ID',
          },
        ],
      },
      {
        heading: 'Déploiement du complément Outlook et industrialisation Linux',
        paragraphs: [
          'Le déploiement côté utilisateurs s’effectue sans installation lourde grâce au manifeste XML du complément Outlook, déployable à l’échelle du tenant par l’administrateur Microsoft 365 ou chargeable manuellement via les compléments personnalisés Outlook lors des phases de test.',
          'Côté infrastructure, le backend est conçu pour une exploitation multi-instances sous Linux : chaque organisation cliente dispose de sa propre configuration isolée (.env, certificats, templates) pilotée par un service systemd dédié.',
        ],
        images: [
          {
            src: '/projects/mailsigner-v3/README_Sideload.png',
            caption:
              'Interface Outlook de gestion des compléments personnalisés permettant le chargement du manifeste de l’add-in',
          },
        ],
      },
      {
        heading: 'Bilan et compétences mobilisées',
        paragraphs: [
          'Ces 12 semaines chez THEM-IS m’ont permis de concevoir et mener jusqu’au déploiement une solution logicielle complète en environnement professionnel, en alliant développement full-stack (Office.js, Node.js, MariaDB), sécurité des accès cloud (Entra ID, certificats, Microsoft Graph) et administration Linux.',
        ],
      },
    ],
  },
  {
    id: 'ecri-plus',
    category: 'projets-comm',
    date: '2025',
    title: 'Niveau Écri+',
    subtitle: 'Évaluation de mon niveau d’expression écrite en français.',
    tags: ['Communication écrite', 'Orthographe', 'Écri+'],
    coverImage: '/projects/comm/ecri-plus.png',
    featuredImage: {
      src: '/projects/comm/ecri-plus.png',
      caption: 'Capture d’écran de mes résultats sur la plateforme Écri+',
    },
    sections: [
      {
        heading: 'Présentation',
        paragraphs: [
          'Évaluation de mes compétences en expression écrite réalisée sur la plateforme Écri+, dont le détail des résultats est présenté sur la capture ci-dessus.',
        ],
      },
    ],
  },
  {
    id: 'synthese-analyse-personnelle',
    category: 'projets-comm',
    date: '2025',
    title: 'Synthèse d’analyse personnelle',
    subtitle: 'Travail d’étude sur moi-même autour du Trèfle Chanceux, des moteurs de motivation et du profil DISC.',
    tags: ['Connaissance de soi', 'DISC', 'Trèfle Chanceux', 'Motivation'],
    coverImage: '/projects/comm/synthese-analyse-personnelle.png',
    featuredImage: {
      src: '/projects/comm/synthese-analyse-personnelle.png',
      caption: 'Schéma de synthèse : Trèfle Chanceux, Moteurs de motivation et DISC',
    },
    sections: [
      {
        heading: 'Démarche et axes d’étude',
        paragraphs: [
          'Ce schéma synthétise un travail d’introspection et d’analyse personnelle articulé autour de trois outils complémentaires :',
        ],
        bullets: [
          'Le Trèfle Chanceux : identification de mes compétences, centres d’intérêt et environnement professionnel recherché.',
          'Les moteurs de motivation : mise en évidence des facteurs qui stimulent mon engagement et mon implication.',
          'Le modèle DISC : analyse de mon style comportemental et de ma manière d’interagir avec les autres.',
        ],
      },
    ],
  },
  {
    id: 'abecedaire-entreprise',
    category: 'projets-comm',
    date: '2025',
    title: 'Abécédaire de l’entreprise — Adaptation musicale',
    subtitle: 'Les bonnes pratiques en entreprise mises en chanson sur l’instrumentale de « La mauvaise réputation » de Georges Brassens.',
    coverImage: '/projects/comm/Abécédaire-Entreprise.png',
    tags: ['Communication', 'Créativité', 'Culture d’entreprise', 'Musique'],
    youtubeId: '64zSoz6J9rc',
    sections: [
      {
        heading: 'Consigne et concept',
        paragraphs: [
          'L’exercice consistait à concevoir un abécédaire dans lequel chaque lettre de l’alphabet représente une bonne pratique en entreprise, avec une totale liberté sur le choix du support afin de proposer un rendu original.',
        ],
      },
      {
        heading: 'Réalisation musicale',
        paragraphs: [
          'J’ai choisi de traiter ce sujet sous forme musicale en reprenant l’instrumentale de « La mauvaise réputation » de Georges Brassens et en écrivant mes propres paroles pour parcourir l’ensemble de l’alphabet.',
        ],
      },
    ],
  },
  {
    id: 'debat-banquier-entrepreneur',
    category: 'projets-comm',
    date: '2025',
    title: 'Débat d’idées — Banquier et Entrepreneur',
    subtitle: 'Mise en situation argumentée autour du financement d’un projet de création d’entreprise.',
    coverImage: '/projects/comm/MiniatureCom.png',
    tags: ['Expression orale', 'Argumentation', 'Débat d’idées', 'Jeu de rôle'],
    youtubeId: 'S6h3I_qI32c',
    sections: [
      {
        heading: 'Sujet et objectif',
        paragraphs: [
          'Réalisé pour travailler la maîtrise du débat d’idées à l’oral, cet exercice reposait sur le scénario suivant : « Fraîchement diplômé, vous allez chez votre banquier et vous cherchez à le convaincre de financer votre projet d’entreprise. L’un de vous joue l’entrepreneur et l’autre le banquier. Chacun devant argumenter et contre-argumenter ».',
        ],
      },
      {
        heading: 'Déroulement de l’échange',
        paragraphs: [
          'Sous forme de jeu de rôle en binôme, l’échange confronte le point de vue du jeune diplômé porteur de projet et celui du banquier à travers une série d’arguments et de contre-arguments.',
        ],
      },
    ],
  },
  {
    id: 'casino-de-luigi',
    category: 'projets-perso',
    date: '2026',
    title: 'Luigi’s Casino — Picture Poker multijoueur sur Android',
    subtitle:
      'Jeu de cartes multijoueur en ligne développé en Kotlin avec Firebase, inspiré du mini-jeu Picture Poker de Super Mario 64 DS.',
    coverImage: '/projects/casino-de-luigi/accueil.jpg',
    tags: ['Kotlin', 'Android Studio', 'Firebase Firestore', 'Temps réel', 'Animations'],
    repoUrl: 'https://github.com/TomG2253/Luigis-Casino',
    liveUrl: 'https://drive.google.com/drive/folders/11iKm2D_dPu0VIEiF24zw7nkv2ujCo57e',
    liveLabel: 'Télécharger l’APK (Google Drive)',
    sections: [
      {
        heading: 'Concept et règles du jeu',
        paragraphs: [
          'Initié dans le cadre de la ressource R4.A.11 (Développement pour applications mobiles) puis approfondi en projet personnel, Luigi’s Casino est un jeu de cartes Android en ligne pour deux joueurs développé en Kotlin.',
          'Chaque joueur démarre avec 10 pièces et doit ruiner son adversaire. Le gameplay mêle le bluff d’un poker simplifié — avec six symboles de l’univers Mario (Nuage, Champignon, Fleur, Luigi, Mario, Étoile) — et une mécanique de prise de risque : plus un joueur conserve de cartes face cachée, plus son multiplicateur de gains augmente.',
        ],
        images: [
          {
            src: '/projects/casino-de-luigi/accueil.jpg',
            caption: 'Écran d’accueil de Luigi’s Casino Picture Poker sur Android',
          },
        ],
      },
      {
        heading: 'Architecture Android et synchronisation Firebase',
        paragraphs: [
          'L’application s’articule autour de deux activités distinctes synchronisées en temps réel via Cloud Firestore :',
        ],
        bullets: [
          'Matchmaking (LobbyActivity) : génération d’un code de salon unique à 5 chiffres vérifié sur Firestore, attribution d’un identifiant UUID par joueur, gestion des doublons de pseudos et transfert automatique du rôle d’hôte en cas de départ.',
          'Partie temps réel (GameActivity) : toute la session repose sur un document Firestore unique écouté via un SnapshotListener et piloté par une machine à états (READY, BETTING, PREP, SHOWDOWN, ENDED).',
          'Autorité de l’hôte : seul le joueur hôte mélange le paquet, distribue les cartes et résout les manches (resolveRound) afin d’éviter tout conflit d’écriture entre les deux appareils.',
        ],
      },
      {
        heading: 'Déroulement d’une manche et système de gains',
        paragraphs: [
          'Chaque manche se déroule en plusieurs étapes rythmées par des comptes à rebours automatiques (30 s pour les mises, 60 s pour la préparation) :',
        ],
        bullets: [
          'Mises et distribution : les joueurs choisissent tour à tour un pourcentage de leurs pièces dans des bornes évolutives avant de recevoir 5 cartes.',
          'Phase de préparation (PREP) : à tour de rôle, chaque joueur peut sélectionner ses cartes, en révéler certaines à l’adversaire ou en échanger une fois contre de nouvelles cartes du deck.',
          'Showdown et calcul des gains : les mains sont évaluées et comparées (evaluateHand / compareHands). Le gain final combine la mise, le multiplicateur de la combinaison (de x1 pour une carte haute jusqu’à x16 pour cinq symboles identiques) et le bonus de cartes restées cachées (jusqu’à x3).',
        ],
        images: [
          {
            src: '/projects/casino-de-luigi/prep.jpg',
            caption: 'Phase de préparation (PREP) : sélection des cartes à révéler ou échanger avant la fin du minuteur',
          },
          {
            src: '/projects/casino-de-luigi/showdown.jpg',
            caption: 'Phase de révélation (SHOWDOWN) : comparaison des combinaisons et résolution de la manche',
          },
        ],
      },
      {
        heading: 'Animations programmatiques et robustesse',
        paragraphs: [
          'L’ensemble des animations est réalisé directement en code Kotlin via ViewPropertyAnimator (sans fichiers XML) : élévation verticale des cartes sélectionnées, retournement simulé par mise à l’échelle horizontale (scaleX) avec changement de visuel à mi-course, et vues fantômes volant depuis le deck avec un décalage de 120 ms par carte.',
          'Côté stabilité, une déconnexion en cours de partie notifie immédiatement l’adversaire via Firestore (playerLeft), tandis que le cycle de vie Android (onDestroy) libère systématiquement les timers et listeners pour éviter toute fuite mémoire.',
        ],
      },
    ],
  },
  {
    id: 'jdr-manager',
    category: 'projets-perso',
    date: '2026',
    title: 'JDR Manager — Application web de gestion de parties de jeu de rôle',
    subtitle:
      'Application web temps réel développée en React et Firebase pour accompagner le Maître du Jeu et les joueurs durant leurs campagnes.',
    tags: ['React', 'Firebase', 'Firestore', 'JavaScript', 'GitHub Pages'],
    repoUrl: 'https://github.com/TomG2253/jdr-manager',
    liveUrl: 'https://tomg2253.github.io/jdr-manager/',
    sections: [
      {
        heading: 'Présentation et accès de test',
        paragraphs: [
          'JDR Manager est une application web conçue pour centraliser la préparation et le suivi en direct des sessions de jeu de rôle sur table.',
          'Deux comptes de démonstration sont disponibles directement sur l’application en ligne pour tester les différentes interfaces :',
        ],
        bullets: [
          'Compte Joueur (PJ) — Identifiant : PJ / Mot de passe : PJ',
          'Compte Maître du Jeu (MJ) — Identifiant : MJ / Mot de passe : MJ',
        ],
      },
      {
        heading: 'Architecture et gestion des rôles (Firebase)',
        paragraphs: [
          'L’application s’appuie sur Cloud Firestore avec une modélisation hiérarchique reliant les utilisateurs (Administrateur, MJ, PJ), les campagnes et les personnages, protégée par des règles de sécurité granulaires selon le rôle.',
          'Elle intègre une authentification Firebase (avec double instance permettant aux administrateurs de gérer les comptes sans être déconnectés) ainsi qu’une vue spectateur en lecture seule accessible via un code dédié.',
        ],
      },
      {
        heading: 'Modules et synchronisation en temps réel',
        paragraphs: [
          'Les données de partie sont synchronisées instantanément entre tous les participants grâce aux écouteurs temps réel (onSnapshot) de Firestore, avec une interface responsive adaptée au mobile :',
        ],
        bullets: [
          'Gestion des fiches personnages et organisation des groupes de joueurs.',
          'Système d’inventaire sous forme de grille tactique.',
          'Banque de PNJ, suivi des combats et gestion des cartes (Maps).',
        ],
      },
    ],
  },
  {
    id: 'codenames-bot',
    category: 'projets-perso',
    date: '2026',
    title: 'Codenames-Bot — Bot autonome multi-rôles pour Codenames',
    subtitle:
      'Assistant automatisé en Python pilotant un navigateur via Playwright et l’API Groq pour jouer aux quatre rôles du jeu Codenames.',
    tags: ['Python', 'Playwright', 'Groq API', 'LLM', 'Automatisation'],
    repoUrl: 'https://github.com/TomG2253/codenames-bot',
    sections: [
      {
        heading: 'Présentation et fonctionnement',
        paragraphs: [
          'Piloté par le script codenames_bot.py, ce bot autonome est conçu pour incarner l’ensemble des quatre rôles d’une partie de Codenames en ligne : Maître-Espion Rouge (SR), Maître-Espion Bleu (SB), Agent Rouge (OR) et Agent Bleu (OB).',
          'Il automatise les interactions sur l’interface web via Playwright et s’appuie sur l’API Groq (modèle gpt-oss-120b) pour analyser le plateau et prendre ses décisions.',
        ],
      },
      {
        heading: 'Stratégie de jeu et automatisation',
        paragraphs: [
          'Le bot gère de manière autonome le déroulement complet d’un tour tout en adaptant ses choix au contexte de la partie :',
        ],
        bullets: [
          'Réflexion stratégique tour par tour via l’analyse du Game Log pour évaluer la réussite des indices et ajuster la stratégie.',
          'Gestion des indices adverses, stratégie offensive adaptative selon le score et mode « tout pour le tout » en fin de partie.',
          'Protection stricte contre la carte Assassin lors de la génération des indices comme lors de la sélection des mots.',
          'Automatisation de la saisie des indices, du clic sur les cartes avec vérification dans le Game Log et de la validation de fin de tour.',
        ],
      },
      {
        heading: 'Configuration et modes de lancement',
        paragraphs: [
          'Le projet repose sur Python et Playwright avec le paramétrage de la clé API Groq via un fichier .env. Un lanceur dédié permet d’exécuter plusieurs bots simultanément selon trois modes : interactif, avec room pré-remplie ou lancement direct.',
        ],
      },
    ],
  },
  {
    id: 'amv-in-honour-of-the-blade',
    category: 'projets-perso',
    date: '2025',
    title: 'AMV — In Honour of the Blade',
    subtitle:
      'Montage vidéo musical dynamique réunissant entre 50 et 60 animes sur « Blacksmith, Blacksmith (D&D Folk Song) ».',
    coverImage: '/projects/AMV/cover.jpg',
    tags: ['Adobe Premiere Pro', 'Montage vidéo', 'AMV', 'Rythme & Synchronisation'],
    youtubeId: 'NysRcm8AC-Q',
    sections: [
      {
        heading: 'Présentation du montage',
        paragraphs: [
          'Projet personnel de montage vidéo dynamique réalisé sous Adobe Premiere Pro sous la forme d’un anime mix rassemblant entre 50 et 60 animes différents.',
          'L’ensemble du montage et des transitions est synchronisé sur la musique « Blacksmith, Blacksmith (D&D Folk Song) » de Chase Noseworthy | The Bardic Hearth.',
        ],
      },
    ],
  },
  {
    id: 'chanson-fin-annee-but-info',
    category: 'chant-choral',
    date: '2025',
    title: 'Chanson de fin d’année du BUT Informatique',
    subtitle:
      'Reprise avec paroles personnalisées de « Les Champs-Élysées » de Joe Dassin pour la fin de la 2ème année.',
    coverImage: '/projects/chorale/chanson-fin-annee-but-info.jpg',
    tags: ['Chant', 'Paroles personnalisées', 'Musique', 'BUT Informatique'],
    youtubeId: 'SEFmguhklZ0',
    sections: [
      {
        heading: 'Présentation du projet',
        paragraphs: [
          'Réalisée à l’occasion de la fin de la deuxième année du BUT Informatique, cette reprise détourne l’air de « Les Champs-Élysées » de Joe Dassin avec des paroles personnalisées.',
        ],
      },
      {
        heading: 'Crédits et musiciens',
        paragraphs: [],
        bullets: [
          'Piano : Sami Hajadi',
          'Trompette : Alexandre Tricot',
          'Accordéon : Yanis Faraux',
          'Guitare : Maxence Lissonet',
          'Voix : Tom Gaudin',
        ],
      },
    ],
  },
  {
    id: 'demo-evening-rise',
    category: 'chant-choral',
    date: '2025',
    title: 'Démo — Evening Rise (Montage polyphonique à 5 voix)',
    subtitle:
      'Enregistrement et montage vocal polyphonique dans lequel j’interprète les cinq voix.',
    coverImage: '/projects/chorale/demo-evening-rise.jpg',
    tags: ['Chant choral', 'Polyphonie', '5 voix', 'Montage'],
    youtubeId: 'jup1eCCoJ-M',
    sections: [
      {
        heading: 'Présentation',
        paragraphs: [
          'Montage polyphonique autour du chant « Evening Rise », dans lequel j’ai enregistré et assemblé moi-même chacune des cinq voix pour construire l’ensemble de l’harmonie.',
        ],
      },
    ],
  },
  {
    id: 'summer-camp-2026-urban-session',
    category: 'chant-choral',
    date: 'Août 2026',
    title: 'Summer Camp Choral 2026 — Urban Choral Session',
    subtitle:
      'Restitution du premier Summer Camp Choral organisé par l’association nationale À Cœur Joie.',
    tags: ['À Cœur Joie', 'Chant choral', 'Urban Choral Session', 'Summer Camp 2026'],
    youtubeId: 'dzdumPSywgU',
    coverImage: '/projects/chorale/summer-camp-2026.jpg',
    sections: [
      {
        heading: 'Contexte de l’événement',
        paragraphs: [
          'Du 27 au 30 août 2026, 51 jeunes de 19 à 31 ans ont participé au premier Summer Camp Choral organisé par l’association nationale À Cœur Joie.',
          'Les participants étaient répartis dans deux ateliers :',
        ],
        bullets: [
          'Healing Voices, dirigé par Zana Zaganjori.',
          'Urban Choral Session, dirigé par Tanguy Bouvet et accompagné aux percussions par Tom Plantard.',
        ],
      },
      {
        heading: 'Repère dans la vidéo',
        paragraphs: [
          'La vidéo présente successivement les deux ateliers de l’événement. Je fais partie du deuxième atelier (Urban Choral Session), qui intervient à partir de 17:12 dans la vidéo.',
        ],
      },
    ],
  },
  {
    id: 'choralies-2025-nordic-stage',
    category: 'chant-choral',
    date: '2025',
    title: 'Choralies 2025 — Atelier Nordic Stage',
    subtitle:
      'Participation à l’atelier jeunes « Nordic Stage » lors des Choralies 2025.',
    coverImage: '/projects/chorale/choralies-2025.jpg',
    tags: ['Choralies 2025', 'Chant choral', 'Nordic Stage'],
    youtubeId: 'oOZCcSL4U6c',
    sections: [
      {
        heading: 'Présentation de l’atelier',
        paragraphs: [
          'Dans le cadre des Choralies 2025, j’ai pris part à « Nordic Stage », un atelier réunissant des jeunes de 16 à 30 ans sous la direction de la chanteuse danoise Astrid Vang Pedersen.',
        ],
      },
    ],
  },
];