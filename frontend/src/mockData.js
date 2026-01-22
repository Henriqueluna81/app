// Mock data for Henrique Luna's Portfolio

export const personalInfo = {
  name: "Henrique Luna",
  fullName: "Henrique Luna da Silva",
  title: "Desenvolvedor Full Stack",
  subtitle: "Especialista em IA e Análise de Dados",
  bio: "Desenvolvedor apaixonado por criar soluções inteligentes que transformam dados em insights valiosos. Com experiência em inteligência artificial e desenvolvimento full stack, construo aplicações que fazem a diferença.",
  location: "Brasil",
  email: "henrique.luna@email.com",
  linkedin: "https://linkedin.com/in/henriqueluna",
  github: "https://github.com/henriqueluna",
  instagram: "https://instagram.com/henriqueluna"
};

export const aboutMe = {
  introduction: "Sou desenvolvedor full stack com forte foco em inteligência artificial e análise de dados. Minha jornada na tecnologia começou com a curiosidade de entender como sistemas inteligentes podem resolver problemas complexos do mundo real.",
  objectives: [
    "Desenvolver soluções inovadoras utilizando IA e Machine Learning",
    "Contribuir para projetos que impactam positivamente a vida das pessoas",
    "Continuar aprendendo e me especializando em tecnologias emergentes",
    "Compartilhar conhecimento e colaborar com a comunidade tech"
  ],
  experiences: [
    {
      id: 1,
      role: "Desenvolvedor Full Stack",
      company: "Empresa de Telecomunicação",
      period: "2023 - Atual",
      description: "Desenvolvimento de agentes inteligentes de WhatsApp utilizando Langchain e Python para automação de atendimento. Criação de dashboard React para gestão de chamados e análise de métricas.",
      technologies: ["Python", "Langchain", "React", "WhatsApp API", "Machine Learning"]
    },
    {
      id: 2,
      role: "Desenvolvedor Full Stack",
      company: "Projetos Freelance",
      period: "2022 - 2023",
      description: "Desenvolvimento de aplicações web personalizadas, APIs RESTful e sistemas de análise de dados para diversos clientes.",
      technologies: ["React", "Node.js", "Python", "MongoDB", "PostgreSQL"]
    },
    {
      id: 3,
      role: "Desenvolvedor Junior",
      company: "Startup de Tecnologia",
      period: "2021 - 2022",
      description: "Participação no desenvolvimento de plataforma web, manutenção de código e implementação de novas features.",
      technologies: ["JavaScript", "React", "Node.js", "MySQL"]
    }
  ],
  education: [
    {
      id: 1,
      degree: "Pós-Graduação em Inteligência Artificial",
      institution: "Instituição de Ensino Superior",
      period: "2024 - Cursando",
      description: "Especialização em Machine Learning, Deep Learning, Processamento de Linguagem Natural e Visão Computacional."
    },
    {
      id: 2,
      degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      institution: "Instituição de Ensino Superior",
      period: "2019 - 2021",
      description: "Formação completa em desenvolvimento de software, banco de dados, engenharia de software e gestão de projetos."
    }
  ],
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "SQL"],
    frontend: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    backend: ["FastAPI", "Node.js", "Express", "Django"],
    ai: ["Langchain", "OpenAI API", "TensorFlow", "Scikit-learn", "Pandas", "NumPy"],
    databases: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
    tools: ["Git", "Docker", "AWS", "Postman", "Jupyter Notebook"]
  }
};

export const projects = [
  {
    id: 1,
    title: "Agentes WhatsApp com IA",
    description: "Sistema de atendimento automatizado usando Langchain e Python para empresa de telecomunicação. Agentes inteligentes capazes de responder dúvidas, abrir chamados e fornecer suporte técnico.",
    technologies: ["Python", "Langchain", "WhatsApp API", "OpenAI", "FastAPI"],
    category: "IA & Automação",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80",
    featured: true,
    link: "#"
  },
  {
    id: 2,
    title: "Dashboard de Chamados",
    description: "Sistema web de gestão de chamados técnicos com análise de métricas em tempo real, gráficos interativos e relatórios automatizados para empresa de telecomunicação.",
    technologies: ["React", "TypeScript", "Chart.js", "Material-UI", "Node.js"],
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    featured: true,
    link: "#"
  },
  {
    id: 3,
    title: "Sistema de Análise Preditiva",
    description: "Plataforma de machine learning para análise preditiva de dados empresariais, com modelos de classificação e regressão para previsão de tendências.",
    technologies: ["Python", "TensorFlow", "Pandas", "React", "MongoDB"],
    category: "Machine Learning",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    featured: true,
    link: "#"
  },
  {
    id: 4,
    title: "API de Processamento de Linguagem Natural",
    description: "API RESTful para análise de sentimentos, extração de entidades e classificação de textos usando modelos de NLP avançados.",
    technologies: ["Python", "FastAPI", "spaCy", "Transformers", "Docker"],
    category: "IA & API",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80",
    featured: false,
    link: "#"
  },
  {
    id: 5,
    title: "Plataforma E-commerce Full Stack",
    description: "Sistema completo de e-commerce com carrinho de compras, pagamentos integrados, painel administrativo e gestão de estoque.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Stripe"],
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    featured: false,
    link: "#"
  },
  {
    id: 6,
    title: "Sistema de Recomendação",
    description: "Engine de recomendação personalizada usando algoritmos de filtragem colaborativa e aprendizado profundo para sugestões precisas.",
    technologies: ["Python", "PyTorch", "FastAPI", "Redis", "React"],
    category: "Machine Learning",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
    featured: false,
    link: "#"
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/henriqueluna",
    icon: "github"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/henriqueluna",
    icon: "linkedin"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/henriqueluna",
    icon: "instagram"
  },
  {
    name: "Email",
    url: "mailto:henrique.luna@email.com",
    icon: "mail"
  }
];
