const assetUrl = (fileName) => `${import.meta.env.BASE_URL}assets/${fileName}`;

export const portraitUrl = assetUrl("portrait.webp");

const qubid_image = assetUrl("qubid.webp");

const matrimony_image = assetUrl("matrimony.webp");

const travel_log_image = assetUrl("travel-log.webp");

export const projects = [
  {
    title: "Qubid",
    image: qubid_image,
    tags: ["React", "Spring", "PostgreSQL"],
    eli5: "A high-performance live auction platform built on Spring Boot, delivering real-time bidding, concurrent user handling, and data-driven player insights for competitive cricket team formation.",
    tech: "React frontend with Spring Boot backend for scalable order processing. PostgreSQL optimized for fast queries and reliable data management.",
    github : "https://github.com/yash-joshi-intern/qubid"
  },
  {
    title: "Matrimony",
    image: matrimony_image,
    tags: ["React", "Node", "MongoDB"],
    eli5: "A modern matrimony platform that simplifies partner discovery through smart matching and personalized preferences. Designed for secure, meaningful connections with a clean and intuitive user experience.",
    tech: "React-powered dynamic UI with Node.js event-driven backend handling real-time profile matching. MongoDB schema design optimized for flexible user data and fast preference-based queries at scale.",
    github : "https://github.com/patel-neil/Matrimony"
  },
  {
    title: "Travel Log",
    image: travel_log_image,
    tags: ["React", "Node", "MongoDB"],
    eli5: "A digital travel journal that lets users capture, organize, and relive their journeys. From logging destinations to storing memories and insights, it transforms trips into structured, shareable experiences.",
    tech: "React interactive frontend with Node.js APIs enabling seamless trip logging and media handling. MongoDB optimized for geo-based data and scalable storage of user travel histories and experiences.",
    github : "https://github.com/patel-neil/travel-log-mern"
  },
];

export const capabilityGroups = [
  {
    title: "Frontend",
    icon: "devices",
    color: "primary",
    skills: [
      ["React / Next.js", 85],
      ["Tailwind / Routing", 75],
    ],
  },
  {
    title: "Backend",
    icon: "terminal",
    color: "tertiary",
    skills: [
      ["Spring Boot / Java", 90],
      ["PostgreSQL ", 80],
    ],
  },
  {
    title: "Infrastructure",
    icon: "settings_suggest",
    color: "secondary",
    skills: [
      ["Docker / K8s", 10],
      ["CI/CD / AWS", 15],
    ],
  },
];

export const jobs = [
  {
    years: "2026 - Present",
    title: "Software Developer Intern @Bacancy Technologies",
    active: true,
    eli5:
      "Getting hands-on experience with real-world applications, learning how backend and frontend systems work together while building features and understanding scalable architectures.",
    tech: "Worked with React and Spring Boot to build and understand full-stack applications. Gained exposure to microservices architecture, REST APIs, and debugging real-world issues while following agile development practices.",
  },
  {
    years: "2022 - Present",
    title: "Under Graduation",
    flip: true,
    active : true,
    eli5: "Pursuing a degree in computer science, learning how software, algorithms, and systems work while building projects to apply that knowledge.",
    tech: "Studying data structures, algorithms, DBMS, OS, and web development. Building full-stack projects using React, Node.js, and MongoDB, along with problem-solving and coding practice.",
  },
  {
    years: "2020 - 2022",
    title: "Higher Secondary Education",
    eli5: "Completed school education with a focus on science, where the foundation for logical thinking and programming began.",
    tech: "Focused on Mathematics and Science fundamentals. Started programming basics and developed analytical and problem-solving skills.",
  },
];
