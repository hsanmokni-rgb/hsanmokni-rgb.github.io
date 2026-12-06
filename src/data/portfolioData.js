export const PROFILE = {
  firstName: 'Hsan',
  fullName: 'Hsan Mokni',
  badge: 'Élève-Ingénieur Électrique & Automatique · Polytechnique Sousse',
  location: 'Sousse, Tunisie',
  phone: '+216 92 478 381',
  email: 'Hsan.mokni@polytechnicien.com',
  summary:
    "Élève-ingénieur en génie électrique et automatique à Polytechnique Sousse, avec un intérêt pour l'automatisation industrielle, les entraînements électriques et l'IoT. Formation complétée en modélisation Simulink, automatismes TIA Portal et systèmes embarqués.",
  rotatingRoles: [
    'Ingénieur Automaticien',
    'Développeur Embarqué & IoT',
    'Spécialiste Énergie Solaire',
  ],
  certificatesTitle:
    'Formations MathWorks complétées : MATLAB, Simulink, Control Design, Simscape et Stateflow Onramps.',
  certificates: [
    {
      name: 'MATLAB Onramp',
      detail: 'Environnement, commandes et manipulation de données · 100 %',
      level: 'Débutant à intermédiaire',
    },
    {
      name: 'Simulink Onramp',
      detail: 'Modélisation et simulation de systèmes par blocs · 100 %',
      level: 'Débutant à intermédiaire',
    },
    {
      name: 'Control Design Onramp with Simulink',
      detail: 'Initiation à la conception de commandes dans Simulink · 100 %',
      level: 'Initiation',
    },
    {
      name: 'Simscape Onramp',
      detail: 'Modélisation de systèmes physiques multiphysiques · 100 %',
      level: 'Initiation',
    },
    {
      name: 'Stateflow Onramp',
      detail: 'Modélisation de comportements logiques et séquentiels · 100 %',
      level: 'Initiation',
    },
  ],
  skills: [
    { name: 'TIA Portal & Factory I/O', category: 'Automatisme & Tri' },
    { name: 'VFD & Moteur Asynchrone', category: 'Entraînements' },
    { name: 'ESP32, Firebase & MySQL', category: 'Smart Energy IoT' },
    { name: 'Bus CAN & Embarqué', category: 'Automobile / Aéro' },
    { name: 'ROS 2 Humble & Gazebo', category: 'Robotique mobile' },
    { name: 'LabVIEW', category: 'Instrumentation virtuelle' },
    { name: 'MATLAB & Simulink', category: '5 Onramps MathWorks' },
    { name: 'Altium Designer & EPLAN', category: 'PCB & Schématique' },
    { name: 'Android Studio, Python & Java', category: 'Web, Mobile & Data' },
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'Niveau avancé (préparation certif.)' },
    { name: 'Anglais', level: 'Technique & Business (préparation certif.)' },
    { name: 'Allemand', level: 'Notions (A1/A2 en formation)' },
  ],
  interests: ['Engagement associatif (PCS)', 'Lecture', 'Football', 'Basketball', 'Tennis'],
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Accueil', type: 'section' },
  { id: 'automatisme', label: 'Automatisme & PLC', type: 'door' },
  { id: 'solaire', label: 'Énergie Solaire', type: 'door' },
  { id: 'iot', label: 'IoT & Robotique', type: 'door' },
  { id: 'conception', label: 'Conception & CAO', type: 'door' },
  { id: 'story', label: 'Mon Parcours', type: 'section' },
  { id: 'contact', label: 'Contact', type: 'section' },
];

