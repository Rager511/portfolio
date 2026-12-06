export const about = {
    name: "Imad Maailil",
    role: "Software Engineer | Full Stack & Backend",
    about: "Software engineer with production experience in backend services, REST APIs, payment and wallet workflows, and cloud deployment, plus full stack work with React and Python. Strong analytical thinking and clear communication, sharpened by real-time technical support work. Bilingual (English/French) and comfortable in fast-paced, remote and cross-functional teams.",
    email: "imadmaailil20@gmail.com",
    location: "Casablanca, Morocco",
    phone: "+(212) 783174492",
    linkedin: "https://www.linkedin.com/in/imad-maailil/",
    github: "https://github.com/Rager511"
};

export const seo = {
    title: `${about.name}`,
    description: "Software engineer (full stack & backend) portfolio showcasing projects, skills, and professional experience, built with Next.js and modern frameworks.",
    keywords: "portfolio, web developer, full-stack engineer, Next.js, React, Python, Java, AI, cloud"
};

export const forms = {
    formspreeUrl: "https://formspree.io/f/xeobwypz"
};

export const skills = [
  // Frontend
  { name: "React.js", alt: "React logo", icon: "/react.svg" },
  { name: "Next.js", alt: "Next.js logo", icon: "/nextjs.svg" },
  { name: "Angular", alt: "Angular logo", icon: "/angular.svg" },
  { name: "JavaScript", alt: "JS logo", icon: "/js.svg" },
  { name: "TypeScript", alt: "TS logo", icon: "/typescript.svg" },

  // Backend
  { name: "Python", alt: "Python logo", icon: "/python.svg" },
  { name: "Java", alt: "Java logo", icon: "/java.svg" },
  { name: "Node.js", alt: "Node.js logo", icon: "/nodejs.svg" },
  { name: "Django", alt: "Django logo", icon: "/django.svg" },
  { name: "Flask", alt: "Flask logo", icon: "/flask.svg" },
  { name: "Spring Boot", alt: "Spring Boot logo", icon: "/springboot.svg" },
  { name: "FastAPI", alt: "FastAPI logo", icon: "/fastapi.svg" },

  // Databases
  { name: "MySQL", alt: "MySQL logo", icon: "/mysql.svg" },
  { name: "PostgreSQL", alt: "PostgreSQL logo", icon: "/postgresql.svg" },
  { name: "MongoDB", alt: "MongoDB logo", icon: "/mongodb.svg" },

  // Cloud & DevOps
  { name: "Alibaba Cloud", alt: "Alibaba Cloud logo", icon: "/abc.svg" },
  { name: "Docker", alt: "Docker logo", icon: "/docker.svg" },

];


export const socials = {
    github: "https://github.com/Rager511",
    linkedin: "https://www.linkedin.com/in/imad-maailil/"
};

