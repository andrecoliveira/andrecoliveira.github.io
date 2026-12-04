// Shared content for both resume variations, bilingual PT/EN
// ATUALIZADO — posicionamento único: Senior Staff Software Engineer | Tech Lead Frontend & Mobile
// Alinhado com currículo e LinkedIn: NextGen/Seu Porteiro no topo, Magalu como Tech Lead,
// LAMPP-IT (2015–2016) e Instituto Atlântico a partir de 2008.

const RESUME = {
  name: "André Oliveira",
  fullName: "André Corrêa de Oliveira",
  email: "coliveira.andre@gmail.com",
  location: { en: "Fortaleza, Brazil · Remote", pt: "Fortaleza, Brasil · Remoto" },
  nationality: { en: "Brazilian", pt: "Brasileiro" },
  github: "github.com/andrecoliveira",
  linkedin: "linkedin.com/in/perfil-andreoliveira",

  hero: {
    role: {
      en: ["Senior Staff Engineer", "Tech Lead", "Frontend & Mobile"],
      pt: ["Senior Staff Engineer", "Tech Lead", "Frontend & Mobile"],
    },
    tagline: {
      en: "18+ years building Frontend and Mobile products — from system design to production.",
      pt: "Mais de 18 anos construindo produtos Frontend e Mobile — do system design à produção.",
    },
    available: {
      en: "Open to remote Staff Engineer and Tech Lead roles",
      pt: "Aberto a vagas remotas de Staff Engineer e Tech Lead",
    },
  },

  about: {
    en: [
      "I'm a Senior Staff Software Engineer and Frontend & Mobile Tech Lead, with 18+ years building products — from interaction design, where I started, to systems architecture in production.",
      "My largest-scale work was ID Magalu, Magazine Luiza's centralized authentication: millions of authentications per day, 10+ products served, and a squad of 8 engineers under my frontend technical leadership. At Moray AI, I was the technical reference for a field app that works predominantly offline, and I designed the app-to-API sync to withstand low connectivity.",
      "Today I build Seu Porteiro on my own — a condominium management platform already in real operation: product, design, database, web, mobile app, gate-hardware integration and store publishing. It's where I bring everything together — and where I use AI both in the engineering process and inside the product.",
      "I work with recorded decisions: specs and ADRs make technical choices outlive whoever made them. And I treat mentoring and code review as multipliers, not approval gates.",
    ],
    pt: [
      "Sou Senior Staff Software Engineer e Tech Lead de Frontend e Mobile, com mais de 18 anos construindo produtos — do design de interação, onde comecei, à arquitetura de sistemas em produção.",
      "Meu trabalho de maior escala foi o ID Magalu, a autenticação centralizada do ecossistema Magazine Luiza: milhões de autenticações por dia, mais de 10 produtos atendidos e uma squad de 8 pessoas sob minha liderança técnica no frontend. Na Moray AI, fui a referência técnica de um aplicativo de campo que funciona predominantemente offline, e desenhei a sincronização entre app e API para resistir à baixa conectividade.",
      "Hoje construo sozinho o Seu Porteiro, uma plataforma de gestão condominial que já está em operação real: faço produto, design, banco de dados, web, aplicativo, integração com hardware de portaria e publicação nas lojas. É onde junto tudo o que aprendi — e onde uso inteligência artificial tanto no processo de engenharia quanto dentro do produto.",
      "Trabalho com decisões registradas: especificações e ADRs fazem as escolhas técnicas sobreviverem a quem as tomou. E trato mentoria e revisão de código como multiplicadores, não como etapa de aprovação.",
    ],
  },

  skillLevels: [
    { name: "React", level: "Professional", pt: "Profissional" },
    { name: "TypeScript", level: "Advanced", pt: "Avançado" },
    { name: "React Native", level: "Advanced", pt: "Avançado" },
    { name: "Next.js", level: "Advanced", pt: "Avançado" },
    { name: "System Design", level: "Advanced", pt: "Avançado" },
    { name: "Node.js", level: "Intermediate", pt: "Intermediário" },
  ],

  skillGroups: {
    en: [
      {
        title: "Frontend & Mobile",
        items: ["React", "Next.js", "React Native", "Expo (EAS, OTA updates)", "PWA", "Web Push", "App Store & Google Play publishing", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind", "Storybook", "Design Systems"],
      },
      {
        title: "Architecture",
        items: ["System Design", "Multi-tenant SaaS", "PostgreSQL with RLS", "Offline-first", "Clean Architecture", "SOLID", "Design Patterns", "REST", "GraphQL", "OAuth 2.0 / OpenID Connect", "Node.js", "Python/FastAPI", "Supabase"],
      },
      {
        title: "Applied AI",
        items: ["AI-agent engineering guided by SPECs and ADRs", "RAG with pgvector and hybrid search", "Computer vision", "LLM integration"],
      },
      {
        title: "Performance",
        items: ["Lazy Loading", "Code Splitting", "Tree Shaking", "Bundle Splitting", "Core Web Vitals", "CDN", "Edge", "Caching", "Hydration"],
      },
      {
        title: "Quality & Operations",
        items: ["Jest", "Vitest", "Testing Library", "Cypress", "Playwright", "GitHub Actions", "GitLab Runner", "Docker", "Kubernetes", "Argo CD", "Sentry", "Datadog", "Grafana", "Prometheus", "OpenTelemetry"],
      },
      {
        title: "Leadership",
        items: ["Tech Lead", "Squad Leader", "Scrum Master", "Mentoring", "Code Review", "Technical Governance"],
      },
    ],
    pt: [
      {
        title: "Frontend & Mobile",
        items: ["React", "Next.js", "React Native", "Expo (EAS, atualizações OTA)", "PWA", "Web Push", "Publicação na App Store e no Google Play", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind", "Storybook", "Design Systems"],
      },
      {
        title: "Arquitetura",
        items: ["System Design", "SaaS multi-tenant", "PostgreSQL com RLS", "Offline-first", "Clean Architecture", "SOLID", "Design Patterns", "REST", "GraphQL", "OAuth 2.0 / OpenID Connect", "Node.js", "Python/FastAPI", "Supabase"],
      },
      {
        title: "IA aplicada",
        items: ["Engenharia com agentes de IA guiada por SPECs e ADRs", "RAG com pgvector e busca híbrida", "Visão computacional", "Integração com LLMs"],
      },
      {
        title: "Performance",
        items: ["Lazy Loading", "Code Splitting", "Tree Shaking", "Bundle Splitting", "Core Web Vitals", "CDN", "Edge", "Caching", "Hydration"],
      },
      {
        title: "Qualidade & Operação",
        items: ["Jest", "Vitest", "Testing Library", "Cypress", "Playwright", "GitHub Actions", "GitLab Runner", "Docker", "Kubernetes", "Argo CD", "Sentry", "Datadog", "Grafana", "Prometheus", "OpenTelemetry"],
      },
      {
        title: "Liderança",
        items: ["Tech Lead", "Squad Leader", "Scrum Master", "Mentoria", "Revisão de código", "Governança técnica"],
      },
    ],
  },

  projects: [
    {
      name: "Seu Porteiro",
      org: { en: "NextGen Digital Brasil", pt: "NextGen Digital Brasil" },
      role: { en: "Founder & Fullstack Software Engineer", pt: "Founder & Fullstack Software Engineer" },
      period: "2026 — Present",
      periodPt: "2026 — Atual",
      status: { en: "In real operation since Nov/2026", pt: "Em operação real desde nov/2026" },
      description: {
        en: "Multi-tenant condominium management platform unifying gatehouse, administration and resident communication — replacing notebooks, WhatsApp and spreadsheets. Built by one person, from product to store publishing, already operating in a condominium with two gatehouses.",
        pt: "Plataforma multi-tenant de gestão condominial que unifica portaria, administração e comunicação com moradores, substituindo cadernos, WhatsApp e planilhas. Desenvolvida por uma pessoa só, do produto à publicação nas lojas, e já operando em um condomínio com duas portarias.",
      },
      bullets: {
        en: [
          "Resident app in React Native and Expo, published on the App Store and Google Play, with OTA updates via EAS and automatic minimum-version blocking",
          "Gatehouse as a PWA installed on a tablet or phone, with Web Push on the Android lock screen — chosen for shared tablets and instant updates, without depending on the stores",
          "Main application in Next.js: manager dashboard, gatehouse lobby, administration and public pages, with visitor access, parcels, shifts, bookings with inspection, incidents with SLA and assemblies with voting",
          "Architecture on Supabase/Postgres with business rules in the database (RLS, triggers and RPCs with SQL tests), Realtime, web and native push and Sentry; integration with Control iD facial readers and Linear MG3000 controllers via a Node service on a dedicated VPS",
          "AI inside the product: computer vision that reads parcel labels and fills in the record, and AURA, a RAG assistant over the condominium's documents (pgvector and hybrid search)",
        ],
        pt: [
          "App do morador em React Native e Expo, publicado na App Store e no Google Play, com atualizações OTA via EAS e bloqueio automático de versão mínima",
          "Portaria como PWA instalada em tablet ou celular, com Web Push em tela bloqueada no Android — escolhida para tablets compartilhados e atualização imediata, sem depender das lojas",
          "Aplicação principal em Next.js: painel do síndico, lobby da portaria, administração e páginas públicas, com acesso de visitantes, encomendas, turnos, reservas com vistoria, ocorrências com SLA e assembleias com votação",
          "Arquitetura em Supabase/Postgres com regras de negócio no banco (RLS, triggers e RPCs com testes SQL), Realtime, push web e nativo e Sentry; integração com leitores faciais Control iD e controladoras Linear MG3000 via serviço Node em VPS própria",
          "IA no produto: visão computacional que lê etiquetas de encomendas e preenche o registro, e o AURA, assistente RAG sobre os documentos do condomínio (pgvector e busca híbrida)",
        ],
      },
      skills: ["React Native", "Expo (EAS)", "PWA", "Next.js", "React", "TypeScript", "Supabase (Postgres, Auth, Realtime)", "pgvector", "Node.js", "Sentry"],
    },
    {
      name: "ID Magalu",
      org: { en: "Magalu Cloud — Magazine Luiza", pt: "Magalu Cloud — Magazine Luiza" },
      role: { en: "Tech Lead Frontend", pt: "Tech Lead Frontend" },
      period: "2022 — 2025",
      periodPt: "2022 — 2025",
      status: { en: "", pt: "" },
      description: {
        en: "Identity, authentication and authorization platform (OAuth 2.0 / OpenID Connect) used by 10+ products across the group, with millions of authentications per day. I led the frontend of a squad of 8, owning interface architecture, technical quality and delivery cadence.",
        pt: "Plataforma de identidade, autenticação e autorização (OAuth 2.0 / OpenID Connect) usada por mais de 10 produtos do grupo, com milhões de autenticações por dia. Liderança do frontend de uma squad de 8 pessoas, com responsabilidade pela arquitetura das interfaces, pela qualidade técnica e pelo ritmo de entrega.",
      },
      bullets: {
        en: [
          "Modular interfaces in React and TypeScript, shared across the ecosystem's products",
          "End-to-end tests with Cypress and Playwright integrated into CI, catching regressions before deploy and reducing production bugs",
          "Build pipeline optimization with Webpack and Rollup, reducing application packaging time",
          "Observability with Sentry and Grafana in the squad — alerts, metrics and error tracking as the basis for production decisions",
          "Adoption of Storybook as the project standard, easing onboarding; deployment work with Argo CD on Kubernetes",
        ],
        pt: [
          "Interfaces modulares em React e TypeScript, compartilhadas entre os produtos do ecossistema",
          "Testes de ponta a ponta com Cypress e Playwright integrados ao CI, detectando regressões antes do deploy e reduzindo bugs em produção",
          "Otimização do pipeline de build com Webpack e Rollup, reduzindo o tempo de empacotamento da aplicação",
          "Observabilidade com Sentry e Grafana na squad — alertas, métricas e rastreamento de erros como base das decisões em produção",
          "Adoção do Storybook como padrão do projeto, facilitando o onboarding; atuação no deploy com Argo CD em Kubernetes",
        ],
      },
      skills: ["React", "TypeScript", "Webpack", "Rollup", "Cypress", "Playwright", "Jest", "Storybook", "Sentry", "Grafana", "Argo CD", "Kubernetes", "Docker"],
    },
    {
      name: "Moray AI — Field App",
      org: { en: "Moray AI", pt: "Moray AI" },
      role: { en: "Mobile Developer & Frontend Developer", pt: "Mobile Developer & Frontend Developer" },
      period: "2025 — 2026",
      periodPt: "2025 — 2026",
      status: { en: "", pt: "" },
      description: {
        en: "Agrotech using machine learning to detect crop pests. I was the technical reference for the main app, used by field agents in predominantly offline conditions.",
        pt: "Agrotech que usa machine learning para detectar pragas em lavouras. Referência técnica do aplicativo principal, usado por agentes de campo em condições predominantemente offline.",
      },
      bullets: {
        en: [
          "End-to-end system design of the offline-first sync between app and API (React Native and WatermelonDB), focused on resilience in low connectivity",
          "Backend adjustments in Python/FastAPI to reduce payloads and unnecessary round-trips during field sync",
          "Observability with Sentry (Session Replay and custom breadcrumbs) and Datadog RUM, with dashboards, alerts, performance metrics and usage funnels guiding the team's priorities",
          "Introduction of the AI-agent engineering process, with SPECs and ADRs as shared contracts and an architecture decision record",
        ],
        pt: [
          "System design de ponta a ponta da sincronização offline-first entre app e API (React Native e WatermelonDB), com foco em resiliência em baixa conectividade",
          "Ajustes no backend em Python/FastAPI para reduzir payloads e chamadas desnecessárias na sincronização em campo",
          "Observabilidade com Sentry (Session Replay e breadcrumbs customizados) e Datadog RUM, com dashboards, alertas, métricas de performance e funis de uso orientando as prioridades do time",
          "Introdução do processo de engenharia com agentes de IA, com SPECs e ADRs como contratos compartilhados e registro das decisões de arquitetura",
        ],
      },
      skills: ["React Native", "Expo", "React", "Vite", "TypeScript", "Python/FastAPI", "WatermelonDB", "Sentry", "Datadog RUM", "Auth0", "Mapbox"],
    },
    {
      name: "Delfos — Energy Dashboard & Mobile App",
      org: { en: "Delfos Intelligent Maintenance", pt: "Delfos Intelligent Maintenance" },
      role: { en: "Frontend Developer & Mobile Developer · Squad Leader", pt: "Frontend Developer & Mobile Developer · Squad Leader" },
      period: "2019 — 2022",
      periodPt: "2019 — 2022",
      status: { en: "", pt: "" },
      description: {
        en: "Intelligent maintenance for wind and solar farms. I acted as Squad Leader and Scrum Master of a 6-person multidisciplinary team, with planning, agile rituals and hands-on coding.",
        pt: "Manutenção inteligente para parques eólicos e solares. Atuação como Squad Leader e Scrum Master de um time multidisciplinar de 6 pessoas, com planejamento, rituais ágeis e atuação direta no código.",
      },
      bullets: {
        en: [
          "Web dashboard with real-time and historical data from wind and solar farms, in React, TypeScript and GraphQL/Apollo, for end customers",
          "Development and maintenance of the React Native app, with behavior analytics, crash reporting and personalized push notifications",
        ],
        pt: [
          "Dashboard web com dados em tempo real e históricos de parques eólicos e solares, em React, TypeScript e GraphQL/Apollo, para clientes finais",
          "Desenvolvimento e manutenção do aplicativo React Native, com analytics de comportamento, crash reporting e push personalizado",
        ],
      },
      skills: ["React", "React Native", "TypeScript", "GraphQL/Apollo Client", "Firebase", "Amazon Cognito", "Amazon S3", "Jest", "Webpack"],
    },
  ],

  experience: [
    {
      company: "NextGen Digital Brasil",
      period: "May 2026 — Present",
      periodPt: "mai/2026 — atual",
      role: { en: "Founder & Fullstack Software Engineer", pt: "Founder & Fullstack Software Engineer" },
      description: {
        en: "Personal project, built entirely on my own: Seu Porteiro, a multi-tenant condominium management platform unifying gatehouse, administration and resident communication, replacing notebooks, WhatsApp and spreadsheets. I own product, design, database, web, app, hardware integration and store publishing. First condominium in real operation since Nov/2026, with two gatehouses.",
        pt: "Projeto pessoal, desenvolvido sozinho, sem equipe: Seu Porteiro, plataforma multi-tenant de gestão condominial que unifica portaria, administração e comunicação com moradores, substituindo cadernos, WhatsApp e planilhas. Fiz produto, design, banco, web, app, integração de hardware e publicação nas lojas. Primeiro condomínio em operação real desde nov/2026, com duas portarias.",
      },
      bullets: {
        en: [
          "Published the resident app in React Native and Expo on the App Store and Google Play, with OTA updates via EAS and automatic minimum-version blocking",
          "Delivered the gatehouse as a PWA installed on a tablet or phone, with Web Push on the Android lock screen — chosen for shared tablets and instant updates without depending on the stores",
          "Built the main application in Next.js (manager dashboard, gatehouse lobby, admin and public pages): visitor access, parcels, shifts and gatehouse log, bookings with inspection, incidents with SLA, assemblies with voting and multiple gatehouses per condominium",
          "Defined the architecture on Supabase/Postgres with business rules in the database (RLS, triggers, RPCs with SQL tests), Realtime, web and native push and Sentry; integrated Control iD facial readers and Linear MG3000 controllers via a Node service on a dedicated VPS",
          "Applied AI inside the product, with computer vision reading parcel labels and filling in the record, and AURA, a RAG assistant over the condominium's documents (pgvector, hybrid search); in the process, agents produce spec, plan, tests and implementation, reviewed by specialized agents before each PR",
        ],
        pt: [
          "Publiquei o app do morador em React Native e Expo na App Store e no Google Play, com atualizações OTA via EAS e bloqueio automático de versão mínima",
          "Entreguei a portaria como PWA instalada em tablet ou celular, com Web Push em tela bloqueada no Android, escolhida para tablets compartilhados e atualização imediata sem depender das lojas",
          "Construí a aplicação principal em Next.js (painel do síndico, lobby da portaria, admin e páginas públicas): acesso de visitantes, encomendas, turnos e livro da portaria, reservas com vistoria, ocorrências com SLA, assembleias com votação e múltiplas portarias por condomínio",
          "Defini a arquitetura em Supabase/Postgres com regras de negócio no banco (RLS, triggers, RPCs com testes SQL), Realtime, push web e nativo e Sentry; integrei leitores faciais Control iD e controladoras Linear MG3000 via serviço Node em VPS própria",
          "Apliquei IA no produto, com visão computacional que lê etiquetas de encomendas e preenche o registro e o AURA, assistente RAG sobre documentos do condomínio (pgvector, busca híbrida); no processo, agentes geram spec, plano, testes e implementação, com revisão por agentes especializados antes de cada PR",
        ],
      },
      skills: ["React Native", "Expo (EAS)", "PWA", "Web Push", "Next.js", "React", "TypeScript", "Supabase (Postgres, Auth, Realtime)", "pgvector", "Node.js", "Sentry"],
    },
    {
      company: "Moray AI",
      period: "Sep 2025 — Apr 2026",
      periodPt: "set/2025 — abr/2026",
      role: { en: "Mobile Developer & Frontend Developer", pt: "Mobile Developer & Frontend Developer" },
      description: {
        en: "Acted as front-end technical reference at Moray AI, an agrotech using machine learning for pest detection in crops. Responsible for the development and evolution of the main product — an app used by field agents in predominantly offline conditions.",
        pt: "Atuei como referência técnica front-end na Moray AI, uma agrotech que usa machine learning para detecção de pragas em lavouras. Fui responsável pelo desenvolvimento e evolução do produto principal — um aplicativo usado por agentes de campo em condições predominantemente offline.",
      },
      bullets: {
        en: [
          "Structured the end-to-end system design of the sync layer between app and API, prioritizing resilience in low-connectivity environments",
          "Implemented targeted backend improvements to optimize app/server communication, reducing payloads and unnecessary round-trips",
          "Configured Sentry with Session Replay and custom Breadcrumbs, delivering real visibility into field agents' behavior",
          "Implemented Datadog RUM with performance metrics and usage funnels that now guide the engineering team's priorities",
          "Created dashboards and alerts that consolidated observability as part of the team's decision process",
          "Introduced the AI-native engineering process, structuring SPECs and ADRs as shared contracts between agents and the team",
        ],
        pt: [
          "Estruturei o system design end-to-end da camada de sincronização entre app e API, priorizando resiliência em ambientes de baixa conectividade",
          "Implementei melhorias pontuais no backend para otimizar a comunicação app/servidor, diminuindo payloads e round-trips desnecessários",
          "Configurei o Sentry com Session Replay e Breadcrumbs customizados, entregando visibilidade real do comportamento dos agentes de campo",
          "Implementei o Datadog RUM com métricas de performance e funis de uso, que passaram a orientar as prioridades do time de engenharia",
          "Criei dashboards e alertas que consolidaram a observabilidade como parte do processo de decisão do time",
          "Introduzi o processo de engenharia AI-native, estruturando SPECs e ADRs como contratos compartilhados entre agentes e o time",
        ],
      },
      skills: ["React Native", "Expo", "Vite", "React", "TypeScript", "Python/FastAPI", "Watermelon DB", "Sentry", "Datadog RUM", "Auth0", "Mapbox"],
    },
    {
      company: "Magalu Cloud — Magazine Luiza",
      period: "Feb 2022 — Aug 2025",
      periodPt: "fev/2022 — ago/2025",
      role: { en: "Tech Lead Frontend", pt: "Tech Lead Frontend" },
      description: {
        en: "ID Magalu: Magazine Luiza's centralized authentication (OAuth 2.0 / OpenID Connect), with millions of authentications per day across 10+ products. I led the frontend of a squad of 8 people, owning interface architecture, technical quality and delivery cadence.",
        pt: "ID Magalu: autenticação centralizada do ecossistema Magazine Luiza (OAuth 2.0 / OpenID Connect), com milhões de autenticações por dia em mais de 10 produtos. Liderei o frontend de uma squad de 8 pessoas, com responsabilidade pela arquitetura das interfaces, pela qualidade técnica e pelo ritmo de entrega.",
      },
      bullets: {
        en: [
          "Led the squad's frontend, building modular interfaces with React and TypeScript shared across the ecosystem's products",
          "With the team, introduced end-to-end tests with Cypress and Playwright integrated into CI, catching regressions before deploy and reducing production bugs",
          "Optimized the build pipeline with Webpack and Rollup, improving application packaging time",
          "Owned Sentry and Grafana configuration in the squad — alerts, metrics and error tracking that guided engineering decisions in production",
          "Helped adopt Storybook as the project standard, facilitating new team members' onboarding",
          "Worked on application deployment with Argo CD in a Kubernetes environment",
        ],
        pt: [
          "Liderei o frontend da squad, construindo interfaces modulares com React e TypeScript compartilhadas entre os produtos do ecossistema",
          "Com o time, introduzi testes de ponta a ponta com Cypress e Playwright integrados ao CI, detectando regressões antes do deploy e reduzindo bugs em produção",
          "Otimizei o pipeline de build com Webpack e Rollup, melhorando o tempo de empacotamento da aplicação",
          "Fui responsável pela configuração do Sentry e Grafana na squad — alertas, métricas e rastreamento de erros que passaram a orientar as decisões do time em produção",
          "Ajudei a adotar o Storybook como padrão do projeto, facilitando o onboarding de novos membros no time",
          "Atuei no deploy da aplicação com Argo CD em ambiente Kubernetes",
        ],
      },
      skills: ["React", "TypeScript", "Webpack", "Rollup", "Cypress", "Playwright", "Jest", "Sentry", "Grafana", "Argo CD", "Kubernetes", "Docker", "Storybook"],
    },
    {
      company: "Delfos Intelligent Maintenance",
      period: "Apr 2019 — Jan 2022",
      periodPt: "abr/2019 — jan/2022",
      role: { en: "Frontend Developer & Mobile Developer · Squad Leader", pt: "Frontend Developer & Mobile Developer · Squad Leader" },
      description: {
        en: "After returning to Brazil in March 2019, I joined Delfos as Squad Leader and Scrum Master, responsible for the organization, planning and structuring of agile processes in a six-person multidisciplinary team, including developers and testers. Beyond squad leadership, I actively worked on the development of the applications.",
        pt: "Após retornar ao Brasil em março de 2019, integrei a equipe da Delfos como Squad Leader e Scrum Master, sendo responsável pela organização, planejamento das atividades e estruturação de processos ágeis em um time multidisciplinar composto por seis profissionais, incluindo desenvolvedores e testadores. Além da liderança da squad, atuei ativamente no desenvolvimento dos aplicativos.",
      },
      bullets: {
        en: [
          "Implementation of a web dashboard for real-time and historical data visualization of wind and solar farms, providing precise and efficient insights for end customers",
          "Development and maintenance of the mobile application. Implemented metrics for behavior and satisfaction analysis, as well as crash reporting tools, enabling fast identification and correction of failures. Personalized push notifications were also incorporated, directly contributing to increased user engagement and retention",
        ],
        pt: [
          "Implementação de um dashboard web para visualização de dados em tempo real e históricos de parques eólicos e solares, proporcionando insights precisos e eficientes para os clientes finais",
          "Desenvolvimento e manutenção do aplicativo móvel. Foram implementadas métricas para análise de comportamento e satisfação, bem como ferramentas de monitoramento de erros (crash reporting), permitindo rápida identificação e correção de falhas. O envio de push notifications personalizadas também foi incorporado à solução, contribuindo diretamente para o aumento do engajamento e da retenção dos usuários",
        ],
      },
      skills: ["Webpack", "TypeScript", "ESLint", "Git", "Babel", "Jest", "React", "React Native", "Semantic UI", "Amazon S3", "GraphQL/Apollo Client", "Firebase", "Amazon Cognito"],
    },
    {
      company: "Banco do Nordeste",
      period: "Nov 2016 — Aug 2018",
      periodPt: "nov/2016 — ago/2018",
      role: { en: "Frontend Engineer", pt: "Frontend Engineer" },
      description: {
        en: "During my second time at the bank, I joined the Innovation Hub team (Hubine), where I was initially responsible for developing the institutional website on Liferay DXP. The following year, I moved into the architecture team, taking on strategic responsibilities such as the creation and implementation of a Design System aimed at standardizing internal systems, promoting visual consistency and scalability in digital solutions. I also participated in defining development standards, selecting front-end frameworks and technologies, and in technical support for partner software factories — focusing on disseminating best practices and ensuring adoption of the institution's standards.",
        pt: "Durante minha segunda passagem pelo banco, integrei a equipe do Hub de Inovação (Hubine), onde inicialmente fui responsável pelo desenvolvimento do website institucional utilizando o CMS Liferay DXP. No ano seguinte, passei a integrar a equipe de arquitetura, assumindo responsabilidades estratégicas, como a criação e implementação de um Design System voltado à padronização dos sistemas internos, promovendo consistência visual e escalabilidade nas soluções digitais. Também participei da definição de padrões de desenvolvimento, na seleção de frameworks e tecnologias para o Front-end e no suporte técnico às fábricas de software parceiras, com foco na disseminação de boas práticas e garantia da adoção dos padrões homologados pela instituição.",
      },
      bullets: {
        en: [
          "Developed the institutional website on Liferay DXP within the Innovation Hub (Hubine)",
          "Created the Design System (Polymer, Web Components) that standardized internal systems and brought visual consistency to the bank's digital solutions",
          "Defined frontend standards and frameworks and provided technical support to partner software factories adopting the approved standards",
        ],
        pt: [
          "Desenvolvi o site institucional em Liferay DXP no Hub de Inovação (Hubine)",
          "Criei o Design System (Polymer, Web Components) que padronizou os sistemas internos e trouxe consistência visual às soluções digitais do banco",
          "Defini padrões e frameworks de frontend e dei suporte técnico às fábricas de software parceiras na adoção dos padrões homologados",
        ],
      },
      skills: ["Liferay DXP", "Velocity", "Polymer", "Web Components", "JS", "CSS"],
    },
    {
      company: "LAMPP-IT",
      period: "Mar 2015 — Oct 2016",
      periodPt: "mar/2015 — out/2016",
      role: { en: "Frontend Engineer & UX Designer · Technical Leader", pt: "Frontend Engineer & UX Designer · Líder Técnico" },
      description: {
        en: "Technical Leader of the UX & Frontend team, studying and evaluating user experience in products and interfaces — perceptions, task efficiency and needs — and turning ideas into useful, enjoyable experiences through a user-centered design process. In 2015, I took on responsibility for implementing the new intranet portal, driving significant interface improvements, optimizing navigation and delivering a simpler, more intuitive layout. Among the projects I was directly involved in, initiatives for DETRAN-CE and the Brazilian Army stand out.",
        pt: "Líder técnico da célula de UX e Frontend, estudando e avaliando a experiência dos usuários em produtos e interfaces — percepções, eficiência nas tarefas e necessidades — e transformando ideias em experiências úteis e agradáveis por meio de um processo de design centrado no usuário. Em 2015, assumi a responsabilidade de implementar o novo portal intranet, promovendo melhorias significativas na interface, otimizando a navegação e entregando um layout mais simples e intuitivo. Entre os projetos em que estive diretamente envolvido, destacam-se iniciativas para o DETRAN-CE e o Exército Brasileiro.",
      },
      skills: ["Drupal", "Bootstrap", "JS", "CSS", "UX", "SVN", "UI Designer", "Adobe Fireworks"],
    },
    {
      company: "Banco do Nordeste",
      period: "Jan 2013 — Feb 2015",
      periodPt: "jan/2013 — fev/2015",
      role: { en: "Interaction Designer & Frontend Developer", pt: "Interaction Designer & Frontend Developer" },
      description: {
        en: "I worked in the bank's Communication Group performing the roles of interaction designer and front-end engineer, contributing to several initiatives, such as the creation of new hotsites and digital and print media pieces. In 2014, I took on the responsibility of leading the implementation of Banco do Nordeste's new intranet portal. The project focused on improving the interface, optimizing navigation and offering a simpler and more intuitive layout, meeting needs identified from end users. To achieve these objectives, UX methodologies were applied, enabling a deep understanding of user profiles and interactions. Later that year, in collaboration with the IT team, I implemented Banco do Nordeste's new institutional web portal using Liferay CMS, developed in Java. The portal was launched in December of that same year, representing a milestone in the institution's digital presence modernization.",
        pt: "Atuei no Grupo de Comunicação do Banco exercendo as funções de designer de interação e engenheiro Front-end, contribuindo em diversas iniciativas, como a criação de novos hotsites e peças em mídias digitais e impressas. Em 2014, assumi a responsabilidade de liderar a implementação do novo portal intranet do Banco do Nordeste. O projeto teve como foco melhorar a interface, otimizar a navegação e oferecer um layout mais simples e intuitivo, atendendo às necessidades identificadas dos usuários finais. Para alcançar esses objetivos, foram aplicadas metodologias de UX que permitiram um entendimento profundo do perfil e das interações dos usuários. Ainda neste ano, em colaboração com a equipe de TI, implementei o novo portal web institucional do Banco do Nordeste utilizando o CMS Liferay, desenvolvido em Java. O portal foi lançado em dezembro do mesmo ano, representando um marco na modernização da presença digital da instituição.",
      },
      skills: ["Liferay EE", "JS", "CSS", "HTML", "SVN", "Velocity", "PrimeFaces UI", "UX", "UI Designer"],
    },
    {
      company: "Nuteral Ind. de Form. Nutricionais",
      period: "Oct 2011 — Jun 2012",
      periodPt: "out/2011 — jun/2012",
      role: { en: "Frontend Developer & Technical Leader", pt: "Frontend Developer & Technical Leader" },
      description: {
        en: "I worked in coordinating the development team, directly contributing to projects focused on creating and evolving internal systems. Among the main initiatives, I stood out in proposing improvements that optimized the company's sales and inventory management. In 2012, we led the launch of a new sales portal, developed to significantly enhance user experience, simplifying platform navigation and interaction. I was also responsible for applying UX-focused dynamics, proposing usability improvements in internal systems, resulting in more efficient interfaces aligned with end-user needs.",
        pt: "Atuei na coordenação da equipe de desenvolvimento, contribuindo diretamente para projetos voltados à criação e evolução de sistemas internos. Entre as principais iniciativas, destaquei-me na proposição de melhorias que otimizaram o gerenciamento e o controle de vendas e estoque da empresa. Em 2012, lideramos o lançamento de um novo portal de vendas, desenvolvido para aprimorar significativamente a experiência dos usuários, simplificando a navegação e a interação com a plataforma. Também fui responsável pela aplicação de dinâmicas focadas em User Experience (UX), propondo melhorias de usabilidade em sistemas internos, resultando em interfaces mais eficientes e alinhadas às necessidades dos usuários finais.",
      },
      skills: ["Drupal", "JS", "CSS", "PHP", "HTML", "UX", "UI Designer"],
    },
    {
      company: "Instituto Atlântico",
      period: "Apr 2008 — Oct 2011",
      periodPt: "abr/2008 — out/2011",
      role: { en: "Interaction Designer & Frontend Developer", pt: "Interaction Designer & Frontend Developer" },
      description: {
        en: "During this period, I worked on relevant national and international projects, focused on Front-end development, interface design and software engineering, always allied to agile methodology practices to ensure efficient, scalable and high-quality deliveries. I performed the role of Human-Computer Interaction (HCI) Analyst and Front-end Developer, contributing with innovative digital solutions for leading companies in their segments in Brazil, United States (Silicon Valley), Europe and Asia. Among the main partners were Padtec, Mobitec, Telcon, Delta, Epson, HP and Sony Ericsson. My deliveries were centered on transforming ideas into intuitive and efficient digital experiences, focusing on usability, accessibility and alignment with end-user expectations. The combination of technical skills with sensitivity to user experience allowed me to act as a bridge between design and engineering, ensuring consistent and business-oriented results.",
        pt: "Ao longo desse período, atuei em projetos nacionais e internacionais de grande relevância, com foco em desenvolvimento Front-end, design de interfaces e engenharia de software, sempre aliado a práticas de metodologias ágeis para garantir entregas eficientes, escaláveis e de alta qualidade. Desempenhei o papel de Analista de Interação Humano-Computador (IHC) e Desenvolvedor Front-end, contribuindo com soluções digitais inovadoras para empresas líderes em seus segmentos no Brasil, Estados Unidos (Silicon Valley), Europa e Ásia. Entre os principais parceiros estão Padtec, Mobitec, Telcon, Delta, Epson, HP e Sony Ericsson. Minhas entregas foram centradas na transformação de ideias em experiências digitais intuitivas e eficientes, com foco em usabilidade, acessibilidade e alinhamento às expectativas do usuário final. A combinação de habilidades técnicas com sensibilidade para a experiência do usuário me permitiu atuar como ponte entre design e engenharia, garantindo resultados consistentes e orientados ao negócio.",
      },
      skills: ["Adobe Fireworks", "Adobe Dreamweaver", "Adobe Illustrator", "HTML", "CSS", "JS", "UX", "UI Designer"],
    },
  ],

  education: {
    en: [
      { period: "2009 — 2014", degree: "Bachelor of Information Systems", school: "Universidade Sete de Setembro" },
      { period: "2018 — 2019", degree: "English Course", school: "Greenwich College — Australia · Sydney" },
    ],
    pt: [
      { period: "2009 — 2014", degree: "Bacharel em Sistemas de Informação", school: "Universidade Sete de Setembro" },
      { period: "2018 — 2019", degree: "Curso de Inglês", school: "Greenwich College — Austrália · Sydney" },
    ],
  },

  languages: {
    en: [
      { name: "English", level: "Intermediate B1" },
      { name: "Portuguese", level: "Native" },
    ],
    pt: [
      { name: "Inglês", level: "Intermediário B1" },
      { name: "Português", level: "Nativo" },
    ],
  },

  labels: {
    en: {
      about: "About",
      skills: "Skills & Tech",
      skillsSub: "Tools, stacks, and practices I lean on day to day.",
      proficiency: "Proficiency",
      experience: "Experience",
      experienceSub: "Nearly two decades of journey.",
      projects: "Projects",
      projectsSub: "Selected work — from a live product I built solo to authentication at ecosystem scale.",
      education: "Education",
      languages: "Languages",
      downloadResume: "Download Resume",
      downloadPDF: "Download PDF",
      getInTouch: "Get in touch",
      basedIn: "Living in",
      since: "Career start",
      to: "to",
      today: "Today",
      selectedWork: "Selected Work",
      index: "Index",
    },
    pt: {
      about: "Sobre",
      skills: "Skills & Tecnologias",
      skillsSub: "Ferramentas, stacks e práticas do meu dia a dia.",
      proficiency: "Proficiência",
      experience: "Experiência",
      experienceSub: "Quase duas décadas de trajetória.",
      projects: "Projetos",
      projectsSub: "Trabalhos selecionados — de um produto em operação que construí sozinho à autenticação em escala de ecossistema.",
      education: "Educação",
      languages: "Idiomas",
      downloadResume: "Baixar Currículo",
      downloadPDF: "Baixar PDF",
      getInTouch: "Entre em contato",
      basedIn: "Morando em",
      since: "Início de carreira",
      to: "até",
      today: "Hoje",
      selectedWork: "Trabalhos Selecionados",
      index: "Índice",
    },
  },
};

// Helper: get years of experience (from 2008)
RESUME.yearsOfExperience = new Date().getFullYear() - 2008;

window.RESUME = RESUME;