export const DOORS = [
  {
    id: 'automatisme',
    title: 'Automatisme & PLC',
    plaqueTitle: 'Automatisme & PLC',
    subtitle:
      'TIA Portal, communication PLC–Serveur Web, Factory I/O, variateurs VFD & Maintenance 4.0',
    color: '#1D5FD6',
    colorDark: '#164BB0',
    colorDeep: '#0F357E',
    glowColor: 'rgba(255, 226, 138, 0.7)',
    accentHex: '#FFE28A',
    projects: [
      {
        id: 'plc-webserver-iot',
        title: 'Application IoT : Communication PLC vers Serveur Web',
        context: 'TIA Portal · Systèmes industriels connectés',
        description:
          "Intégration d'un automate programmable dans une architecture IoT permettant l'échange de données entre le PLC et un serveur Web pour le pilotage à distance des systèmes connectés.",
        tags: ['TIA Portal', 'PLC–Serveur Web', 'IoT Industriel', 'Pilotage connecté'],
        mockupType: 'plc-hmi',
        mockupData: {
          header: 'PLC_WEB · GATEWAY IOT',
          status: 'SERVEUR CONNECTÉ',
          metrics: [
            { label: 'Liaison PLC', value: 'Établie' },
            { label: 'Échange Web', value: 'Temps réel' },
            { label: 'Variables', value: 'Pilotage OK' },
          ],
          bars: [74, 82, 88, 91, 95, 98],
        },
      },
      {
        id: 'factoryio-tri-couleur',
        title: 'Système de Tri par Couleur — TIA Portal & Factory I/O',
        context: 'Projet semestriel · Simulation 3D industrielle',
        description:
          "Conception et programmation sous TIA Portal d'une ligne automatisée de tri de pièces par couleur, testée et validée en environnement 3D temps réel sous Factory I/O.",
        tags: ['TIA Portal', 'Factory I/O', 'Tri par couleur', 'Grafcet / Ladder'],
        mockupType: 'factory-io',
        mockupData: {
          header: 'FACTORY_IO · TRI_COULEUR',
          status: 'CELLULE ACTIVE',
          metrics: [
            { label: 'Détection', value: 'Capteur RGB' },
            { label: 'Convoyeur', value: 'Auto-Tri' },
            { label: 'Simulation', value: 'TIA + 3D' },
          ],
          bars: [70, 79, 86, 90, 94, 97],
        },
      },
      {
        id: 'mas-vfd-drive',
        title: 'Pilotage d’un Entraînement MAS via Variateur VFD',
        context: 'Entraînements électriques · Moteur asynchrone',
        description:
          "Mise en œuvre du pilotage d'un moteur asynchrone triphasé (MAS) à vitesse variable via un variateur de fréquence (VFD) sous environnement TIA Portal.",
        tags: ['VFD', 'Moteur Asynchrone (MAS)', 'TIA Portal', 'Vitesse variable'],
        mockupType: 'vfd-drive',
        mockupData: {
          header: 'VFD_DRIVE · MOTEUR MAS',
          status: 'CONSIGNE STABLE',
          metrics: [
            { label: 'Fréquence', value: '50.0 Hz' },
            { label: 'Vitesse', value: '1,450 tr/m' },
            { label: 'Démarrage', value: 'Rampe douce' },
          ],
          bars: [48, 66, 84, 92, 92, 92],
        },
      },
      {
        id: 'maintenance-40-rose-blanche',
        title: 'Automate HMI & Maintenance 4.0 (Moto-Ventilateur)',
        context: 'Stage Rose Blanche 2026 & Étude de cas Maintenance 4.0',
        description:
          "Programmation automate, interfaces HMI et maintenance des machines chez Rose Blanche ; étude de cas Maintenance 4.0 en équipe de 6 (binômes) sur un moto-ventilateur d'extraction industrielle.",
        tags: ['Maintenance 4.0', 'Moto-ventilateur', 'HMI', 'Rose Blanche'],
        mockupType: 'maintenance',
        mockupData: {
          header: 'MAINT_4.0 · EXTRACTION',
          status: 'SURVEILLANCE OK',
          metrics: [
            { label: 'Équipement', value: 'Moto-ventilateur' },
            { label: 'Travail équipe', value: 'Binôme / 6' },
            { label: 'Livrable', value: 'Portfolio 4.0' },
          ],
          bars: [68, 76, 84, 90, 95, 99],
        },
      },
    ],
  },
  {
    id: 'solaire',
    title: 'Énergie Solaire & PV',
    plaqueTitle: 'Énergie Solaire',
    subtitle:
      'Smart Energy (ESP32, Firebase, MySQL), systèmes photovoltaïques & autonomie DC',
    color: '#1F2229',
    colorDark: '#17191F',
    colorDeep: '#0E1014',
    glowColor: 'rgba(255, 226, 138, 0.7)',
    accentHex: '#FFE28A',
    projects: [
      {
        id: 'smart-energy-dc',
        title: 'Smart Energy : Supervision Temps Réel Charge DC',
        context: 'IoT Énergétique · ESP32, Firebase, MySQL & App Web',
        description:
          "Réalisation d'une application Web connectée à une carte ESP32, Firebase et MySQL pour lire et superviser en temps réel les données électriques d'une charge DC.",
        tags: ['ESP32', 'Firebase', 'MySQL', 'Application Web', 'Smart Energy'],
        mockupType: 'solar-grid',
        mockupData: {
          header: 'SMART_ENERGY · CHARGE DC',
          status: 'DONNÉES LIVE',
          metrics: [
            { label: 'Acquisition', value: 'ESP32' },
            { label: 'Base Cloud', value: 'Firebase' },
            { label: 'Stockage SQL', value: 'MySQL Web' },
          ],
          bars: [64, 73, 81, 88, 92, 96],
        },
      },
      {
        id: 'nettoyage-pv',
        title: 'Nettoyage Automatisé Panneau PV',
        context: 'Mini-projet d’ingénierie · 2026',
        description:
          "Conception d'un système automatisé de nettoyage des panneaux photovoltaïques permettant de limiter les pertes dues à l'empoussièrement et d'améliorer la production.",
        tags: ['Photovoltaïque', 'Automatisation', 'Actionneurs', 'Rendement'],
        mockupType: 'solar-clean',
        mockupData: {
          header: 'PV_CLEAN · CONTRÔLEUR',
          status: 'CYCLE ACTIF',
          metrics: [
            { label: 'Gain rendement', value: '+18.5%' },
            { label: 'Propreté', value: '97%' },
            { label: 'Mode', value: 'Automatique' },
          ],
          bars: [72, 74, 79, 88, 94, 97],
        },
      },
      {
        id: 'chaise-pv',
        title: 'Chaise Équipée Panneau Solaire',
        context: 'Mini-projet · 2025',
        description:
          "Réalisation d'un prototype fonctionnel de chaise autonome dotée d'un panneau photovoltaïque intégré, avec gestion de charge et alimentation embarquée pour usages extérieurs.",
        tags: ['Prototype', 'Énergie Renouvelable', 'Gestion Charge', 'Électronique'],
        mockupType: 'solar-chair',
        mockupData: {
          header: 'SOLAR_SEAT · BATTERIE',
          status: 'CHARGE SOLAIRE',
          metrics: [
            { label: 'Batterie', value: '88%' },
            { label: 'Apport PV', value: '48 W' },
            { label: 'Sortie USB', value: '5V / 2.4A' },
          ],
          bars: [54, 62, 70, 77, 83, 88],
        },
      },
      {
        id: 'cap-sud-pv',
        title: 'Installations Photovoltaïques',
        context: 'Stage PFE Licence — STE CAP SUD TUNISIE · Fév–Mai 2024',
        description:
          "Participation active à l'installation et à la réalisation d'installations photovoltaïques sur site dans le respect des normes électriques.",
        tags: ['Installations PV', 'Câblage DC/AC', 'Terrain', 'Énergie Solaire'],
        mockupType: 'solar-grid',
        mockupData: {
          header: 'CAP_SUD · SITE PV',
          status: 'INSTALLATION OK',
          metrics: [
            { label: 'Période', value: 'Fév–Mai 2024' },
            { label: 'Domaine', value: 'Solaire PV' },
            { label: 'Statut', value: 'Réalisé' },
          ],
          bars: [60, 75, 92, 95, 89, 76],
        },
      },
    ],
  },
  {
    id: 'iot',
    title: 'IoT, Embarqué & Robotique',
    plaqueTitle: 'IoT & Robotique',
    subtitle:
      'Robotique mobile ROS 2, bus CAN automobile/aérospatial, ESP32 & application mobile Android',
    color: '#76C8A0',
    colorDark: '#5CAE86',
    colorDeep: '#3E8261',
    glowColor: 'rgba(255, 226, 138, 0.7)',
    accentHex: '#FFE28A',
    projects: [
      {
        id: 'ros2-turtlebot3',
        title: 'Robotique mobile avec ROS 2 et TurtleBot3',
        context: 'Travaux pratiques de robotique mobile · Validation par l’enseignant',
        description:
          'Réalisation des exercices pratiques sous Ubuntu 22.04 et simulation Gazebo avec TurtleBot3 Burger : communication entre nœuds via publishers, subscribers et topics (rqt_graph), téléopération, cartographie SLAM et navigation autonome avec Nav2.',
        tags: ['ROS 2 Humble', 'TurtleBot3 Burger', 'Gazebo', 'SLAM & Nav2', 'Ubuntu 22.04', 'rqt_graph'],
        mockupType: 'ros2-nav',
        mockupData: {
          header: 'ROS2_HUMBLE · TURTLEBOT3',
          status: 'NAV2 · SLAM ACTIF',
          metrics: [
            { label: 'Topics / Nœuds', value: '/cmd_vel · /scan' },
            { label: 'Cartographie', value: 'SLAM · Nav2' },
            { label: 'Outils', value: 'Gazebo · rqt_graph' },
          ],
          bars: [64, 76, 84, 91, 95, 98],
        },
      },
      {
        id: 'bus-can-embarque',
        title: 'Systèmes Embarqués Complexes — Bus CAN',
        context: 'Automobile & Aérospatial · 5EA Polytechnique Sousse',
        description:
          "Étude et mise en œuvre de l'architecture des systèmes embarqués complexes pour l'automobile et l'aérospatial, centrée sur la communication temps réel par bus CAN.",
        tags: ['Bus CAN', 'Automobile', 'Aérospatial', 'Systèmes Embarqués'],
        mockupType: 'can-bus',
        mockupData: {
          header: 'CAN_BUS · TRAME TEMPS RÉEL',
          status: 'BUS ACTIF',
          metrics: [
            { label: 'Protocole', value: 'CAN 2.0' },
            { label: 'Secteurs', value: 'Auto & Aéro' },
            { label: 'Trames', value: 'Synchronisées' },
          ],
          bars: [72, 80, 86, 90, 94, 96],
        },
      },
      {
        id: 'esp32-pv',
        title: 'Télémétrie PV à Distance ESP32',
        context: 'Projet de fin d’études · 2024',
        description:
          "Réalisation en équipe d'un système d'acquisition à distance des grandeurs électriques d'un panneau photovoltaïque via carte ESP32 et capteurs de température, tension et courant.",
        tags: ['ESP32', 'Capteurs T°/U/I', 'IoT Wi-Fi', 'Travail en équipe'],
        mockupType: 'esp32-telemetry',
        mockupData: {
          header: 'ESP32_NODE · TÉLÉMÉTRIE',
          status: 'CONNECTÉ WI-FI',
          metrics: [
            { label: 'Tension PV', value: 'Capteur U' },
            { label: 'Courant', value: 'Capteur I' },
            { label: 'Température', value: 'Capteur T°' },
          ],
          bars: [68, 74, 81, 86, 84, 89],
        },
      },
      {
        id: 'hotel-chats-android',
        title: 'Application Mobile « Hôtel des Chats » (Android Studio)',
        context: 'Notions de développement Web & Mobile · 4EA',
        description:
          "Développement d'une application mobile Android sous Android Studio dédiée à la gestion et à la réservation de séjours pour un hôtel des chats.",
        tags: ['Android Studio', 'Mobile App', 'Java / XML', 'UI Mobile'],
        mockupType: 'mobile-app',
        mockupData: {
          header: 'ANDROID · HÔTEL DES CHATS',
          status: 'APP FONCTIONNELLE',
          metrics: [
            { label: 'Plateforme', value: 'Android Studio' },
            { label: 'Type', value: 'App Réservation' },
            { label: 'Interface', value: 'Mobile UI' },
          ],
          bars: [60, 72, 80, 85, 91, 95],
        },
      },
    ],
  },
  {
    id: 'conception',
    title: 'Conception & CAO',
    plaqueTitle: 'Conception & CAO',
    subtitle:
      'Formations MathWorks (MATLAB/Simulink), CNC/CAM aéronautique, PCB Altium, EPLAN & LabVIEW',
    color: '#E67E22',
    colorDark: '#C46818',
    colorDeep: '#8E480C',
    glowColor: 'rgba(255, 226, 138, 0.7)',
    accentHex: '#FFE28A',
    projects: [
      {
        id: 'mathworks-certifications',
        title: 'Formations MathWorks : 5 Certificats Onramp',
        context: 'MathWorks Online Training · 100 % complétés',
        description:
          'Formations MathWorks complétées : MATLAB Onramp, Simulink Onramp, Control Design Onramp with Simulink, Simscape Onramp et Stateflow Onramp — bases de calcul, modélisation par blocs, systèmes physiques et logique séquentielle.',
        tags: ['MATLAB Onramp', 'Simulink', 'Control Design', 'Simscape', 'Stateflow'],
        mockupType: 'mathworks',
        mockupData: {
          header: 'MATHWORKS · 5 CERTIFICATS',
          status: '5/5 COMPLÉTÉS (100%)',
          metrics: [
            { label: 'Core', value: 'MATLAB & Simulink' },
            { label: 'Commande', value: 'Control Design' },
            { label: 'Systèmes', value: 'Simscape & Stateflow' },
          ],
          bars: [100, 100, 100, 100, 100, 100],
        },
      },
      {
        id: 'sotip-cnc',
        title: 'Programmes CAM & Usinage CNC',
        context: 'Stage technicien — SOTIP, Nexteam Group · Juillet 2025',
        description:
          "Participation à la production de pièces aéronautiques en tôle : préparation des programmes CAM, conduite des machines CNC, opérations de pliage, soudage et traitement de surface.",
        tags: ['CAM / CNC', 'Aéronautique', 'Pliage & Soudage', 'Traitement de surface'],
        mockupType: 'cnc-cam',
        mockupData: {
          header: 'NEXTEAM · OPÉRATION CNC',
          status: 'PRODUCTION AÉRO',
          metrics: [
            { label: 'Programmes', value: 'CAM / CNC' },
            { label: 'Opérations', value: 'Pliage & Soudage' },
            { label: 'Finition', value: 'Trait. surface' },
          ],
          bars: [85, 90, 92, 95, 97, 98],
        },
      },
      {
        id: 'altium-eplan-labview',
        title: 'Altium Designer, EPLAN & Instrumentation LabVIEW',
        context: 'Formation Ingénierie 3EA–5EA · Polytechnique Sousse',
        description:
          "Apprentissage et travaux pratiques en conception de circuits imprimés (PCB Altium), schémas d'armoires industrielles (EPLAN) et instrumentation virtuelle sous LabVIEW.",
        tags: ['Altium Designer', 'EPLAN', 'LabVIEW', 'Armoires électriques'],
        mockupType: 'pcb-cad',
        mockupData: {
          header: 'CAO · ALTIUM · EPLAN · LABVIEW',
          status: 'OUTILS INGÉNIERIE',
          metrics: [
            { label: 'PCB', value: 'Altium Designer' },
            { label: 'Électrique', value: 'EPLAN' },
            { label: 'Mesure', value: 'LabVIEW' },
          ],
          bars: [70, 82, 88, 92, 95, 98],
        },
      },
    ],
  },
];