export const projects = {
    pinProjects: [
        {
            title: "Support Analytics Platform",
            description:
                "Analytics app that parses free-text support tickets (English/French), tracks repeat contacts and resolution rates, and flags cases needing follow-up through risk-tiered dashboards. Designed the SQLite data model with safe migrations and isolated tests; found and fixed a schema bug that silently broke repeat-contact tracking.",
            tags: ["Python", "Streamlit", "SQLite", "Plotly", "Data Analytics"],
            link: ""
        },
        {
            title: "Predictive Revenue & Churn Intelligence Platform",
            description:
                "SaaS platform forecasting customer churn and revenue trends using ML microservices (FastAPI). Deployed in a cloud-native setup using Docker and Kubernetes for scalable model serving.Achieved 89% churn-risk classification accuracy and generated monthly revenue forecasts within ±7% error margin.",
            tags: ["Java", "Spring Boot", "React", "PostgreSQL", "FastAPI", "AI/ML","Docker", "Python"],
            link: ""
        },
        {
            title: "E-commerce Application",
            description:
                "Developed a complete e-commerce system with dynamic product search, automated email workflows, competitor price scraping, and a custom admin dashboard.Improved product search relevance by ~35%, automated 80% of manual catalog updates.",
            tags: ["Python", "Django", "SQLite", "Beautiful Soup"],
            link: ""
        },
        {
            title: "Machine Learning Model for Smoking Status Prediction",
            description:
                "Designed a machine learning pipeline to predict smoking status from biosignal features with cross-validated 97.3% accuracy and 95% F1-score. Reduced model inference time to <10 ms through feature optimization.",
            tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Machine Learning"],
            link: ""
        }
    ],
    otherProjects: [
        {
            title: "Web and Mobile School Transportation Application",
            description:
                "Built a web and mobile application enabling real-time bus tracking, optimized routes, and push notifications for parents and drivers. Reduced average route time by 12% and decreased parent “location uncertainty” complaints by ~40%.",
            tags: ["React.js", "React Native", "Spring Boot", "MySQL"],
            link: ""
        },
        {
            title: "Vehicle Rental Management System",
            description:
                "Built a full-featured vehicle rental system with web and desktop interfaces, managing clients, employees, vehicles, rentals, payments, and reporting. Implemented secure authentication, role-based access, PDF/QR code generation, and real-time availability tracking. Reduced booking errors by ~30% and improved administrative efficiency by ~35%.",
            tags: ["C#", "ASP.NET MVC", "WPF", "SQL Server"],
            link: ""
        },
        {
            title: "Creation of a Digital Management and Interaction Platform for MSC",
            description:
                "Built a web platform to manage members, pricing, activities, and internal roles for MSC. Reduced administrative workload by ~30% and improved data accuracy by ~25%.",
            tags: ["PHP", "JavaScript", "XAMPP", "MySQL"],
            link: ""
        }
    ]
};

export const experience = [
    {
        title: "Technical Support Agent - Telus (Smart Home Security)",
        location: "Casablanca, Morocco (On site)",
        description:
            "Resolve complex smart-home security issues (sensors, security panels, connected devices) live, in English and French, for non-technical customers. Drive first-contact resolution and minimize repeat contacts through structured ticket documentation and proactive follow-up on callbacks and technician dispatches. Built an internal analytics tool from my own ticket data to find recurring failure patterns.",
        date: "Mar 2026 - Present",
        tags: ["Technical Troubleshooting", "IoT / Smart Home", "Ticketing Workflows", "Customer Communication", "Python"]
    },
    {
        title: "Backend Developer Intern - PREAX",
        location: "Moscow, Russia (Remote)",
        description:
            "Developed backend features and RESTful APIs in PHP and Laravel, following MVC architecture and clean code standards, and optimized database queries for performance. Delivered assigned backend tasks within strict agile sprint deadlines in a remote team, turning written feature requirements into working, tested code.",
        date: "Jan 2026 - Mar 2026",
        tags: ["PHP", "Laravel", "REST APIs", "SQL", "Git"]
    },
    {
        title: "Backend/Platform Engineer - Three Sheep Information Technology",
        location:"Ningbo, China (Hybrid)",
        description:
            "Designed and implemented backend services for a production iGaming platform, including wallet management and payment workflows supporting crypto and fiat transactions, and deployed cloud infrastructure on Alibaba Cloud (ECS) with a focus on availability, performance, and data integrity.",
        date: "Jun 2025 - Feb 2026",
        tags: [
            "Angular",
            "Node.js",
            "Express.js",
            "HTML",
            "CSS",
            "JavaScript",
            "Git",
            "GitHub",
            "MongoDB"
        ]
    },
    {
        title: "Intern Full Stack Engineer - AliDanTek",
        location:"Marrakech, Morocco (On site)",
        description:
            "Built backend services for a business diagnostics platform, designing APIs and data pipelines that analyzed operational workflows in real time and generated automated recommendations, reducing manual reporting effort and improving decision turnaround.",
        date: "Feb 2024 - Aug 2024",
        tags: [
            "Next.js",
            "React.js",
            "Flask",
            "Python",
            "Node.js",
            "NestJS",
            "HTML",
            "CSS",
            "JavaScript",
            "TypeScript",
            "MySQL",
            "Jest",
            "Pytest",
            "GitHub",
            "Git",
            "UML",
            "Beautiful Soup"
        ]
    },
    {
        title: "Intern Full Stack Developer - OneDustry Technologies",
        location:"Casablanca, Morocco (On site)",
        description:
            "Developed RESTful backend APIs for a car service management system, handling core business logic and database transactions to support scheduling, customer tracking, and high-volume operational data.",
        date: "Jul 2023 - Sep 2023",
        tags: [
            "JavaScript",
            "GitHub",
            "Express.js",
            "MongoDB",
            "Git",
            "TypeScript",
            "React.js",
            "Node.js",
            "RESTful WebServices",
            "UML"
        ]
    },
    {
        title: "Intern Full Stack Developer - Intelicap SARL",
        location:"Marrakech, Morocco (Remote)",
        description:
            "Implemented backend components for a media streaming platform, focusing on service performance, data flow optimization, and system reliability to support smooth content delivery.",
        date: "Jul 2022 - Sep 2022",
        tags: [
            "JavaScript",
            "Laravel",
            "MySQL",
            "HTML",
            "CSS",
            "Bootstrap",
            "UML"
        ]
    }
];

