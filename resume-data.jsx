// Shared content — bilingual PT/EN, aligned with resume PDF/HTML (source of truth)

const SEU_PORTEIRO_LINKS = [
  {
    url: "https://www.seuporteiroapp.com.br/",
    label: { en: "Website", pt: "Site" },
    ariaLabel: {
      en: "Seu Porteiro — open official website in a new tab",
      pt: "Seu Porteiro — abrir site oficial em nova aba",
    },
  },
  {
    url: "https://play.google.com/store/apps/details?id=com.andreoliveira.seuporteiro",
    label: { en: "Google Play", pt: "Google Play" },
    ariaLabel: {
      en: "Seu Porteiro — open on Google Play in a new tab",
      pt: "Seu Porteiro — abrir no Google Play em nova aba",
    },
  },
  {
    url: "https://apps.apple.com/br/app/seu-porteiro-mobile/id6748035598",
    label: { en: "App Store", pt: "App Store" },
    ariaLabel: {
      en: "Seu Porteiro — open on the App Store in a new tab",
      pt: "Seu Porteiro — abrir na App Store em nova aba",
    },
  },
];

const RESUME = {
  name: "André Oliveira",
  email: "coliveira.andre@gmail.com",
  phone: { en: "+55 85 99974-9025", pt: "(85) 99974-9025" },
  location: { en: "Fortaleza, Brazil", pt: "Fortaleza, Brasil" },
  site: "andrecoliveira.github.io",
  github: "github.com/andrecoliveira",
  linkedin: "linkedin.com/in/perfil-andreoliveira",

  meta: {
    title: {
      en: "André Oliveira — Senior Staff Software Engineer | Tech Lead Frontend & Mobile",
      pt: "André Oliveira — Senior Staff Software Engineer | Tech Lead Frontend & Mobile",
    },
    description: {
      en: "Senior Staff Software Engineer and Tech Lead Frontend & Mobile with 18+ years in React, React Native, Next.js and TypeScript. Experience at Magalu Cloud, Moray AI and founder of Seu Porteiro.",
      pt: "Senior Staff Software Engineer e Tech Lead Frontend & Mobile com mais de 18 anos em React, React Native, Next.js e TypeScript. Experiência na Magalu Cloud, Moray AI e fundador do Seu Porteiro.",
    },
  },

  hero: {
    headline: {
      en: "Senior Staff Software Engineer | Tech Lead Frontend & Mobile",
      pt: "Senior Staff Software Engineer | Tech Lead Frontend & Mobile",
    },
    tagline: {
      en: "18+ years in Frontend and Mobile — React, React Native, TypeScript and Next.js.",
      pt: "Mais de 18 anos em Frontend e Mobile — React, React Native, TypeScript e Next.js.",
    },
  },

  about: {
    en: [
      "Software engineer with 18+ years in Frontend and Mobile, focused on React, React Native and TypeScript. I was Frontend Tech Lead of ID Magalu, Magalu Cloud’s authentication platform, and Squad Leader at Delfos. Today I build Seu Porteiro on my own, a personal project with an app in the stores, a PWA and Next.js, and I use AI both in the engineering process and in the product.",
    ],
    pt: [
      "Engenheiro de software com mais de 18 anos em Frontend e Mobile, com foco em React, React Native e TypeScript. Fui Tech Lead Frontend do ID Magalu, a plataforma de autenticação da Magalu Cloud, e Squad Leader na Delfos. Hoje desenvolvo sozinho o Seu Porteiro, um projeto pessoal com app nas lojas, PWA e Next.js, e uso IA tanto no processo de engenharia quanto no produto.",
    ],
  },

  skillGroups: {
    en: [
      {
        title: "Frontend & Mobile",
        items: ["React", "Next.js", "React Native", "Expo (EAS, OTA)", "PWA", "Web Push", "App Store and Google Play publishing", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind", "Storybook", "Design Systems"],
      },
      {
        title: "Architecture",
        items: ["System Design", "Multi-tenant SaaS", "PostgreSQL RLS", "Offline-first", "Clean Architecture", "SOLID", "Design Patterns", "REST", "GraphQL", "OAuth 2.0/OIDC", "Node.js", "Python/FastAPI", "Supabase"],
      },
      {
        title: "Applied AI",
        items: ["Engineering with AI (LLM) agents guided by SPECs and ADRs", "RAG with pgvector, hybrid search and automated evaluation", "Computer vision"],
      },
      {
        title: "Performance",
        items: ["Lazy Loading", "Code Splitting", "Tree Shaking", "Bundle Splitting", "Core Web Vitals", "CDN", "Edge", "Caching", "Hydration"],
      },
      {
        title: "Testing",
        items: ["Jest", "Vitest", "Testing Library", "Cypress", "Playwright"],
      },
      {
        title: "CI/CD & DevOps",
        items: ["GitHub Actions", "GitLab Runner", "Docker", "Kubernetes", "Argo CD", "Container Registry"],
      },
      {
        title: "Observability",
        items: ["Sentry", "Datadog", "Grafana", "Prometheus", "OpenTelemetry", "Alerts", "Metrics", "Error tracking"],
      },
      {
        title: "Security",
        items: ["CSRF", "XSS", "CSP", "Input validation/sanitization", "HttpOnly/Secure cookies"],
      },
      {
        title: "Leadership",
        items: ["Tech Lead", "Squad Leader", "Scrum Master"],
      },
    ],
    pt: [
      {
        title: "Frontend & Mobile",
        items: ["React", "Next.js", "React Native", "Expo (EAS, OTA)", "PWA", "Web Push", "Publicação na App Store e no Google Play", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind", "Storybook", "Design Systems"],
      },
      {
        title: "Arquitetura",
        items: ["System Design", "SaaS multi-tenant", "PostgreSQL RLS", "Offline-first", "Clean Architecture", "SOLID", "Design Patterns", "REST", "GraphQL", "OAuth 2.0/OIDC", "Node.js", "Python/FastAPI", "Supabase"],
      },
      {
        title: "IA aplicada",
        items: ["Engenharia com agentes de IA (LLM) guiada por SPECs e ADRs", "RAG com pgvector, busca híbrida e avaliação automatizada", "Visão computacional"],
      },
      {
        title: "Performance",
        items: ["Lazy Loading", "Code Splitting", "Tree Shaking", "Bundle Splitting", "Core Web Vitals", "CDN", "Edge", "Caching", "Hydration"],
      },
      {
        title: "Testes",
        items: ["Jest", "Vitest", "Testing Library", "Cypress", "Playwright"],
      },
      {
        title: "CI/CD e DevOps",
        items: ["GitHub Actions", "GitLab Runner", "Docker", "Kubernetes", "Argo CD", "Container Registry"],
      },
      {
        title: "Observabilidade",
        items: ["Sentry", "Datadog", "Grafana", "Prometheus", "OpenTelemetry", "Alertas", "Métricas", "Rastreamento de erros"],
      },
      {
        title: "Segurança",
        items: ["CSRF", "XSS", "CSP", "Validação/sanitização de inputs", "Cookies HttpOnly/Secure"],
      },
      {
        title: "Liderança",
        items: ["Tech Lead", "Squad Leader", "Scrum Master"],
      },
    ],
  },

  projects: [
    {
      name: "Seu Porteiro",
      role: { en: "Founder & Fullstack Software Engineer (personal project)", pt: "Founder & Fullstack Software Engineer (projeto pessoal)" },
      period: "May 2026 — Present",
      periodPt: "mai/2026 — atual",
      description: {
        en: "Personal project, built alone, with no team: multi-tenant condominium management platform unifying the gatehouse, management and resident communication, replacing notebooks, WhatsApp and spreadsheets. First condominium in live operation since Nov 2026, with two gatehouses.",
        pt: "Projeto pessoal, desenvolvido sozinho, sem equipe: plataforma multi-tenant de gestão condominial que unifica portaria, administração e comunicação com moradores, substituindo cadernos, WhatsApp e planilhas. Primeiro condomínio em operação real desde nov/2026, com duas portarias.",
      },
      bullets: {
        en: [
          "Published the resident app in React Native and Expo SDK 57 on the App Store and Google Play, with OTA updates via EAS and an automatic minimum-version lock",
          "Delivered the gatehouse as a PWA installed on a tablet or phone, with Web Push on a locked screen on Android, chosen for shared tablets and instant updates without the stores",
          "Built the main Next.js application (building manager panel, gatehouse lobby, platform admin and public pages): visitor access, packages, shifts and logbook, area reservations with inspection, occurrences with SLA, assemblies with voting and multiple gatehouses per condominium",
          "Defined the architecture on Supabase/Postgres with business rules in the database (RLS, triggers, RPCs with SQL tests), iron-session server sessions in Next.js, Realtime, web and native push, pg_cron and Sentry; integrated Control iD facial readers and Linear MG3000 controllers through a Node service on my own VPS",
          "Applied AI in the product, with computer vision that reads package labels and auto-fills the record, and AURA, a RAG assistant over condominium documents (pgvector, hybrid search, its own evaluation); in the process, coding agents produce spec, plan, tests and implementation, with specialized agent review before each PR",
        ],
        pt: [
          "Publiquei o app do morador em React Native e Expo SDK 57 na App Store e no Google Play, com atualizações OTA via EAS e bloqueio automático de versão mínima",
          "Entreguei a portaria como PWA instalada em tablet ou celular, com Web Push em tela bloqueada no Android, escolhida para tablets compartilhados e atualização imediata sem depender das lojas",
          "Construí a aplicação principal em Next.js (painel do síndico, lobby da portaria, admin e páginas públicas): acesso de visitantes, encomendas, turnos e livro da portaria, reservas com vistoria, ocorrências com SLA, assembleias com votação e múltiplas portarias por condomínio",
          "Defini a arquitetura em Supabase/Postgres com regras de negócio no banco (RLS, triggers, RPCs com testes SQL), sessões iron-session no Next.js, Realtime, push web e nativo, pg_cron e Sentry; integrei leitores faciais Control iD e controladoras Linear MG3000 via serviço Node em VPS própria",
          "Apliquei IA no produto, com visão computacional que lê etiquetas de encomendas e preenche o registro e o AURA, assistente RAG sobre documentos do condomínio (pgvector, busca híbrida, avaliação própria); no processo, agentes geram spec, plano, testes e implementação, com revisão por agentes especializados antes de cada PR",
        ],
      },
      skills: ["React Native", "Expo (EAS)", "PWA", "Web Push", "Next.js", "React", "TypeScript", "Supabase (Postgres, Auth, Realtime)", "pgvector", "Node.js", "Vercel", "Sentry"],
      links: SEU_PORTEIRO_LINKS,
    },
    {
      name: "ID Magalu",
      role: { en: "Frontend Tech Lead", pt: "Tech Lead Frontend" },
      period: "Feb 2022 — Aug 2025",
      periodPt: "fev/2022 — ago/2025",
      description: {
        en: "ID Magalu: centralized authentication for the Magazine Luiza ecosystem (OAuth 2.0 / OpenID Connect), handling millions of authentications per day across 10+ products.",
        pt: "ID Magalu: autenticação centralizada do ecossistema Magazine Luiza (OAuth 2.0 / OpenID Connect), com milhões de autenticações por dia em 10+ produtos.",
      },
      bullets: {
        en: [
          "Led frontend for a squad of 8, building modular React and TypeScript interfaces shared across the ecosystem’s products",
          "Rolled out E2E tests (Cypress, Playwright) in CI with the team, catching regressions before deploy and reducing production bugs",
          "Optimized the build pipeline (Webpack, Rollup), cutting the application’s bundling time",
          "Owned Sentry and Grafana setup for the squad (alerts, metrics, error tracking), the basis for the team’s production decisions",
          "Helped adopt Storybook as the project standard, easing onboarding; worked on deployment with Argo CD on Kubernetes",
        ],
        pt: [
          "Liderei o frontend de uma squad de 8 pessoas, com interfaces modulares em React e TypeScript compartilhadas entre os produtos do ecossistema",
          "Implantei com o time testes E2E (Cypress, Playwright) no CI, detectando regressões antes do deploy e reduzindo a incidência de bugs em produção",
          "Otimizei o pipeline de build (Webpack, Rollup), reduzindo o tempo de empacotamento da aplicação",
          "Configurei Sentry e Grafana na squad (alertas, métricas, rastreamento de erros), base das decisões do time em produção",
          "Ajudei a adotar Storybook como padrão do projeto, facilitando o onboarding; atuei no deploy com Argo CD em Kubernetes",
        ],
      },
      skills: ["React", "TypeScript", "Webpack", "Rollup", "Cypress", "Playwright", "Jest", "Storybook", "Sentry", "Grafana", "Argo CD", "Kubernetes", "Docker"],
    },
    {
      name: "Moray AI — Field App",
      role: { en: "Mobile Developer · Frontend Developer", pt: "Mobile Developer · Frontend Developer" },
      period: "Sep 2025 — Apr 2026",
      periodPt: "set/2025 — abr/2026",
      description: {
        en: "Agrotech using machine learning to detect crop pests. Technical reference for the field app, used in predominantly offline conditions.",
        pt: "Agrotech que usa machine learning para detectar pragas em lavouras. Referência técnica do app de campo, usado em condições predominantemente offline.",
      },
      bullets: {
        en: [
          "Owned the offline-first system design for app–API sync (React Native, WatermelonDB), prioritizing resilience under low connectivity",
          "Optimized app/server communication with backend changes (Python/FastAPI), cutting unnecessary payloads and round-trips during field sync",
          "Set up observability with Sentry (Session Replay, breadcrumbs), Datadog RUM, dashboards and alerts; metrics and funnels began driving the team’s priorities",
          "Introduced an engineering process with AI (LLM) agents guided by SPECs and ADRs, which became the contract between agents and the team and the record of architecture decisions",
        ],
        pt: [
          "Desenhei o system design offline-first da sincronização entre app e API (React Native, WatermelonDB), priorizando resiliência em baixa conectividade",
          "Otimizei a comunicação app/servidor com ajustes no backend (Python/FastAPI), reduzindo payloads e round-trips desnecessários na sincronização em campo",
          "Implantei observabilidade com Sentry (Session Replay, breadcrumbs), Datadog RUM, dashboards e alertas; métricas e funis passaram a orientar as prioridades do time",
          "Introduzi um processo de engenharia com agentes de IA (LLM) guiado por SPECs e ADRs, que passaram a servir de contrato entre agentes e time e a registrar as decisões de arquitetura",
        ],
      },
      skills: ["React Native", "Expo", "React", "Vite", "TypeScript", "Python/FastAPI", "WatermelonDB", "Sentry", "Datadog RUM", "Auth0", "Mapbox"],
    },
    {
      name: "Delfos — Energy Dashboard & Mobile App",
      role: { en: "Frontend Developer · Mobile Developer · Squad Leader", pt: "Frontend Developer · Mobile Developer · Squad Leader" },
      period: "Apr 2019 — Jan 2022",
      periodPt: "abr/2019 — jan/2022",
      description: {
        en: "Intelligent maintenance for wind and solar farms.",
        pt: "Manutenção inteligente para parques eólicos e solares.",
      },
      bullets: {
        en: [
          "Squad Leader and Scrum Master for a cross-functional team of 6 (developers and testers): planning, agile ceremonies and hands-on coding",
          "Built the web dashboard for real-time and historical data from wind and solar farms (React, TypeScript, GraphQL/Apollo) for end clients",
          "Developed and maintained the React Native app with behavior analytics, crash reporting and personalized push, speeding up bug fixes and increasing engagement and retention",
        ],
        pt: [
          "Squad Leader e Scrum Master de um time multidisciplinar de 6 pessoas (desenvolvedores e testadores): planejamento, rituais ágeis e atuação direta no código",
          "Construí o dashboard web de dados em tempo real e históricos de parques eólicos e solares (React, TypeScript, GraphQL/Apollo) para clientes finais",
          "Desenvolvi e mantive o app React Native com analytics de comportamento, crash reporting e push personalizado, agilizando a correção de falhas e aumentando engajamento e retenção",
        ],
      },
      skills: ["React", "React Native", "TypeScript", "GraphQL/Apollo Client", "Firebase", "Amazon Cognito", "Amazon S3", "Jest", "Webpack", "Semantic UI"],
    },
  ],

  experience: [
    {
      company: "NextGen Digital Brasil",
      period: "May 2026 — Present",
      periodPt: "mai/2026 — atual",
      role: { en: "Founder & Fullstack Software Engineer (personal project)", pt: "Founder & Fullstack Software Engineer (projeto pessoal)" },
      description: {
        en: "Personal project, built alone, with no team: Seu Porteiro, a multi-tenant condominium management platform that unifies the gatehouse, management and resident communication, replacing notebooks, WhatsApp and spreadsheets. I handled product, design, database, web, app, hardware integration and store publishing. First condominium in live operation since Nov 2026, with two gatehouses.",
        pt: "Projeto pessoal, desenvolvido sozinho, sem equipe: Seu Porteiro, plataforma multi-tenant de gestão condominial que unifica portaria, administração e comunicação com moradores, substituindo cadernos, WhatsApp e planilhas. Fiz produto, design, banco, web, app, integração de hardware e publicação nas lojas. Primeiro condomínio em operação real desde nov/2026, com duas portarias.",
      },
      bullets: {
        en: [
          "Published the resident app in React Native and Expo SDK 57 on the App Store and Google Play, with OTA updates via EAS and an automatic minimum-version lock",
          "Delivered the gatehouse as a PWA installed on a tablet or phone, with Web Push on a locked screen on Android, chosen for shared tablets and instant updates without the stores",
          "Built the main Next.js application (building manager panel, gatehouse lobby, platform admin and public pages): visitor access, packages, shifts and logbook, area reservations with inspection, occurrences with SLA, assemblies with voting and multiple gatehouses per condominium",
          "Defined the architecture on Supabase/Postgres with business rules in the database (RLS, triggers, RPCs with SQL tests), iron-session server sessions in Next.js, Realtime, web and native push, pg_cron and Sentry; integrated Control iD facial readers and Linear MG3000 controllers through a Node service on my own VPS",
          "Applied AI in the product, with computer vision that reads package labels and auto-fills the record, and AURA, a RAG assistant over condominium documents (pgvector, hybrid search, its own evaluation); in the process, coding agents produce spec, plan, tests and implementation, with specialized agent review before each PR",
        ],
        pt: [
          "Publiquei o app do morador em React Native e Expo SDK 57 na App Store e no Google Play, com atualizações OTA via EAS e bloqueio automático de versão mínima",
          "Entreguei a portaria como PWA instalada em tablet ou celular, com Web Push em tela bloqueada no Android, escolhida para tablets compartilhados e atualização imediata sem depender das lojas",
          "Construí a aplicação principal em Next.js (painel do síndico, lobby da portaria, admin e páginas públicas): acesso de visitantes, encomendas, turnos e livro da portaria, reservas com vistoria, ocorrências com SLA, assembleias com votação e múltiplas portarias por condomínio",
          "Defini a arquitetura em Supabase/Postgres com regras de negócio no banco (RLS, triggers, RPCs com testes SQL), sessões iron-session no Next.js, Realtime, push web e nativo, pg_cron e Sentry; integrei leitores faciais Control iD e controladoras Linear MG3000 via serviço Node em VPS própria",
          "Apliquei IA no produto, com visão computacional que lê etiquetas de encomendas e preenche o registro e o AURA, assistente RAG sobre documentos do condomínio (pgvector, busca híbrida, avaliação própria); no processo, agentes geram spec, plano, testes e implementação, com revisão por agentes especializados antes de cada PR",
        ],
      },
      skills: ["React Native", "Expo (EAS)", "PWA", "Web Push", "Next.js", "React", "TypeScript", "Supabase (Postgres, Auth, Realtime)", "pgvector", "Node.js", "Vercel", "Sentry"],
      links: SEU_PORTEIRO_LINKS,
    },
    {
      company: "Moray AI",
      period: "Sep 2025 — Apr 2026",
      periodPt: "set/2025 — abr/2026",
      roles: [
        { role: { en: "Mobile Developer", pt: "Mobile Developer" }, period: "Sep 2025 — Apr 2026", periodPt: "set/2025 — abr/2026" },
        { role: { en: "Frontend Developer", pt: "Frontend Developer" }, period: "Mar 2026 — Apr 2026", periodPt: "mar/2026 — abr/2026" },
      ],
      description: {
        en: "Agrotech using machine learning to detect crop pests. Technical reference for the field app, used in predominantly offline conditions.",
        pt: "Agrotech que usa machine learning para detectar pragas em lavouras. Referência técnica do app de campo, usado em condições predominantemente offline.",
      },
      bullets: {
        en: [
          "Owned the offline-first system design for app–API sync (React Native, WatermelonDB), prioritizing resilience under low connectivity",
          "Optimized app/server communication with backend changes (Python/FastAPI), cutting unnecessary payloads and round-trips during field sync",
          "Set up observability with Sentry (Session Replay, breadcrumbs), Datadog RUM, dashboards and alerts; metrics and funnels began driving the team’s priorities",
          "Introduced an engineering process with AI (LLM) agents guided by SPECs and ADRs, which became the contract between agents and the team and the record of architecture decisions",
        ],
        pt: [
          "Desenhei o system design offline-first da sincronização entre app e API (React Native, WatermelonDB), priorizando resiliência em baixa conectividade",
          "Otimizei a comunicação app/servidor com ajustes no backend (Python/FastAPI), reduzindo payloads e round-trips desnecessários na sincronização em campo",
          "Implantei observabilidade com Sentry (Session Replay, breadcrumbs), Datadog RUM, dashboards e alertas; métricas e funis passaram a orientar as prioridades do time",
          "Introduzi um processo de engenharia com agentes de IA (LLM) guiado por SPECs e ADRs, que passaram a servir de contrato entre agentes e time e a registrar as decisões de arquitetura",
        ],
      },
      skills: ["React Native", "Expo", "React", "Vite", "TypeScript", "Python/FastAPI", "WatermelonDB", "Sentry", "Datadog RUM", "Auth0", "Mapbox"],
    },
    {
      company: "Magalu Cloud (Magazine Luiza)",
      period: "Feb 2022 — Aug 2025",
      periodPt: "fev/2022 — ago/2025",
      role: { en: "Frontend Tech Lead", pt: "Tech Lead Frontend" },
      description: {
        en: "ID Magalu: centralized authentication for the Magazine Luiza ecosystem (OAuth 2.0 / OpenID Connect), handling millions of authentications per day across 10+ products.",
        pt: "ID Magalu: autenticação centralizada do ecossistema Magazine Luiza (OAuth 2.0 / OpenID Connect), com milhões de autenticações por dia em 10+ produtos.",
      },
      bullets: {
        en: [
          "Led frontend for a squad of 8, building modular React and TypeScript interfaces shared across the ecosystem’s products",
          "Rolled out E2E tests (Cypress, Playwright) in CI with the team, catching regressions before deploy and reducing production bugs",
          "Optimized the build pipeline (Webpack, Rollup), cutting the application’s bundling time",
          "Owned Sentry and Grafana setup for the squad (alerts, metrics, error tracking), the basis for the team’s production decisions",
          "Helped adopt Storybook as the project standard, easing onboarding; worked on deployment with Argo CD on Kubernetes",
        ],
        pt: [
          "Liderei o frontend de uma squad de 8 pessoas, com interfaces modulares em React e TypeScript compartilhadas entre os produtos do ecossistema",
          "Implantei com o time testes E2E (Cypress, Playwright) no CI, detectando regressões antes do deploy e reduzindo a incidência de bugs em produção",
          "Otimizei o pipeline de build (Webpack, Rollup), reduzindo o tempo de empacotamento da aplicação",
          "Configurei Sentry e Grafana na squad (alertas, métricas, rastreamento de erros), base das decisões do time em produção",
          "Ajudei a adotar Storybook como padrão do projeto, facilitando o onboarding; atuei no deploy com Argo CD em Kubernetes",
        ],
      },
      skills: ["React", "TypeScript", "Webpack", "Rollup", "Cypress", "Playwright", "Jest", "Storybook", "Sentry", "Grafana", "Argo CD", "Kubernetes", "Docker"],
    },
    {
      company: "Delfos Intelligent Maintenance",
      period: "Apr 2019 — Jan 2022",
      periodPt: "abr/2019 — jan/2022",
      roles: [
        { role: { en: "Frontend Developer", pt: "Frontend Developer" }, period: "Apr 2019 — Dec 2021", periodPt: "abr/2019 — dez/2021" },
        { role: { en: "Mobile Developer", pt: "Mobile Developer" }, period: "Feb 2021 — Jan 2022", periodPt: "fev/2021 — jan/2022" },
      ],
      bullets: {
        en: [
          "Squad Leader and Scrum Master for a cross-functional team of 6 (developers and testers): planning, agile ceremonies and hands-on coding",
          "Built the web dashboard for real-time and historical data from wind and solar farms (React, TypeScript, GraphQL/Apollo) for end clients",
          "Developed and maintained the React Native app with behavior analytics, crash reporting and personalized push, speeding up bug fixes and increasing engagement and retention",
        ],
        pt: [
          "Squad Leader e Scrum Master de um time multidisciplinar de 6 pessoas (desenvolvedores e testadores): planejamento, rituais ágeis e atuação direta no código",
          "Construí o dashboard web de dados em tempo real e históricos de parques eólicos e solares (React, TypeScript, GraphQL/Apollo) para clientes finais",
          "Desenvolvi e mantive o app React Native com analytics de comportamento, crash reporting e push personalizado, agilizando a correção de falhas e aumentando engajamento e retenção",
        ],
      },
      skills: ["React", "React Native", "TypeScript", "GraphQL/Apollo Client", "Firebase", "Amazon Cognito", "Amazon S3", "Jest", "Webpack", "Semantic UI"],
    },
    {
      company: "Banco do Nordeste",
      period: "Nov 2016 — Aug 2018",
      periodPt: "nov/2016 — ago/2018",
      role: { en: "Frontend Engineer", pt: "Frontend Engineer" },
      bullets: {
        en: [
          "Developed the institutional website on Liferay DXP at the Innovation Hub (Hubine)",
          "On the architecture team, created the Design System (Polymer, Web Components) that standardized internal systems and brought visual consistency to the bank’s digital products",
          "Defined frontend standards and frameworks and supported partner software vendors in adopting the approved standards",
        ],
        pt: [
          "Desenvolvi o site institucional em Liferay DXP no Hub de Inovação (Hubine)",
          "No time de arquitetura, criei o Design System (Polymer, Web Components) que padronizou os sistemas internos e trouxe consistência visual às soluções digitais do banco",
          "Defini padrões e frameworks de frontend e dei suporte técnico às fábricas de software parceiras na adoção dos padrões homologados",
        ],
      },
      skills: ["Liferay DXP", "Velocity", "Polymer", "Web Components", "JavaScript", "CSS"],
    },
    {
      company: "LAMPP-IT",
      period: "Mar 2015 — Oct 2016",
      periodPt: "mar/2015 — out/2016",
      role: { en: "Frontend Engineer & UX Designer", pt: "Frontend Engineer & UX Designer" },
      description: {
        en: "Technical lead of the UX and Frontend cell on DETRAN-CE and Brazilian Army projects (Drupal, Bootstrap).",
        pt: "Líder técnico da célula de UX e Frontend em projetos para o DETRAN-CE e o Exército Brasileiro (Drupal, Bootstrap).",
      },
      skills: ["Drupal", "Bootstrap", "JavaScript", "CSS"],
    },
    {
      company: "Banco do Nordeste",
      period: "Jan 2013 — Feb 2015",
      periodPt: "jan/2013 — fev/2015",
      role: { en: "Interaction Designer & Frontend Developer", pt: "Interaction Designer & Frontend Developer" },
      description: {
        en: "Led the new intranet portal (2014), with UX research, and implemented the institutional portal on Liferay (Dec 2014).",
        pt: "Liderei o novo portal intranet (2014), com pesquisa de UX, e implementei o portal institucional em Liferay (dez/2014).",
      },
      skills: ["Liferay", "JavaScript", "CSS", "Velocity"],
    },
    {
      company: "Nuteral Ind. de Form. Nutricionais",
      period: "Oct 2011 — Jun 2012",
      periodPt: "out/2011 — jun/2012",
      role: { en: "Frontend Developer & Technical Leader", pt: "Frontend Developer & Technical Leader" },
      description: {
        en: "Coordinated the development team and the launch of the new sales portal (2012), in Drupal and PHP.",
        pt: "Coordenei o time de desenvolvimento e o lançamento do novo portal de vendas (2012), em Drupal e PHP.",
      },
      skills: ["Drupal", "PHP", "JavaScript", "CSS"],
    },
    {
      company: "Instituto Atlântico",
      period: "Apr 2008 — Oct 2011",
      periodPt: "abr/2008 — out/2011",
      role: { en: "Interaction Designer & Frontend Developer", pt: "Interaction Designer & Frontend Developer" },
      description: {
        en: "HCI analyst and frontend developer on projects for Padtec, Mobitec, Telcon, Delta, Epson, HP and Sony Ericsson.",
        pt: "Analista de IHC e frontend em projetos para Padtec, Mobitec, Telcon, Delta, Epson, HP e Sony Ericsson.",
      },
      skills: ["HTML", "CSS", "JavaScript"],
    },
  ],

  education: {
    en: [
      { period: "2009 — 2014", degree: "Bachelor’s in Information Systems", school: "Universidade Sete de Setembro" },
      { period: "2018 — 2019", degree: "English Course", school: "Greenwich College, Sydney, Australia" },
    ],
    pt: [
      { period: "2009 — 2014", degree: "Bacharelado em Sistemas de Informação", school: "Universidade Sete de Setembro" },
      { period: "2018 — 2019", degree: "Curso de Inglês", school: "Greenwich College, Sydney, Austrália" },
    ],
  },

  languages: {
    en: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Intermediate (B1)" },
    ],
    pt: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Intermediário (B1)" },
    ],
  },

  labels: {
    en: {
      about: "About",
      skills: "Skills",
      skillsSub: "Stacks and practices from my day-to-day work.",
      experience: "Experience",
      experienceSub: "18+ years in Frontend and Mobile.",
      projects: "Selected work",
      projectsSub: "Highlights aligned with my current resume.",
      education: "Education",
      languages: "Languages",
      downloadPDF: "Download resume (PDF)",
      downloadPDFAlt: "Download resume (PDF, English)",
      basedIn: "Location",
      since: "Career since",
      focus: "Focus",
      phone: "Phone",
      site: "Site",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      langSwitch: "Site language",
      langPt: "Portuguese",
      langEn: "English",
      earlierExperience: "Earlier experience (2008–2016)",
    },
    pt: {
      about: "Sobre",
      skills: "Competências",
      skillsSub: "Stacks e práticas do meu dia a dia.",
      experience: "Experiência",
      experienceSub: "Mais de 18 anos em Frontend e Mobile.",
      projects: "Trabalhos selecionados",
      projectsSub: "Destaques alinhados ao currículo atual.",
      education: "Formação",
      languages: "Idiomas",
      downloadPDF: "Baixar currículo (PDF)",
      downloadPDFAlt: "Baixar currículo (PDF, inglês)",
      basedIn: "Local",
      since: "Carreira desde",
      focus: "Foco",
      phone: "Telefone",
      site: "Site",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
      langSwitch: "Idioma do site",
      langPt: "Português",
      langEn: "Inglês",
      earlierExperience: "Experiência anterior (2008–2016)",
    },
  },
};

RESUME.yearsOfExperience = new Date().getFullYear() - 2008;

window.RESUME = RESUME;