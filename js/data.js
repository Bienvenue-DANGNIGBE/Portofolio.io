window.PORTFOLIO_DATA = {
    profile: {
        name: "DANGNIGBE TRONLAWE BIENVENUE",
        shortName: "D. Tronlawe Bienvenue",
        initials: "DTB",
        title: "Élève ingénieur statisticien-économiste | Data Science & Machine Learning",
        location: "Rennes, France",
        email: "[MON EMAIL]",
        linkedin: "[MON LIEN LINKEDIN]",
        github: "[MON LIEN GITHUB]",
        cvUrl: "assets/docs/CV_BIENVENUE_DANGNIGBE.pdf",
        quote: "Transformer les données en connaissances, les connaissances en décisions et les modèles en solutions concrètes.",
        interests: [
            "Data Science",
            "Machine Learning & Deep Learning",
            "Intelligence artificielle",
            "Statistiques appliquées & économétrie",
            "Modélisation prédictive",
            "Analyse & valorisation des données",
            "Data Engineering",
            "Business Intelligence & Data Visualization",
            "Applications économiques & sociales"
        ]
    },

    skillCategories: [{
            code: "PY",
            title: "Programmation et manipulation de données",
            description: "Traitement de données structurées, automatisation et calcul scientifique.",
            items: [
                { name: "Python", level: "Intermédiaire" },
                { name: "R", level: "Intermédiaire" },
                { name: "SQL", level: "Intermédiaire" },
                { name: "VBA", level: "Intermédiaire" },
                { name: "Excel", level: "Intermédiaire" }
            ]
        },
        {
            code: "VZ",
            title: "Data Visualization et Business Intelligence",
            description: "Restitution visuelle claire et indicateurs d'aide à la décision.",
            items: [
                { name: "Matplotlib & Seaborn", level: "Intermédiaire" },
                { name: "ggplot2", level: "Intermédiaire" },
                { name: "Shiny", level: "Intermédiaire" },
                { name: "Power BI", level: "Intermédiaire" },
                { name: "Excel Dashboards", level: "Avancé" }
            ]
        },
        // {
        //     code: "ST",
        //     title: "Statistiques et économétrie",
        //     description: "Fondements théoriques, inférence, estimation et validation empirique.",
        //     items: [
        //         { name: "Statistique descriptive et inférentielle", level: "Avancé" },
        //         { name: "Régression linéaire et modèles généralisés", level: "Avancé" },
        //         { name: "Économétrie", level: "Avancé" },
        //         { name: "Séries temporelles", level: "Avancé" },
        //         { name: "Méthodes d'estimation", level: "Avancé" },
        //         // { name: "Simulation de Monte-Carlo", level: "Avancé" }
        //     ]
        // },
        // {
        //     code: "ML",
        //     title: "Machine Learning et Intelligence artificielle",
        //     description: "Conception, entraînement, interprétabilité et évaluation de modèles.",
        //     items: [
        //         { name: "Apprentissage supervisé", level: "Intermédiaire" },
        //         { name: "Apprentissage non supervisé", level: "Intermédiaire" },
        //         { name: "Régression et classification", level: "Intermédiaire" },
        //         { name: "Clustering & Réduction de dimension", level: "Intermédiaire" },
        //         { name: "Deep Learning & Réseaux de neurones", level: "Intermédiaire" },
        //         { name: "Évaluation et validation des modèles", level: "Intermédiaire" }
        //     ]
        // },

        {
            code: "OP",
            title: "Outils et environnements",
            description: "Reproductibilité, versioning, bases relationnelles et rédaction scientifique.",
            items: [
                { name: "Git et GitHub", level: "Avancé" },
                // { name: "Jupyter Notebook & VS Code", level: "Avancé" },
                { name: "RStudio", level: "Intermédiaire" },
                { name: "PostgreSQL", level: "Intermédiaire" },
                { name: "LaTeX", level: "Avancé" }
            ]
        }, {
            code: "MSO",
            title: "Microsoft-Office",
            description: "Rédaction de documents et de présentation",

            items: [
                { name: "MS Word", level: "Avancé" },
                { name: "MS Power-Point", level: "Avancé" },
                { name: "MS Excel + VBA", level: "Intermédiaire" },
                { name: "MS Access", level: "Intermédiaire" },
                // { name: "LaTeX", level: "Avancé" }
            ]
        }
    ],

    projects: [{
            id: "detection-objets-ml",
            title: "Système de détection automatique d'objets par Machine Learning",
            category: "ml",
            domain: "Computer Vision & ML",
            problem: "Identifier et localiser automatiquement des objets d'intérêt dans des flux ou images (champ à compléter).",
            objective: "Mettre en place un pipeline reproductible de détection et d'évaluation.",
            methodology: "Prétraitement, extraction de caractéristiques / architecture ML, validation croisée et analyse d'erreurs.",
            stack: ["Python", "PyTorch / Scikit-learn", "OpenCV", "Git"],
            // results: "Métriques à renseigner selon vos expérimentations réelles (aucun chiffre fictif).",
            github: "[LIEN_GITHUB_PROJET_1]",
            image: "assets/media/detection.jpg",
            details: "Complétez cette fiche avec la résolution d'entrée, le jeu de données utilisé, les hyperparamètres clés et les limites observées."
        },
        {
            id: "estimation-monte-carlo",
            title: "Implémentation d'algorithmes d'estimation statistique",
            category: "stats",
            domain: "Statistique mathématique",
            problem: "Comparer les propriétés asymptotiques et en échantillon fini de plusieurs estimateurs.",
            objective: "Coder les algorithmes d'estimation et mesurer leur robustesse.",
            methodology: "Implémentation numérique, plans d'expérience et simulations de Monte-Carlo (biais, variance, EQM).",
            stack: ["R", "RStudio", "LaTeX", "Monte-Carlo"],
            // results: "Résultats de simulation à renseigner après exécution des scripts.",
            github: "[LIEN_GITHUB_PROJET_2]",
            details: "Ajoutez ici les hypothèses du modèle, le nombre de réplications Monte-Carlo et les graphiques de convergence."
        },
        {
            id: "modelisation-predictive",
            title: "Analyse statistique et modélisation prédictive",
            category: "ml",
            domain: "Modélisation & Économétrie",
            problem: "Prédire ou expliquer une variable cible à partir de variables socio-économiques ou techniques.",
            objective: "Comparer modèles économétriques interprétables et approches d'apprentissage automatique.",
            methodology: "Nettoyage, ingénierie de variables, sélection de modèles, tests de spécification et validation.",
            stack: ["Python", "R", "SQL", "Statsmodels"],
            // results: "Indicateurs de performance à compléter selon le jeu de données.",
            github: "[LIEN_GITHUB_PROJET_3]",
            details: "Précisez la métrique métier retenue, le traitement des valeurs manquantes et l'analyse de sensibilité."
        },
        {
            id: "dataviz-dashboards",
            title: "Data Visualization et tableaux de bord",
            category: "viz",
            domain: "BI & Décisionnel",
            problem: "Rendre lisibles des indicateurs complexes pour des décideurs non techniques.",
            objective: "Concevoir des vues interactives fiables et orientées pilotage.",
            methodology: "Modélisation SQL/PostgreSQL, agrégation d'indicateurs KPI et conception de tableaux de bord.",
            stack: ["Power BI", "Shiny", "SQL", "Excel"],
            // results: "Impact opérationnel et retours utilisateurs à renseigner.",
            github: "[LIEN_GITHUB_PROJET_4]",
            poster: "assets/media/dashboard-poster.jpg",
            details: "Indiquez la fréquence de rafraîchissement, les règles de gouvernance et les captures d'écran."
        }
    ],

    education: [{
            period: "En cours : Rennes, France",
            degree: "Cycle Ingénieur Statisticien Économiste (ISE)",
            institution: "ENSAI : École Nationale de la Statistique et de l'Analyse de l'Information",
            focus: "Statistique mathématique, économétrie, Machine Learning, Data Science & ingénierie des données."
        },
        {
            period: "Étape antérieure",
            degree: "Licence professionnelle en statistique appliquée",
            institution: "Université de Parakou (Bénin)",
            focus: "Enquêtes, analyse de données, modélisation statistique et programmation."
        },
        {
            period: "Fondamentaux",
            degree: "Baccalauréat série C et D",
            institution: "Collège d'enseignement 4 de Parakou",
            focus: "Mathématiques, Physique-chimie et Biologie"
        }
    ],

    experiences: [{
            period: "Travaux de recherche",
            role: "Recherche statistique & implémentation d'algorithmes d'estimation",
            org: "Laboratoire de Recherche en Statistique de l'Université de Parakou (LaResUP)",
            summary: "Formalisation mathématique, implémentation d'estimateurs et évaluation par simulations de Monte-Carlo."
        },
        {
            period: "Projets académiques",
            role: "Projets académiques & appliqués en Machine Learning",
            org: "ENEAM de Cotonou (Bénin)",
            summary: "Préparation de données, modélisation supervisée/non supervisée, validation et restitution technique."
        }
    ],

    certifications: [{
            id: "46940297",
            title: "Introduction to Python",
            issuer: "DataCamp",
            credentialId: "#46,940,297",
            date: "28 mars 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_1.pdf",
            thumb: "assets/certs/cert_1.png"
        },
        {
            id: "47074924",
            title: "Intermediate Python",
            issuer: "DataCamp",
            credentialId: "#47,074,924",
            date: "3 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_2.pdf",
            thumb: "assets/certs/cert_2.png"
        },
        {
            id: "152579",
            title: "Data Manipulation with pandas",
            issuer: "DataCamp",
            credentialId: "#152,579",
            date: "6 avril 2026",
            duration: "4–6 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_3.pdf",
            thumb: "assets/certs/cert_3.png"
        },
        {
            id: "47134289",
            title: "Joining Data with pandas",
            issuer: "DataCamp",
            credentialId: "#47,134,289",
            date: "9 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_4.pdf",
            thumb: "assets/certs/cert_4.png"
        },
        {
            id: "47258202",
            title: "Introduction to Statistics in Python",
            issuer: "DataCamp",
            credentialId: "#47,258,202",
            date: "28 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_5.pdf",
            thumb: "assets/certs/cert_5.png"
        },
        {
            id: "47492223",
            title: "Introduction to Data Visualization with Matplotlib",
            issuer: "DataCamp",
            credentialId: "#47,492,223",
            date: "29 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_6.pdf",
            thumb: "assets/certs/cert_6.png"
        },
        {
            id: "47520404",
            title: "Introduction to Data Visualization with Seaborn",
            issuer: "DataCamp",
            credentialId: "#47,520,404",
            date: "30 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_8.pdf",
            thumb: "assets/certs/cert_8.png"
        },
        {
            id: "47524785",
            title: "Introduction to Functions in Python",
            issuer: "DataCamp",
            credentialId: "#47,524,785",
            date: "1 mai 2026",
            duration: "3 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_7.pdf",
            thumb: "assets/certs/cert_7.png"
        },
        {
            id: "47554202",
            title: "Exploratory Data Analysis in Python",
            issuer: "DataCamp",
            credentialId: "#47,554,202",
            date: "3 mai 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_9.pdf",
            thumb: "assets/certs/cert_9.png"
        },
        {
            id: "51525272",
            title: "Introduction to Regression with statsmodels in Python",
            issuer: "DataCamp",
            credentialId: "#51,525,272",
            date: "25 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_10.pdf",
            thumb: "assets/certs/cert_10.png"
        },
        {
            id: "51517354",
            title: "Writing Functions in Python",
            issuer: "DataCamp",
            credentialId: "#51,517,354",
            date: "24 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_11.pdf",
            thumb: "assets/certs/cert_11.png"
        },
        {
            id: "48051470",
            title: "Cleaning Data in Python",
            issuer: "DataCamp",
            credentialId: "#48,051,470",
            date: "23 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_12.pdf",
            thumb: "assets/certs/cert_12.png"
        },

        {
            id: "51529779",
            title: "Supervised Learning with scikit-learn",
            issuer: "DataCamp",
            credentialId: "#51,529,779",
            date: "25 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "assets/certs/certificate_13.pdf",
            thumb: "assets/certs/cert_13.png"
        }
    ],

    certificationCategories: [
        "Python",
        "Data Science",
        "Machine Learning",
        "Deep Learning",
        "SQL",
        "Cloud Computing",
        "Intelligence artificielle"
    ],

    blogCategories: [
        "Tous",
        "Analyses statistiques",
        "Réflexions Data Science",
        "Tutoriels Python & R",
        "Machine Learning",
        "Économie & Société",
        "Retours d'expérience"
    ],

    blogPosts: [{
            title: "Brouillon : Pourquoi documenter les hypothèses avant d'entraîner un modèle",
            category: "Réflexions Data Science",
            date: "À publier",
            readTime: "4 min",
            excerpt: "Espace réservé pour partager vos notes méthodologiques sur la validité des données et l'interprétabilité."
        },
        {
            title: "Brouillon : Structurer une simulation de Monte-Carlo reproductible en R",
            category: "Tutoriels Python & R",
            date: "À publier",
            readTime: "6 min",
            excerpt: "Modèle d'article pour publier vos seeds, schémas de réplication et diagnostics de convergence."
        },
        {
            title: "Brouillon : De l'économétrie classique au Machine Learning supervisé",
            category: "Analyses statistiques",
            date: "À publier",
            readTime: "5 min",
            excerpt: "Cadre de comparaison entre inférence causale, biais/variance et généralisation hors échantillon."
        }
    ]
};
