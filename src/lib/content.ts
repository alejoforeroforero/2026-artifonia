export const siteConfig = {
  name: "Artifonia",
  description:
    "Plataformas tecnológicas para fortalecer la educación musical y artística en Latinoamérica.",
  url: "https://artifonia.com",
};

export const navLinks = [
  { label: "Inicio", href: "#" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Misión", href: "#mision" },
  { label: "Contacto", href: "#contacto" },
];

export const heroContent = {
  title: "Plataformas tecnológicas para la educación musical en Latinoamérica",
  subtitle:
    "Desarrollamos herramientas digitales que conectan comunidades, preservan tradiciones sonoras y transforman la forma en que se enseña y aprende música en la región.",
  cta: {
    primary: "Conocer proyectos",
    secondary: "Nuestra misión",
  },
};

export const stats = [
  {
    value: "2",
    label: "Plataformas activas",
    description: "Proyectos en desarrollo continuo con impacto real.",
    colSpan: 2,
  },
  {
    value: "5+",
    label: "Países alcanzados",
    description: "Presencia en Colombia, México, Chile, Argentina y más.",
    colSpan: 1,
  },
  {
    value: "100%",
    label: "Open source",
    description: "Código abierto para la comunidad educativa.",
    colSpan: 1,
  },
  {
    value: "♪",
    label: "Enfoque musical",
    description: "Tecnología diseñada específicamente para la educación artística.",
    colSpan: 1,
  },
  {
    value: "∞",
    label: "Compromiso",
    description: "Construcción continua de herramientas para docentes y estudiantes.",
    colSpan: 1,
  },
  {
    value: "2025",
    label: "Fundación",
    description: "Un proyecto joven con visión a largo plazo.",
    colSpan: 2,
  },
];

export const projects = [
  {
    name: "Progresiones",
    fullName: "Progresiones",
    description:
      "Plataforma educativa para reconocer y comprender progresiones armónicas de la música latina a través de ejercicios interactivos y grabaciones reales del repertorio.",
    icon: "Music" as const,
    href: "/proyectos/progresiones",
  },
  {
    name: "Mapasonoro",
    fullName: "Mapasonoro",
    description:
      "Ecosistema de mapas interactivos que documenta y preserva las tradiciones sonoras de Latinoamérica, conectando comunidades musicales a través de la geografía.",
    icon: "MapPin" as const,
    href: "/proyectos/mapasonoro",
  },
];

export const progresionesPage = {
  name: "Progresiones",
  url: "https://progresiones.alejoforero.com/",
  tagline:
    "Reconoce y comprende progresiones armónicas de la música latina a través de ejercicios prácticos y grabaciones reales del repertorio.",
  description:
    "Progresiones es una plataforma educativa diseñada para que estudiantes y docentes de música aprendan a identificar las progresiones armónicas más comunes en los géneros de la música latina. A través de módulos organizados por género — salsa, bambuco, cumbia, rock, vallenato — cada lección combina ejercicios interactivos con fragmentos de grabaciones reales, permitiendo entrenar el oído en contextos musicales auténticos.",
  features: [
    {
      title: "Aprendizaje por género",
      description:
        "Módulos dedicados a salsa, bambuco, cumbia, rock y vallenato, cada uno con sus progresiones características.",
    },
    {
      title: "Grabaciones reales",
      description:
        "Ejercicios basados en fragmentos del repertorio real, no en ejemplos sintéticos.",
    },
    {
      title: "Ejercicios interactivos",
      description:
        "Práctica activa para entrenar el reconocimiento armónico de forma progresiva.",
    },
    {
      title: "Pensado para docentes",
      description:
        "Herramienta de apoyo para la enseñanza de armonía en contextos latinoamericanos.",
    },
  ],
};

export const mapasonoroPage = {
  name: "Mapasonoro",
  tagline:
    "Un ecosistema de mapas interactivos que explora y preserva las tradiciones musicales de Latinoamérica.",
  description:
    "Mapasonoro es una iniciativa que reúne proyectos cartográficos musicales bajo un mismo paraguas. Cada mapa conecta artistas, géneros y territorios, permitiendo explorar la riqueza sonora de la región desde una perspectiva geográfica y cultural.",
  projects: [
    {
      name: "Mapa Salsero",
      url: "https://mapasalsero.vercel.app/",
      description:
        "Atlas geográfico de la salsa en América. Explora artistas, discografías, canciones y artículos organizados en un mapa interactivo que recorre la historia y geografía del género.",
    },
    {
      name: "Mapasonoro",
      url: "https://mapasonoro.vercel.app/",
      description:
        "Mapa interactivo de las tradiciones sonoras de Latinoamérica. Documenta y conecta músicas, instrumentos y expresiones culturales a lo largo del continente.",
    },
  ],
};

export const missionContent = {
  title: "Nuestra misión",
  text: "Creemos que la tecnología puede ser un puente para democratizar la educación musical y artística en Latinoamérica. En Artifonia, construimos plataformas abiertas que empoderan a docentes, estudiantes y comunidades para preservar, compartir y transformar sus tradiciones sonoras. Nuestro compromiso es crear herramientas accesibles, culturalmente relevantes y diseñadas con y para las personas que las usan.",
};

export const footerContent = {
  copyright: `© ${new Date().getFullYear()} Artifonia. Todos los derechos reservados.`,
  links: [
    { label: "GitHub", href: "https://github.com/artifonia" },
    { label: "Contacto", href: "#contacto" },
  ],
};