export const education = [
    {
        institution: "Zhejiang Wanli University",
        location: "Ningbo, China",
        degree: "Chinese Language Program",
        date: "Sep 2024 - Jun 2025",
    },
    {
        institution: "Moroccan School of Engineering Sciences",
        location: "Marrakech, Morocco",
        degree: "Computer & Network Engineering specializing in Methods of IT Applied to Business Management",
        date: "Oct 2021 - Jul 2024",
    },
    {
        institution: "Moroccan School of Engineering Sciences",
        location: "Marrakech, Morocco",
        degree: "Program - Common Core",
        date: "Oct 2019 - Jul 2021",
    },
    {
        institution: "Youssef Ibn Tachfine",
        location: "Mirleft, Morocco",
        degree: "High school Diploma, Physics & Chemistry, with honors (well-mentioned)",
        date: "Sep 2018 - Jul 2019",
    }
];



export const certifications = [
    {
        title: "Building AI Applications with Watson APIs",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "2Q39SAFAA3F5"
    },
    {
        title: "Building AI Powered Chatbots Without Programming",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "6PAK56WVW3YK"
    },
    {
        title: "Developing AI Applications with Python and Flask",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "FWMK6UAMCAGD"
    },
    {
        title: "Generative AI: Introduction and Applications",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "NUR9W3ZW3Q33"
    },
    {
        title: "Generative AI: Prompt Engineering Basics",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "WXE9QWZKBYXS"
    },
    {
        title: "Introduction to Artificial Intelligence (AI)",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "SKP7XLMVUV95"
    },
    {
        title: "Préparer votre carrière dans l'IA générative",
        issuer: "Microsoft & LinkedIn",
        date: "Mar 2024"
    },
    {
        title: "Python for Data Science, AI & Development",
        issuer: "IBM",
        date: "Mar 2024",
        credentialId: "WTFGCPC9MQN6"
    },
    {
        title: "Machine Learning with Python",
        issuer: "IBM",
        date: "Dec 2023",
        credentialId: "VX7UBE47QM3H"
    },
    {
        title: "Building Scalable Java Microservices with Spring Boot and Spring Cloud",
        issuer: "Google Cloud Education",
        date: "Nov 2023",
        credentialId: "BCQ6CDTX5TBL"
    },
    {
        title: "Machine Learning for All",
        issuer: "University of London",
        date: "Oct 2023",
        credentialId: "PBCFCX963CB6"
    },
    {
        title: "Advanced React",
        issuer: "Meta",
        date: "Apr 2023",
        credentialId: "56ZA4665VV55"
    },
    {
        title: "21th Century Skills Essentials",
        issuer: "Honoris Educational Network",
        date: "Mar 2023"
    },
    {
        title: "Spécialisation DevOps, Cloud, and Agile Foundations",
        issuer: "IBM",
        date: "Mar 2023",
        credentialId: "QTD6X75ZSQMY"
    },
    {
        title: "Developing Back-End Apps with Node.js and Express",
        issuer: "IBM",
        date: "Feb 2023",
        credentialId: "TADWUHV9SZ2M"
    },
    {
        title: "Data Collection and Processing with Python",
        issuer: "University of Michigan",
        date: "May 2022",
        credentialId: "RGTEJED7S2TE"
    },
    {
        title: "Python Functions, Files, and Dictionaries",
        issuer: "University of Michigan",
        date: "May 2022",
        credentialId: "K6BL9B5V58LL"
    }
];
