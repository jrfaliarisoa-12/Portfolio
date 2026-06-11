export const projects = [
  {
    id: 1,
    titre: "Infrastructure Réseau d'Entreprise",
    description:
      "Conception et déploiement d'une infrastructure réseau sécurisée pour une PME avec VLANs, pare-feu et monitoring.",
    full_description:
      "Ce projet consistait à concevoir et déployer une infrastructure réseau complète pour une entreprise fictive de 50 employés. L'architecture inclut la segmentation via VLANs, la configuration de routeurs et switches Cisco, la mise en place d'un pare-feu et d'un système de monitoring avec Nagios. J'ai documenté l'ensemble du projet avec schémas, configurations et procédures de dépannage.",
    categorie: "Réseau",
    features: ["Cisco", "VLAN", "Sécurité", "Monitoring"],
    tags: ["Cisco", "VLAN", "Sécurité", "Monitoring"],
    technologies: ["Cisco IOS", "Packet Tracer", "Nagios", "Linux"],
    date: "2025",
    image: "/images/projects/linux.jpg",
    github: "#",
    demo: "#"
  },
  {
    id: 2,
    titre: "Automatisation Système Linux",
    description:
      "Scripts Bash pour l'automatisation des tâches d'administration système, gestion des utilisateurs et sauvegardes.",
    full_description:
      "Développement d'une suite de scripts Bash pour automatiser les tâches répétitives d'administration système. Les scripts gèrent la création/suppression d'utilisateurs, les sauvegardes automatiques, la rotation des logs et la vérification de l'intégrité du système. Chaque script inclut une documentation complète et des mécanismes de logging.",
    categorie: "Système",
    features: ["Linux", "Bash", "Automatisation", "Scripting"],
    tags: ["Linux", "Bash", "Automatisation", "Scripting"],
    technologies: ["Bash", "Cron", "Rsync", "Systemd"],
    date: "2025",
    image: "/images/projects/linux.jpg",
    github: "#",
    demo: "#"
  },
  {
    id: 3,
    titre: "Solution de Support Ticketing",
    description:
      "Plateforme de gestion des tickets d'assistance IT avec base de données MySQL et interface web responsive.",
    full_description:
      "Développement d'une application web de gestion de tickets helpdesk. L'application permet aux utilisateurs de soumettre des tickets, aux techniciens de les traiter selon des SLA, et génère des rapports statistiques. Le système inclut un système d'authentification, des notifications par email et un tableau de bord administrateur.",
    categorie: "Développement",
    features: ["PHP", "MySQL", "Web", "ITIL"],
    tags: ["PHP", "MySQL", "Web", "ITIL"],
    technologies: ["PHP 8", "MySQL", "HTML/CSS", "JavaScript"],
    date: "2024",
    image: "/images/projects/api-php.jpg",
    github: "#",
    demo: "#"
  },
  {
    id: 4,
    titre: "Configuration Active Directory",
    description:
      "Mise en place d'Active Directory avec politiques de groupe, gestion des permissions et synchronisation des données utilisateurs.",
    full_description:
      "Installation et configuration d'un domaine Active Directory sur Windows Server. Le projet inclut la création d'OU organisées, l'application de GPO pour la sécurité et les paramètres utilisateurs, la gestion des impressions et la mise en place de scripts de connexion. Documentation complète des procédures d'administration.",
    categorie: "Windows",
    features: ["Active Directory", "GPO", "Windows Server", "Sécurité"],
    tags: ["Active Directory", "GPO", "Windows Server", "Sécurité"],
    technologies: ["Windows Server 2019", "PowerShell", "DNS", "DHCP"],
    date: "2025",
    image: "/images/projects/api-php.jpg",
    github: "#",
    demo: "#"
  },
  {
    id: 5,
    titre: "Monitoring Serveurs avec Nagios",
    description:
      "Installation et configuration d'une solution de monitoring complète pour surveiller la santé des serveurs en temps réel.",
    full_description:
      "Déploiement d'un serveur Nagios sur Linux pour monitorer un parc de 10 serveurs. Configuration de plugins pour vérifier la disponibilité des services (HTTP, SSH, MySQL), les ressources système (CPU, mémoire, disque) et mise en place d'un système d'alertes par email. Création de tableaux de bord personnalisés.",
    categorie: "Monitoring",
    features: ["Nagios", "Linux", "Supervision", "Alertes"],
    tags: ["Nagios", "Linux", "Supervision", "Alertes"],
    technologies: ["Nagios Core", "NRPE", "CentOS", "Python"],
    date: "2024",
    image: "/images/projects/api-php.jpg",
    github: "#",
    demo: "#"
  },
  {
    id: 6,
    titre: "VPN Sécurisé OpenVPN",
    description:
      "Déploiement d'une infrastructure VPN pour accès sécurisé aux ressources internes avec authentification multi-facteur.",
    full_description:
      "Configuration d'un serveur OpenVPN sur un VPS Debian avec authentification par certificats et TOTP. Le VPN permet aux employés en télétravail d'accéder aux ressources internes de manière sécurisée. Documentation incluse pour l'installation des clients et la gestion des certificats.",
    categorie: "Sécurité",
    features: ["VPN", "OpenVPN", "Sécurité", "Authentification"],
    tags: ["VPN", "OpenVPN", "Sécurité", "Authentification"],
    technologies: ["OpenVPN", "Debian", "TOTP", "SSL/TLS"],
    date: "2025",
    image: "/images/projects/api-php.jpg",
    github: "#",
    demo: "#"
  }
];