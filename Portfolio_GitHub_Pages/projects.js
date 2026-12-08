const projects = [
  {
    "id": "avatars",
    "title": "AVATARS Project",
    "category": "Projet personnel · En développement",
    "tech": "Robotique mobile · Mécatronique · Embarqué",
    "sections": [
      {
        "title": "Vision et mission",
        "objective": "Protéger la vie humaine en rendant plus sûre l’exploration des environnements dangereux ou inaccessibles.",
        "contributions": [
          "Explorer et comprendre les lieux avant intervention.",
          "Identifier des victimes potentielles.",
          "Assister la décision humaine, sans s’y substituer."
        ],
        "result": "Plateforme expérimentale modulaire à chenilles et bras articulés de franchissement, en développement. Applications civiles et humanitaires exclusivement.",
        "images": []
      },
      {
        "title": "Ingénierie système et architecture",
        "objective": "Séparer perception, supervision et commande temps réel.",
        "contributions": [
          "Fonctions — Mobilité, téléopération, perception et sécurité.",
          "Haut niveau — Raspberry Pi / ROS 2 : traitements et interface.",
          "Bas niveau — ESP32 / FreeRTOS : actionneurs et supervision.",
          "Communication — Liaison micro-ROS entre sous-systèmes."
        ],
        "result": "Architecture cible définie ; intégration haut niveau à poursuivre.",
        "images": []
      },
      {
        "title": "Automatique et commande des actionneurs",
        "objective": "Maîtriser vitesse des chenilles et position des bras en limitant les transitions brusques.",
        "contributions": [
          "Dimensionnement — Estimation des efforts et couples ; moteurs provisoires.",
          "Vitesse — PID et rejet des perturbations.",
          "Position — PID en cascade avec boucle vitesse.",
          "Trajectoires — Profil en S et profil de vitesse trapézoïdal."
        ],
        "result": "Asservissements et profils implémentés ; essais sur banc. Choix moteur non définitif.",
        "images": []
      },
      {
        "title": "Firmware temps réel et protections",
        "objective": "Exécuter les boucles de commande et superviser les conditions de mouvement.",
        "contributions": [
          "Architecture — Classes C++ ; interfaces et implémentations.",
          "Temps réel — FreeRTOS : vitesse 100 Hz, position 50 Hz, communication.",
          "Protections — Communication, courant INA226, limites de déplacement.",
          "Référencement — Dégagement, approches rapide/lente, remise à zéro."
        ],
        "result": "Firmware et référencement mis en œuvre. Validation des protections à consolider.",
        "images": []
      },
      {
        "title": "Conception mécanique de la traction",
        "objective": "Concevoir une traction modulaire et démontable, adaptée à la fabrication additive.",
        "contributions": [
          "Interfaces — Encombrement et interfaces mécaniques.",
          "Efforts — Tensions de chenille, arbres et réactions aux appuis.",
          "Liaisons — Analyse des degrés de liberté.",
          "Guidage — Maintien axial, ajustements et fixations.",
          "CAO — Modélisation paramétrique et interférences."
        ],
        "result": "Assemblages conçus en CAO ; fabrication à venir. Les calculs interdépendants ont motivé la création de Design Optimizer.",
        "images": []
      },
      {
        "title": "État d’avancement et perspectives",
        "objective": "Construire une plateforme expérimentale et confronter les modèles aux mesures physiques.",
        "contributions": [
          "Réalisé : pré-dimensionnement, PID, profils de mouvement, firmware et essais sur banc.",
          "En cours : CAO traction, consolidation des protections, préparation de la fabrication."
        ],
        "result": "À venir : bras articulés, alimentation, fabrication, intégration ROS 2 et validation progressive.",
        "images": []
      }
    ],
    "links": []
  },
  {
    "id": "optimizer",
    "title": "AVATARS Design Optimizer",
    "category": "Outil d’ingénierie · En développement",
    "tech": "Python · Modèles physiques · Optimisation",
    "sections": [
      {
        "title": "AVATARS Design Optimizer",
        "objective": "Comparer masses, géométries et motorisations avant de figer la CAO : j’ai développé mon propre outil de dimensionnement.",
        "contributions": [
          "Modèles — Équations physiques, hypothèses, centre de gravité et charges.",
          "Mobilité — Stabilité, traction, adhérence, maniabilité.",
          "Moteurs — Dimensionnement et estimation du courant.",
          "Logiciel — Modèles, données, algorithmes et interface.",
          "Qualité — Tests automatisés et intégration continue."
        ],
        "result": "Configuration, visualisation 3D et calculs opérationnels. Modèles à consolider avec données constructeurs et essais.",
        "images": []
      },
      {
        "title": "AVATARS Design Optimizer — Optimisation multicritère",
        "objective": "Identifier les compromis entre masse, marge de couple et maniabilité.",
        "contributions": [
          "Exigences — Contraintes et variables de conception.",
          "Exploration — Génération et évaluation physique des configurations.",
          "Filtrage — Sélection des configurations admissibles.",
          "Sensibilité — Influence et interactions des paramètres.",
          "Pareto — Identification des solutions non dominées."
        ],
        "result": "Exploration, sensibilité et Pareto opérationnels sur données de démonstration. Comparaison et export des solutions à finaliser.",
        "images": []
      },
      {
        "title": "Perspectives",
        "objective": "Consolider la validité scientifique des modèles.",
        "contributions": [
          "Finaliser comparaison et export des solutions.",
          "Intégrer les données constructeurs.",
          "Enrichir les modèles : résistance, transmission, franchissement et autonomie."
        ],
        "result": "Validation expérimentale, calibration et prise en compte des incertitudes à venir.",
        "images": []
      }
    ],
    "links": []
  },
  {
    "id": "indonesie",
    "title": "Robot mobile industriel",
    "category": "Stage ingénieur · Indonésie · 2025",
    "tech": "ROS 2 · Gazebo · micro-ROS",
    "sections": [
      {
        "title": "Robot mobile industriel",
        "objective": "Développer une base logicielle modulaire pour un robot mobile destiné au transport de pièces en environnement industriel.",
        "contributions": [
          "Description — URDF à partir des modèles STL fournis.",
          "Modularité — Macros Xacro, links, joints, repères TF.",
          "Simulation — Gazebo, plugins de capteurs et commande différentielle.",
          "Intégration — Bridge ROS–Gazebo et fichiers launch."
        ],
        "result": "Description robotique modulaire et environnement de simulation opérationnels, servant de base aux futurs développements.",
        "images": []
      },
      {
        "title": "Perception embarquée et cartographie",
        "objective": "Intégrer les capteurs physiques et préparer la perception et la cartographie du robot mobile.",
        "contributions": [
          "RGB-D — USB, profondeur et nuage de points.",
          "LiDAR — Ethernet, LaserScan et corrections TF.",
          "Ultrasons — ESP32, FreeRTOS et micro-ROS.",
          "Téléopération — Manette Bluetooth, joy et teleop_twist_joy.",
          "Cartographie — SLAM Toolbox avec odométrie simulée."
        ],
        "result": "Visualisation multicapteur et première carte réelle avec odométrie simulée ; tutoriels transmis. Navigation autonome à poursuivre.",
        "images": []
      }
    ],
    "links": []
  },
  {
    "id": "flotte",
    "title": "Flotte de robots secouristes",
    "category": "Projet académique individuel",
    "tech": "SLAM · Nav2 · IA",
    "sections": [
      {
        "title": "Exploration autonome et cartographie",
        "objective": "Explorer et cartographier un environnement inconnu sans intervention humaine pendant l’exploration.",
        "contributions": [
          "Cartographie — Configuration et ajustement de SLAM Toolbox.",
          "Fusion de capteurs — Odométrie et IMU par filtre de Kalman étendu.",
          "Exploration — Intégration et modification de l’algorithme de frontières.",
          "Navigation — Génération d’objectifs via la carte générée et déplacement via Nav2.",
          "Évaluation — Définition de métriques et essais paramétriques."
        ],
        "result": "Exploration et cartographie expérimentées sur plateforme AgileX LIMO.",
        "images": [
          "assets/images/projet-13-1.jpg"
        ]
      },
      {
        "title": "Mission multi-robots et recherche de victimes",
        "objective": "Réutiliser la carte générée pour une mission de recherche.",
        "contributions": [
          "Localisation AMCL et suivi de waypoints Nav2 définis par l’opérateur.",
          "Détection YOLO11 et localisation 3D par profondeur et TF."
        ],
        "result": "mAP@0.5 ≈ 0,99 et mAP@0.5–0.95 > 0,80 sur les données d’évaluation du modèle, non sur une mission réelle.",
        "images": [
          "assets/images/projet-14-1.jpg"
        ]
      },
      {
        "title": "Expérimentations et retour d’expérience",
        "objective": "Expérimenter sur robots physiques.",
        "contributions": [
          "Exploration et détection de victimes potentielles.",
          "Évolution de la stratégie de mission."
        ],
        "result": "Ce projet a motivé la conception d’une plateforme robotique dédiée : AVATARS.",
        "images": [
          "assets/images/projet-15-1.jpg",
          "assets/images/projet-15-2.jpg"
        ]
      }
    ],
    "links": []
  },
  {
    "id": "collecteur",
    "title": "Robot collecteur de mégots",
    "category": "Projet académique en équipe",
    "tech": "Gazebo · Perception",
    "sections": [
      {
        "title": "Robot collecteur de mégots",
        "objective": "Explorer la collecte robotisée de mégots pour réduire la pollution.",
        "contributions": [
          "Modélisation — Robot simplifié inspiré du TurtleBot.",
          "Simulation — Environnement virtuel et mégots modélisés en 3D.",
          "Capteurs — Intégration d’une caméra et d’un LiDAR.",
          "IA — Entraînement et intégration d’un modèle de détection.",
          "Perception — Affichage des boîtes englobantes sur les images."
        ],
        "result": "Détection en simulation ; première expérience ROS et Gazebo.",
        "images": [
          "assets/images/projet-16-1.jpg"
        ]
      }
    ],
    "links": []
  },
  {
    "id": "switchbot",
    "title": "SwitchBot DIY",
    "category": "Babatech · Décembre 2023",
    "tech": "Fusion 360 · IoT",
    "sections": [
      {
        "title": "SwitchBot DIY",
        "objective": "Actionner un interrupteur à distance sans modifier l’installation électrique.",
        "contributions": [
          "Mécanique — Conception et dimensionnement du mécanisme pignon-crémaillère.",
          "Fabrication — Modélisation Fusion 360, impression FDM en PLA et assemblage.",
          "Intégration — Implantation de l'actionneur, du microcontrôleur et de la batterie dans un boîtier compact. Conversion de la tension de 3,7 V à 5 V via un module MH42.",
          "Commande — ESPHome : configuration open source du microcontrôleur et intégration à Home Assistant."
        ],
        "result": "Prototype fonctionnel sur batterie, pilotable depuis un smartphone.",
        "images": [
          "assets/images/projet-17-1.jpg",
          "assets/images/projet-17-2.jpg",
          "assets/images/projet-17-3.jpg"
        ]
      }
    ],
    "links": [
      {
        "label": "Voir la démonstration",
        "url": "https://youtu.be/rlyuoGQfg_I"
      }
    ]
  },
  {
    "id": "pot",
    "title": "Pot de fleurs intelligent",
    "category": "Babatech · Juillet 2026",
    "tech": "Électronique · CAO",
    "sections": [
      {
        "title": "Pot de fleurs intelligent",
        "objective": "Détecter le besoin d’arrosage et avertir l’utilisateur par des alertes sonores humoristiques.",
        "contributions": [
          "Mécanique — Dimensionnement du vase, CAO Fusion 360, esthétique et impression 3D.",
          "Électronique — Premier PCB personnalisé : choix des composants, réalisation du schéma électrique et routage de la carte.",
          "Intégration — Compartiment électronique et assemblage magnétique des pièces.",
          "Commande — Mesure de l’humidité et alertes via DFPlayer (module audio)."
        ],
        "result": "Le système fonctionnait, le jardinier, un peu moins. Quelques améliorations côté assemblage et éclairage.",
        "images": [
          "assets/images/projet-18-1.jpg",
          "assets/images/projet-18-2.jpg",
          "assets/images/projet-18-3.jpg"
        ]
      }
    ],
    "links": []
  }
];
const portrait = "assets/images/projet-1-1.jpg";
