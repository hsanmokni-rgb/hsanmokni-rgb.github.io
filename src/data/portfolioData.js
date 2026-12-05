export const PROFILE = {
  firstName: 'Hsan',
  fullName: 'Hsan Mokni',
  badge: 'Élève-Ingénieur Électrique & Automatique',
  location: 'Sousse, Tunisie',
  phone: '+216 92 478 381',
  email: 'Hsan.mokni@polytechnicien.com',
  summary:
    "Étudiant en ingénierie en génie électrique et automatique, titulaire d'une licence en électronique, électrotechnique et automatique (spécialité énergie électrique renouvelable). Passionné par l'automatisation, les systèmes électriques et les procédés industriels.",
  rotatingRoles: [
    'Ingénieur Automaticien',
    'Développeur Embarqué & IoT',
    'Spécialiste Énergie Solaire',
  ],
  skills: [
    { name: 'TIA Portal', category: 'Automatisme' },
    { name: 'EPLAN', category: 'Schématique' },
    { name: 'Altium Designer', category: 'Conception PCB' },
    { name: 'MATLAB', category: 'Simulation' },
    { name: 'Arduino & ESP32', category: 'Embarqué' },
    { name: 'ROS 2 Humble', category: 'Robotique mobile' },
    { name: 'Gazebo & Nav2', category: 'Simulation SLAM' },
    { name: 'Python', category: 'Logiciel & Data' },
    { name: 'Java', category: 'Développement' },
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'Niveau avancé' },
    { name: 'Anglais', level: 'Niveau avancé' },
  ],
  interests: ['Lecture', 'Football', 'Basketball', 'Tennis'],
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
    subtitle: 'Programmation automate, supervision HMI & procédés industriels',
    color: '#2563EB',
    colorDark: '#1D4ED8',
    colorDeep: '#1E3A8A',
    glowColor: 'rgba(37, 99, 235, 0.55)',
    accentHex: '#60A5FA',
    projects: [
      {
        id: 'rose-blanche-hmi',
        title: 'Automate & Interfaces HMI',
        context: 'Stage technicien — Rose Blanche, Tunisie · Juin–Juillet 2026',
        description:
          "Programmation d'automates industriels, création d'interfaces HMI intuitives pour les opérateurs, assemblage des composants électriques et exécution complète des tests fonctionnels sur ligne.",
        tags: ['TIA Portal', 'HMI', 'Tests fonctionnels', 'Automate PLC'],
        mockupType: 'plc-hmi',
        mockupData: {
          header: 'LINE_04 · HMI SUPERVISOR',
          status: 'EN PRODUCTION',
          metrics: [
            { label: 'Cadence', value: '98.4%' },
            { label: 'Cycle PLC', value: '12 ms' },
            { label: 'Capteurs', value: '24/24 OK' },
          ],
          bars: [78, 86, 92, 88, 95, 98],
        },
      },
      {
        id: 'maintenance-indus',
        title: 'Maintenance & Répartition Machines',
        context: 'Rose Blanche, Tunisie · 2026',
        description:
          "Intervention en maintenance préventive et corrective sur équipements industriels, diagnostic de pannes électromécaniques et participation à la répartition optimale des machines.",
        tags: ['Maintenance', 'Diagnostic', 'Procédés industriels', 'Sécurité'],
        mockupType: 'maintenance',
        mockupData: {
          header: 'MAINT_SYS · DIAGNOSTIC',
          status: 'NOMINAL',
          metrics: [
            { label: 'Disponibilité', value: '99.1%' },
            { label: 'Alertes', value: '0 actives' },
            { label: 'Moteur M2', value: '42 °C' },
          ],
          bars: [65, 74, 80, 91, 94, 99],
        },
      },
      {
        id: 'matlab-control',
        title: 'Régulation & Simulation MATLAB',
        context: 'École Polytechnique de Sousse · 2024–2026',
        description:
          'Modélisation dynamique de systèmes électriques et asservissements automatiques sous MATLAB/Simulink pour valider les lois de commande avant déploiement industriel.',
        tags: ['MATLAB', 'Asservissement', 'Modélisation', 'Génie Électrique'],
        mockupType: 'wave-scope',
        mockupData: {
          header: 'SIMULINK · BOUCLE PID',
          status: 'STABILISÉ',
          metrics: [
            { label: 'Dépassement', value: '< 2.1%' },
            { label: 'Temps rép.', value: '0.42 s' },
            { label: 'Erreur stat.', value: '0.00' },
          ],
          bars: [42, 68, 89, 82, 85, 85],
        },
      },
    ],
  },
  {
    id: 'solaire',
    title: 'Énergie Solaire & PV',
    plaqueTitle: 'Énergie Solaire',
    subtitle: 'Systèmes photovoltaïques, autonomie énergétique & maintenance PV',
    color: '#141414',
    colorDark: '#0D0D0F',
    colorDeep: '#050506',
    glowColor: 'rgba(234, 179, 8, 0.45)',
    accentHex: '#FACC15',
    projects: [
      {
        id: 'nettoyage-pv',
        title: 'Nettoyage Automatisé Panneau PV',
        context: 'Mini-projet d’ingénierie · 2026',
        description:
          "Conception d'un système automatisé de nettoyage des panneaux photovoltaïques permettant d'éliminer poussières et dépôts afin de préserver le rendement énergétique maximal.",
        tags: ['Photovoltaïque', 'Automatisation', 'Actionneurs', 'Rendement'],
        mockupType: 'solar-clean',
        mockupData: {
          header: 'PV_CLEAN · CONTRÔLEUR',
          status: 'CYCLE ACTIF',
          metrics: [
            { label: 'Gain rendement', value: '+18.5%' },
            { label: 'Propreté', value: '97%' },
            { label: 'Mode', value: 'Auto / Planifié' },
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
        context: 'Stage PFE — STE CAP SUD TUNISIE · Fév–Mai 2024',
        description:
          "Participation active à l'installation, au raccordement et à la mise en service d'installations photovoltaïques sur site, dans le respect des normes électriques et de sécurité.",
        tags: ['Installations PV', 'Câblage DC/AC', 'Onduleurs', 'Terrain'],
        mockupType: 'solar-grid',
        mockupData: {
          header: 'CAP_SUD · PARC SOLAIRE',
          status: 'INJECTION RÉSEAU',
          metrics: [
            { label: 'Puissance', value: '12.4 kWc' },
            { label: 'Tension DC', value: '540 V' },
            { label: 'Rendement', value: '96.2%' },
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
    subtitle: 'Robotique mobile ROS 2 / TurtleBot3, acquisition ESP32 & capteurs intelligents',
    color: '#D99B26',
    colorDark: '#B47D18',
    colorDeep: '#78500B',
    glowColor: 'rgba(217, 155, 38, 0.55)',
    accentHex: '#FCD34D',
    projects: [
      {
        id: 'ros2-turtlebot3',
        title: 'Robotique mobile avec ROS 2 et TurtleBot3',
        context: 'Travaux pratiques de robotique mobile · Validation par l’enseignant',
        description:
          'Réalisation des exercices pratiques sous Ubuntu 22.04 et simulation Gazebo avec TurtleBot3 Burger : communication entre nœuds via publishers, subscribers et topics (visualisation rqt_graph), téléopération, cartographie SLAM et navigation autonome avec Nav2.',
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
        id: 'esp32-pv',
        title: 'Télémétrie PV à Distance ESP32',
        context: 'Projet de fin d’études · 2024',
        description:
          "Réalisation en équipe d'un système complet d'acquisition à distance des grandeurs électriques d'un panneau photovoltaïque via carte ESP32 et capteurs de température, tension et courant.",
        tags: ['ESP32', 'Capteurs T°/U/I', 'IoT Wi-Fi', 'Temps réel'],
        mockupType: 'esp32-telemetry',
        mockupData: {
          header: 'ESP32_NODE · TÉLÉMÉTRIE',
          status: 'CONNECTÉ WI-FI',
          metrics: [
            { label: 'Tension PV', value: '36.8 V' },
            { label: 'Courant', value: '7.4 A' },
            { label: 'Température', value: '38.2 °C' },
          ],
          bars: [68, 74, 81, 86, 84, 89],
        },
      },
      {
        id: 'arduino-python',
        title: 'Acquisition Arduino & Python',
        context: 'Projets Académiques & Prototypage · 2023–2026',
        description:
          "Développement d'interfaces d'acquisition embarquées sur Arduino couplées à des scripts Python et Java pour la journalisation, le filtrage et la visualisation des mesures.",
        tags: ['Arduino', 'Python', 'Java', 'Acquisition de données'],
        mockupType: 'data-logger',
        mockupData: {
          header: 'PY_LOGGER · SÉRIE/MQTT',
          status: 'STREAMING 50Hz',
          metrics: [
            { label: 'Paquets', value: '14,820' },
            { label: 'Latence', value: '18 ms' },
            { label: 'Précision', value: '99.4%' },
          ],
          bars: [58, 72, 65, 84, 90, 93],
        },
      },
    ],
  },
  {
    id: 'conception',
    title: 'Conception & CAO',
    plaqueTitle: 'Conception & CAO',
    subtitle: 'Schématique EPLAN, routage PCB Altium Designer & fabrication CNC/CAM',
    color: '#4B5563',
    colorDark: '#374151',
    colorDeep: '#1F2937',
    glowColor: 'rgba(156, 163, 175, 0.45)',
    accentHex: '#D1D5DB',
    projects: [
      {
        id: 'sotip-cnc',
        title: 'Programmes CAM & Usinage CNC',
        context: 'Stage technicien — SOTIP, Nexteam Group · Juillet 2025',
        description:
          "Participation à la production de pièces aéronautiques en tôle : préparation des programmes CAM, conduite des machines CNC, opérations de pliage, soudage et traitement de surface.",
        tags: ['CAM / CNC', 'Aéronautique', 'Pliage & Soudage', 'Qualité'],
        mockupType: 'cnc-cam',
        mockupData: {
          header: 'NEXTEAM · OPÉRATION CNC',
          status: 'TOLÉRANCE OK',
          metrics: [
            { label: 'Précision', value: '±0.02 mm' },
            { label: 'Avance', value: '1,400 mm/m' },
            { label: 'Lot', value: 'AERO-25' },
          ],
          bars: [85, 90, 92, 95, 97, 98],
        },
      },
      {
        id: 'altium-pcb',
        title: 'Conception PCB Altium Designer',
        context: 'Ingénierie Électronique · 2024–2026',
        description:
          "Saisie de schémas électroniques et routage de circuits imprimés (PCB) sous Altium Designer pour l'intégration de cartes capteurs, conditionnement de signaux et modules de commande.",
        tags: ['Altium Designer', 'PCB Routing', 'Schématique', 'Électronique'],
        mockupType: 'pcb-cad',
        mockupData: {
          header: 'ALTIUM · PCB_SENSOR_V2',
          status: 'DRC 0 ERREUR',
          metrics: [
            { label: 'Couches', value: '2 Layers' },
            { label: 'Composants', value: '46 SMD' },
            { label: 'Règles DRC', value: '100% Pass' },
          ],
          bars: [70, 82, 88, 94, 98, 100],
        },
      },
      {
        id: 'eplan-elec',
        title: 'Schématique Industrielle EPLAN',
        context: 'Génie Électrique · 2024–2026',
        description:
          "Élaboration de dossiers électriques normalisés sous EPLAN : schémas de puissance et de commande, borniers, nomenclatures et plans d'implantation d'armoires industrielles.",
        tags: ['EPLAN', 'Armoires électriques', 'Puissance & Commande', 'Normes'],
        mockupType: 'eplan-grid',
        mockupData: {
          header: 'EPLAN · ARMOIRE_TGBT',
          status: 'DOSSIER VALIDÉ',
          metrics: [
            { label: 'Folios', value: '18 pages' },
            { label: 'Départs', value: '12 circuits' },
            { label: 'Tension', value: '400V Tri' },
          ],
          bars: [76, 84, 88, 91, 95, 99],
        },
      },
    ],
  },
];

export const TIMELINE = [
  {
    id: 'rose-blanche-2026',
    year: '2026',
    period: 'Juin – Juillet 2026',
    title: 'Stage technicien — Automatisme & Maintenance',
    organization: 'Rose Blanche, Tunisie',
    description:
      "Programmation de l'automate, création des interfaces HMI, assemblage des composants et réalisation des tests fonctionnels. Participation active à la maintenance et à la répartition des machines.",
    tags: ['Automate PLC', 'Interfaces HMI', 'Tests fonctionnels', 'Maintenance'],
  },
  {
    id: 'mini-projet-2026',
    year: '2026',
    period: '2026',
    title: 'Mini-projet : Système de nettoyage photovoltaïque',
    organization: 'École Polytechnique de Sousse',
    description:
      "Conception et mise au point d'un système automatisé de nettoyage des panneaux photovoltaïques visant à optimiser la production solaire.",
    tags: ['Photovoltaïque', 'Automatisation', 'Conception'],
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
    id: 'polytech-2024',
    year: '2024',
    period: 'Depuis septembre 2024',
    title: 'Ingénierie en génie électrique et automatique',
    organization: 'École polytechnique de Sousse',
    description:
      "Cycle ingénieur spécialisé dans l'automatisation, les systèmes électriques, la robotique mobile (ROS 2 Humble / TurtleBot3), la schématique industrielle (EPLAN, Altium) et les procédés industriels.",
    tags: ['Cycle Ingénieur', 'Génie Électrique', 'Automatique', 'ROS 2 Humble'],
  },
  {
    id: 'cap-sud-2024',
    year: '2024',
    period: 'Fév – Mai 2024',
    title: 'Stage de projet de fin d’études — Photovoltaïque & ESP32',
    organization: 'STE CAP SUD TUNISIE',
    description:
      "Participation à l'installation et à la réalisation d'installations photovoltaïques, complétée par un PFE sur l'acquisition à distance des grandeurs électriques d'un panneau PV via carte ESP32 et capteurs.",
    tags: ['ESP32', 'Installations PV', 'Capteurs T°/U/I', 'PFE'],
  },
  {
    id: 'licence-2024',
    year: '2024',
    period: '2021 – 2024',
    title: 'Licence en électronique, électrotechnique et automatique',
    organization: 'École supérieure des sciences et de la technologie de Hammam Sousse',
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