export const TIMELINE = [
  {
    id: 'ing-5ea-2026',
    year: '2026',
    period: '2026 – 2027 (En cours)',
    title: '5e Année Génie Électrique et Automatique (5EA) & PFE',
    organization: 'École Polytechnique de Sousse',
    description:
      "Approfondissement en systèmes industriels connectés, robotique mobile (ROS 2 / TurtleBot3), bus CAN automobile/aérospatial, instrumentation LabVIEW, IA/Machine Learning et préparation du Stage PFE.",
    tags: ['ROS 2 Humble', 'Bus CAN', 'LabVIEW', 'Smart Grids', 'Stage PFE à venir'],
  },
  {
    id: 'rose-blanche-2026',
    year: '2026',
    period: 'Juin – Juillet 2026',
    title: 'Stage technicien — Automatisme & Maintenance',
    organization: 'Rose Blanche, Tunisie',
    description:
      "Programmation de l'automate, création des interfaces HMI, assemblage des composants et réalisation des tests fonctionnels. Participation à la maintenance et à la répartition des machines.",
    tags: ['Automate PLC', 'Interfaces HMI', 'Tests fonctionnels', 'Maintenance'],
  },
  {
    id: 'maintenance-40-2026',
    year: '2026',
    period: '2026',
    title: 'Projet Maintenance 4.0 & Mini-projet Nettoyage PV',
    organization: 'École Polytechnique de Sousse',
    description:
      "Étude de cas Maintenance 4.0 réalisée en groupe de 6 (répartition en binômes) sur un moto-ventilateur d'extraction industrielle, et mini-projet de système de nettoyage des panneaux photovoltaïques.",
    tags: ['Maintenance 4.0', 'Moto-ventilateur', 'Photovoltaïque'],
  },
  {
    id: 'sotip-2025',
    year: '2025',
    period: 'Juillet 2025',
    title: 'Stage technicien — Production Aéronautique & CNC',
    organization: 'SOTIP, Tunisie – Nexteam Group, Sousse',
    description:
      "Participation à la production de pièces aéronautiques en tôle. Préparation des programmes CAM, conduite des machines CNC, réalisation des opérations de pliage, soudage et traitement de surface.",
    tags: ['CAM', 'Machines CNC', 'Aéronautique', 'Fabrication'],
  },
  {
    id: 'projets-4ea-2025',
    year: '2025',
    period: '2025 – 2026',
    title: 'Projets 4EA : Tri TIA Portal / Factory I/O, Android Studio & PCS',
    organization: 'Polytechnique Sousse & Vie Associative',
    description:
      "Projet semestriel de tri par couleur sous TIA Portal et Factory I/O, application mobile « Hôtel des Chats » sous Android Studio, et Projet Socioculturel (PCS) de réaménagement d'une salle d'étude dans une association.",
    tags: ['TIA Portal', 'Factory I/O', 'Android Studio', 'PCS Association'],
  },
  {
    id: 'polytech-2024',
    year: '2024',
    period: 'Depuis septembre 2024',
    title: 'Cycle Ingénieur en génie électrique et automatique (3EA → 5EA)',
    organization: 'École Polytechnique de Sousse',
    description:
      "Formation d'ingénieur couvrant l'automatisme, les machines électriques, l'électronique de puissance, la régulation et les systèmes embarqués, complétée par 5 certificats MathWorks Onramp.",
    tags: ['MATLAB Onramp', 'Simulink', 'Control Design', 'Simscape', 'Stateflow'],
  },
  {
    id: 'cap-sud-2024',
    year: '2024',
    period: 'Fév – Mai 2024',
    title: 'Stage PFE Licence — Photovoltaïque & Télémétrie ESP32',
    organization: 'STE CAP SUD TUNISIE',
    description:
      "Participation à l'installation et à la réalisation d'installations photovoltaïques, et projet de fin d'études en équipe sur l'acquisition à distance des grandeurs électriques d'un panneau PV via carte ESP32.",
    tags: ['ESP32', 'Installations PV', 'Capteurs T°/U/I', 'PFE Licence'],
  },
  {
    id: 'licence-2024',
    year: '2024',
    period: '2021 – 2024',
    title: 'Licence en électronique, électrotechnique et automatique',
    organization: 'ESST Hammam Sousse',
    description:
      "Spécialité énergie électrique renouvelable : électronique analogique et numérique, électrotechnique, conversion d'énergie et systèmes photovoltaïques.",
    tags: ['Licence EEA', 'Énergie Renouvelable'],
  },
  {
    id: 'bac-2021',
    year: '2021',
    period: '2021',
    title: 'Baccalauréat technique',
    organization: 'Lycée 2 Mars 1934',
    description:
      "Obtention du baccalauréat technique avec de solides bases en sciences de l'ingénieur, mécanique et génie électrique.",
    tags: ['Bac Technique', 'Sciences de l’ingénieur'],
  },
];
