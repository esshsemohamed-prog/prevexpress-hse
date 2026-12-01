/* Bibliothèque métier indicative — à confirmer lors de l'inspection commune préalable. */
window.PREVENTION_RISKS = [
  {
    id: "height", icon: "↟", title: "Travail en hauteur", subtitle: "Échelle, nacelle, échafaudage",
    dangers: "Chute de personne ou d’objet depuis un poste en hauteur ; renversement ou défaillance d’un moyen d’accès ; proximité d’ouvertures ou de zones de circulation.",
    userMeasures: "• Signaler les travaux et baliser la zone au sol.\n• Communiquer les contraintes du site et vérifier l’absence de réseaux ou d’obstacles.\n• Organiser la co-activité et interdire le passage sous la zone.",
    contractorMeasures: "• Privilégier une protection collective et un équipement adapté, vérifié et utilisé par du personnel formé.\n• Contrôler l’état des accès avant usage ; stabiliser et sécuriser l’équipement.\n• Pour une PEMP : autorisation de conduite, contrôle de l’environnement et port du harnais si prescrit par le constructeur ou l’évaluation des risques.",
    ppe: "Casque avec jugulaire si nécessaire, chaussures de sécurité S3, harnais antichute et longe adaptés si requis."
  },
  {
    id: "traffic", icon: "⇄", title: "Circulation d’engins", subtitle: "Chariots, véhicules, quais",
    dangers: "Collision ou écrasement entre piétons et engins ; heurt en marche arrière ; chute depuis un quai ; perte de charge ou visibilité réduite.",
    userMeasures: "• Indiquer les voies de circulation, sens de circulation, zones piétonnes et règles de priorité.\n• Informer les équipes du site et organiser les flux pendant l’intervention.\n• Mettre à disposition les consignes de quai et les zones de stationnement autorisées.",
    contractorMeasures: "• Respecter le plan de circulation et les limitations de vitesse ; rester sur les cheminements piétons.\n• N’utiliser que des engins adaptés, contrôlés et conduits par des personnes autorisées.\n• Sécuriser le véhicule et la zone avant toute opération de chargement ou déchargement.",
    ppe: "Gilet haute visibilité, chaussures de sécurité S3 ; casque selon la zone."
  },
  {
    id: "electrical", icon: "ϟ", title: "Risque électrique", subtitle: "Intervention, consignation LOTO",
    dangers: "Électrisation ou électrocution ; arc électrique et brûlure ; remise sous tension intempestive ; contact avec un équipement ou une pièce conductrice.",
    userMeasures: "• Identifier les installations et communiquer schémas, limites et sources d’énergie.\n• Organiser la consignation par une personne habilitée et coordonner les intervenants.\n• Autoriser la remise sous tension uniquement après levée formelle des consignations.",
    contractorMeasures: "• Confier les opérations aux personnes disposant des habilitations adaptées.\n• Appliquer la procédure de consignation / déconsignation, identifier les organes et vérifier l’absence de tension selon les règles applicables.\n• Utiliser outillage et matériel en bon état, adaptés au niveau de risque.",
    ppe: "Gants isolants adaptés et surgants si requis, écran facial contre l’arc si évalué, vêtements de protection et chaussures adaptés."
  },
  {
    id: "hotwork", icon: "✳", title: "Travaux par points chauds", subtitle: "Soudage, meulage, permis de feu",
    dangers: "Départ de feu ou explosion par étincelles, chaleur ou projections ; inflammation de matériaux combustibles ; brûlures, fumées et rayonnements.",
    userMeasures: "• Délivrer un permis de feu lorsque requis et définir son périmètre / sa durée.\n• Vérifier l’environnement, faire éloigner ou protéger les combustibles et signaler les détecteurs neutralisés.\n• Définir les moyens d’extinction et les modalités de surveillance après travaux.",
    contractorMeasures: "• Vérifier l’autorisation avant travaux et maintenir le poste propre et dégagé.\n• Contrôler les flexibles, câbles et équipements ; capter les fumées à la source lorsque possible.\n• Assurer la surveillance incendie pendant et après l’opération selon le permis.",
    ppe: "Lunettes ou cagoule adaptée, gants de soudage, vêtements ignifugés, chaussures de sécurité ; protection respiratoire si l’évaluation le justifie."
  },
  {
    id: "chemical", icon: "⚗", title: "Produits chimiques / ATEX", subtitle: "Substances, vapeurs, atmosphère",
    dangers: "Inhalation, contact cutané ou projection ; réaction entre produits incompatibles ; atmosphère inflammable, explosive ou appauvrie en oxygène.",
    userMeasures: "• Communiquer les risques de l’installation, zones ATEX, consignes et FDS des produits présents.\n• Définir les conditions d’accès, de ventilation, de contrôle d’atmosphère et les permis nécessaires.\n• Coordonner les interventions et mettre à disposition les moyens d’alerte et de secours.",
    contractorMeasures: "• Transmettre les FDS des produits apportés et limiter les quantités au besoin.\n• Respecter le zonage ATEX ; utiliser du matériel compatible et suivre les procédures de contrôle d’atmosphère.\n• Ne jamais intervenir en espace confiné ou en atmosphère suspecte sans procédure, autorisation et moyens adaptés.",
    ppe: "Lunettes étanches ou écran facial selon le risque, gants compatibles avec le produit, vêtements et chaussures adaptés ; protection respiratoire après évaluation."
  },
  {
    id: "handling", icon: "↕", title: "Manutention / levage", subtitle: "Charges lourdes, élingage",
    dangers: "Troubles musculosquelettiques ; écrasement ou coincement ; chute ou balancement d’une charge ; rupture d’accessoire ou renversement d’un appareil.",
    userMeasures: "• Préciser les contraintes d’accès, de sol et de circulation ; libérer et baliser la zone de levage.\n• Coordonner le levage avec les activités voisines et interdire la présence sous charge.\n• Signaler les équipements fixes, réseaux aériens et limites de charge connus.",
    contractorMeasures: "• Préparer le levage : charge, centre de gravité, capacité de l’appareil et accessoires adaptés et vérifiés.\n• Employer des opérateurs et élingueurs compétents ; désigner un chef de manœuvre si nécessaire.\n• Utiliser les aides mécaniques et organiser la manutention à plusieurs si l’évaluation le nécessite.",
    ppe: "Gants de manutention adaptés, chaussures de sécurité S3, casque en zone de levage ; gilet haute visibilité si circulation."
  },
  {
    id: "noise", icon: "◖", title: "Bruit / machines", subtitle: "Équipements et pièces en mouvement",
    dangers: "Exposition au bruit ; entraînement, happement ou coupure par des pièces en mouvement ; projections ; démarrage intempestif pendant une intervention.",
    userMeasures: "• Identifier les machines, zones bruyantes et dispositifs d’arrêt ; communiquer les procédures d’accès.\n• Planifier les opérations pour limiter l’exposition et prévenir les équipes concernées.\n• Organiser la mise à l’arrêt et la consignation des équipements lorsque nécessaire.",
    contractorMeasures: "• Ne jamais retirer ni neutraliser un protecteur ; appliquer les procédures d’arrêt / consignation avant intervention.\n• Vérifier l’état des outils et installer les protections requises contre projections et bruit.\n• Limiter la durée d’exposition et respecter les consignes de la zone.",
    ppe: "Protections auditives adaptées au niveau d’exposition, lunettes de protection, chaussures de sécurité ; gants adaptés hors risque d’entraînement."
  },
  {
    id: "people", icon: "◎", title: "Co-activité avec des tiers", subtitle: "Personnel du site, visiteurs, public",
    dangers: "Heurt ou exposition de tiers aux travaux ; intrusion dans une zone dangereuse ; incompréhension des consignes ; gêne des cheminements ou évacuations.",
    userMeasures: "• Informer les équipes et tiers concernés ; définir les horaires et zones d’intervention.\n• Valider le balisage, la signalisation et le maintien des accès de secours.\n• Désigner un interlocuteur pour la coordination et le traitement des écarts.",
    contractorMeasures: "• Délimiter et signaler clairement la zone ; maintenir le balisage jusqu’à la fin des travaux.\n• Informer l’équipe des règles du site et arrêter les travaux en cas de présence imprévue ou de situation dangereuse.\n• Maintenir les voies d’évacuation et les accès libres.",
    ppe: "Chaussures de sécurité adaptées ; gilet haute visibilité et casque selon l’environnement et les règles du site."
  }
];
