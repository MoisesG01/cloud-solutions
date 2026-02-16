/**
 * Dados centralizados dos 3 cenários de computação em nuvem
 * Exercício 01 - Soluções de arquitetura cloud
 */

export interface GanttTask {
  id: string;
  name: string;
  startWeek: number;
  endWeek: number;
  progress: number;
}

export interface ScenarioData {
  id: string;
  title: string;
  subtitle: string;
  scope: string;
  justification: string;
  model: "IaaS" | "PaaS" | "SaaS" | "Híbrido";
  modelDescription: string;
  architectureMermaid: string;
  implementation: string[];
  migration: string[];
  benefits: string[];
  ganttTasks: GanttTask[];
  barChartData: { name: string; antes: number; depois: number }[];
  lineChartData: { name: string; valor: number }[];
  radarData: { subject: string; value: number; fullMark: number }[];
}

export const scenariosData: ScenarioData[] = [
  {
    id: "moda-verde",
    title: "Cenário 01 – Moda Verde",
    subtitle: "E-commerce em crescimento exponencial",
    scope:
      "Migração da infraestrutura on-premise da Moda Verde para nuvem pública, abrangendo: aplicação web de e-commerce, banco de dados de produtos e clientes, armazenamento de mídia, processos de pagamento e sistemas de gestão. Inclui definição de SLA, políticas de backup e conformidade (LGPD).",
    justification:
      "A arquitetura em nuvem pública com PaaS (plataforma para aplicações e banco de dados gerenciado) e IaaS complementar (rede, compute sob demanda) elimina a necessidade de aquisição e manutenção de hardware, permite escalar recursos conforme a demanda (picos de vendas) e centraliza segurança e atualizações nas mãos do provedor. O modelo híbrido PaaS + IaaS oferece flexibilidade para componentes que exigem maior controle (ex.: integrações legadas) mantendo agilidade no core do negócio.",
    model: "Híbrido",
    modelDescription: "Nuvem Pública com PaaS (aplicação e banco de dados) + IaaS complementar (VMs, rede, storage para cargas específicas).",
    architectureMermaid: `flowchart TB
    subgraph Users["👥 Usuários"]
      U[Clientes]
    end
    subgraph Edge["Edge / CDN"]
      CDN[CloudFront / CDN]
    end
    subgraph Security["Segurança"]
      WAF[WAF]
      FW[Firewall]
    end
    subgraph LB["Balanceamento"]
      ALB[Load Balancer]
    end
    subgraph PaaS["PaaS"]
      APP[App E-commerce]
      DB[(Banco Gerenciado)]
    end
    subgraph IaaS["IaaS"]
      VM[VMs / Containers]
      STORAGE[(Storage)]
    end
    subgraph Backup["Backup & DR"]
      BKP[Backup Automático]
    end
    U --> CDN --> WAF --> FW --> ALB
    ALB --> APP
    ALB --> VM
    APP --> DB
    APP --> STORAGE
    DB --> BKP
    STORAGE --> BKP`,
    implementation: [
      "Seleção do provedor (AWS, Azure ou GCP) e definição de regiões e zonas de disponibilidade.",
      "Provisionamento de PaaS: ambiente de aplicação (ex.: App Service, Elastic Beanstalk) e banco de dados gerenciado (RDS, Aurora).",
      "Configuração de IaaS: VPC, sub-redes, instâncias ou clusters Kubernetes para cargas que exijam controle fino.",
      "Implementação de CDN e WAF para performance e segurança na borda.",
      "Configuração de backup automático, snapshots e política de retenção.",
      "Integração de gateways de pagamento e APIs com criptografia em trânsito e repouso.",
    ],
    migration: [
      "Inventário completo de dados (produtos, clientes, pedidos, mídia) e mapeamento de dependências.",
      "Extração e transformação em lotes (ETL) com validação de integridade.",
      "Migração em fases: primeiro dados de referência (catálogo), depois transacionais (pedidos) em janelas de baixo tráfego.",
      "Sincronização incremental e cutover com período de rollback definido.",
      "Testes de carga e validação funcional antes do go-live.",
    ],
    benefits: [
      "Escalabilidade elástica sem investimento prévio em hardware.",
      "Alta disponibilidade e menor risco de downtime com múltiplas zonas.",
      "Segurança e conformidade delegadas ao provedor, com patches e monitoramento contínuos.",
      "Redução de custos operacionais (CAPEX → OPEX) e previsibilidade com modelos pay-as-you-go.",
    ],
    ganttTasks: [
      { id: "1", name: "Análise e levantamento", startWeek: 1, endWeek: 2, progress: 100 },
      { id: "2", name: "Planejamento e desenho", startWeek: 2, endWeek: 4, progress: 100 },
      { id: "3", name: "Provisionamento na nuvem", startWeek: 4, endWeek: 6, progress: 80 },
      { id: "4", name: "Migração de dados", startWeek: 6, endWeek: 9, progress: 60 },
      { id: "5", name: "Testes e validação", startWeek: 9, endWeek: 11, progress: 40 },
      { id: "6", name: "Go-live e cutover", startWeek: 11, endWeek: 12, progress: 20 },
      { id: "7", name: "Monitoramento pós-migração", startWeek: 12, endWeek: 14, progress: 10 },
    ],
    barChartData: [
      { name: "Custo infra", antes: 85, depois: 35 },
      { name: "Disponibilidade %", antes: 92, depois: 99.9 },
      { name: "Escalabilidade", antes: 30, depois: 95 },
      { name: "Segurança", antes: 60, depois: 90 },
    ],
    lineChartData: [
      { name: "S1", valor: 100 },
      { name: "S2", valor: 115 },
      { name: "S3", valor: 132 },
      { name: "S4", valor: 148 },
      { name: "S5", valor: 165 },
      { name: "S6", valor: 185 },
    ],
    radarData: [
      { subject: "Escalabilidade", value: 92, fullMark: 100 },
      { subject: "Segurança", value: 88, fullMark: 100 },
      { subject: "Disponibilidade", value: 95, fullMark: 100 },
      { subject: "Custo-benefício", value: 85, fullMark: 100 },
      { subject: "Manutenção", value: 90, fullMark: 100 },
    ],
  },
  {
    id: "startup-ecommerce",
    title: "Cenário 02 – Startup E-commerce",
    subtitle: "Infraestrutura escalável e flexível",
    scope:
      "Implementação de uma infraestrutura 100% em nuvem para a startup de e-commerce, cobrindo: front-end e back-end da loja, API de integrações, banco de dados, filas de processamento, armazenamento de objetos (imagens, catálogo) e ferramentas de monitoramento. Foco em escalabilidade automática e custo por uso.",
    justification:
      "O modelo PaaS com escalabilidade automática atende diretamente aos desafios: (1) Escalabilidade – auto-scaling horizontal em períodos de promoções e feriados; (2) Custos – pagamento apenas pelo uso, sem custo fixo de hardware; (3) Flexibilidade – provisionamento rápido de ambientes e configuração via infraestrutura como código (IaC); (4) Gerenciamento – plataformas gerenciadas reduzem a carga da equipe técnica (banco, runtimes, patches), permitindo foco em produto.",
    model: "PaaS",
    modelDescription: "PaaS com escalabilidade automática (serverless/containers gerenciados + banco e storage gerenciados).",
    architectureMermaid: `flowchart TB
    subgraph Users["👥 Usuários"]
      U[Visitantes]
    end
    subgraph Edge["Edge"]
      CDN[CDN]
    end
    subgraph Security["Segurança"]
      WAF[WAF]
    end
    subgraph Compute["Compute Escalável"]
      LB[Load Balancer]
      F1[Função / Container 1]
      F2[Função / Container 2]
      F3[Função / Container N]
    end
    subgraph Data["Dados"]
      DB[(DB Gerenciado)]
      CACHE[(Cache)]
      BUCKET[(Object Storage)]
    end
    subgraph Queue["Filas"]
      Q[Fila de Jobs]
    end
    U --> CDN --> WAF --> LB
    LB --> F1
    LB --> F2
    LB --> F3
    F1 --> DB
    F2 --> CACHE
    F3 --> BUCKET
    F1 --> Q
    F2 --> Q`,
    implementation: [
      "Escolha de PaaS (ex.: Vercel/Netlify + Supabase, ou AWS Amplify + Aurora Serverless, ou Azure App Service + Cosmos DB).",
      "Definição de arquitetura serverless ou containers gerenciados com auto-scaling (métricas de CPU/requisições).",
      "Configuração de banco de dados e cache gerenciados com réplicas de leitura para picos.",
      "Storage de objetos (S3, Blob) para mídia e CDN para entrega de conteúdo estático.",
      "Implementação de filas para processamento assíncrono (pedidos, notificações).",
      "Infraestrutura como código (Terraform/CloudFormation) para reprodutibilidade e ambientes (dev/staging/prod).",
    ],
    migration: [
      "Se a startup já possui ambiente: exportação de dados (DB dump, arquivos) e importação nos serviços gerenciados.",
      "Configuração de pipelines CI/CD para deploy contínuo a partir do repositório.",
      "Migração gradual de tráfego (blue-green ou canary) com rollback automático em caso de falha.",
      "Documentação de runbooks e alertas para a equipe reduzida.",
    ],
    benefits: [
      "Escalabilidade automática para picos sazonais sem intervenção manual.",
      "Custos alinhados ao uso (pay-as-you-go), ideal para orçamento limitado.",
      "Configuração e mudanças rápidas via IaC e deploys automatizados.",
      "Menor carga de gerenciamento e manutenção para equipe pequena.",
    ],
    ganttTasks: [
      { id: "1", name: "Análise de requisitos", startWeek: 1, endWeek: 2, progress: 100 },
      { id: "2", name: "Planejamento técnico", startWeek: 2, endWeek: 3, progress: 100 },
      { id: "3", name: "Provisionamento PaaS", startWeek: 3, endWeek: 5, progress: 80 },
      { id: "4", name: "Migração e integração", startWeek: 5, endWeek: 7, progress: 50 },
      { id: "5", name: "Testes de carga", startWeek: 7, endWeek: 8, progress: 30 },
      { id: "6", name: "Go-live", startWeek: 8, endWeek: 9, progress: 15 },
      { id: "7", name: "Monitoramento", startWeek: 9, endWeek: 10, progress: 5 },
    ],
    barChartData: [
      { name: "Custo mensal", antes: 70, depois: 25 },
      { name: "Tempo deploy", antes: 90, depois: 15 },
      { name: "Escalabilidade", antes: 25, depois: 98 },
      { name: "Manutenção", antes: 80, depois: 20 },
    ],
    lineChartData: [
      { name: "M1", valor: 100 },
      { name: "M2", valor: 120 },
      { name: "M3", valor: 145 },
      { name: "M4", valor: 175 },
      { name: "M5", valor: 210 },
      { name: "M6", valor: 250 },
    ],
    radarData: [
      { subject: "Escalabilidade", value: 95, fullMark: 100 },
      { subject: "Custo", value: 90, fullMark: 100 },
      { subject: "Flexibilidade", value: 92, fullMark: 100 },
      { subject: "Simplicidade", value: 88, fullMark: 100 },
      { subject: "Velocidade", value: 94, fullMark: 100 },
    ],
  },
  {
    id: "consultoria",
    title: "Cenário 03 – Consultoria em Gestão de Projetos",
    subtitle: "Colaboração e acesso remoto",
    scope:
      "Substituição do software de gestão de projetos instalado localmente por uma solução SaaS de gestão de projetos e colaboração, acessível via navegador e dispositivos móveis. Escopo: gestão de tarefas, cronogramas, documentos, comunicação interna e com clientes, relatórios e controle de horas – para cerca de 20 colaboradores.",
    justification:
      "O modelo SaaS é o mais adequado: a consultoria não precisa gerenciar servidores, banco de dados ou atualizações. O provedor do SaaS entrega a aplicação pronta, com acesso remoto nativo, atualizações automáticas e alta disponibilidade. Isso resolve acesso remoto, atualizações, custos de infraestrutura e escalabilidade (adicionar usuários sob demanda). A colaboração em tempo real é inerente às ferramentas SaaS modernas (ex.: Asana, Monday, ClickUp, Jira Cloud).",
    model: "SaaS",
    modelDescription: "SaaS (Software as a Service) para gestão de projetos e colaboração, sem infraestrutura própria.",
    architectureMermaid: `flowchart TB
    subgraph Users["👥 Usuários"]
      COLAB[Colaboradores]
      CLIENT[Clientes]
    end
    subgraph Internet["Internet"]
      BROWSER[Navegador / App]
    end
    subgraph SaaS["Provedor SaaS"]
      LB[Load Balancer]
      APP[Aplicação]
      DB[(Banco de Dados)]
      BACKUP[Backup]
      FW[Firewall]
    end
    COLAB --> BROWSER
    CLIENT --> BROWSER
    BROWSER --> FW --> LB --> APP --> DB
    DB --> BACKUP`,
    implementation: [
      "Seleção do provedor SaaS (Asana, Monday.com, ClickUp, Jira Cloud, Microsoft Project for the Web, etc.) conforme requisitos de gestão de projetos e orçamento.",
      "Configuração da organização: workspaces, projetos, usuários e permissões (20 colaboradores + eventual acesso de clientes).",
      "Importação de dados existentes (se houver): planilhas ou export do software antigo para o novo SaaS via importadores ou API.",
      "Definição de fluxos de trabalho (workflows), templates de projeto e integrações (e-mail, calendário, armazenamento).",
      "Treinamento da equipe e documentação de uso e boas práticas.",
      "Configuração de SSO (Single Sign-On) e políticas de segurança se o provedor suportar.",
    ],
    migration: [
      "Exportação de dados do software local (projetos, tarefas, cronogramas, anexos) em formato CSV/Excel ou via API do antigo sistema.",
      "Mapeamento de campos para o modelo do SaaS escolhido e importação via ferramentas do provedor ou scripts.",
      "Período de convivência opcional: uso paralelo por 2–4 semanas para validação antes de desligar o sistema antigo.",
      "Desativação de licenças e hardware locais após cutover.",
    ],
    benefits: [
      "Acesso remoto de qualquer lugar, com segurança e sincronização em tempo real.",
      "Atualizações e correções entregues automaticamente pelo provedor.",
      "Redução de custos com hardware, licenças perpétuas e manutenção interna.",
      "Escalabilidade por usuários (adicionar/remover assinaturas conforme o quadro).",
      "Colaboração e compartilhamento com clientes facilitados na mesma plataforma.",
    ],
    ganttTasks: [
      { id: "1", name: "Análise e escolha do SaaS", startWeek: 1, endWeek: 2, progress: 100 },
      { id: "2", name: "Planejamento e configuração", startWeek: 2, endWeek: 3, progress: 100 },
      { id: "3", name: "Provisionamento e contas", startWeek: 3, endWeek: 4, progress: 90 },
      { id: "4", name: "Migração de dados", startWeek: 4, endWeek: 5, progress: 70 },
      { id: "5", name: "Treinamento e testes", startWeek: 5, endWeek: 6, progress: 50 },
      { id: "6", name: "Go-live", startWeek: 6, endWeek: 7, progress: 25 },
      { id: "7", name: "Acompanhamento", startWeek: 7, endWeek: 8, progress: 10 },
    ],
    barChartData: [
      { name: "Custo total", antes: 78, depois: 28 },
      { name: "Acesso remoto", antes: 20, depois: 100 },
      { name: "Colaboração", antes: 45, depois: 95 },
      { name: "Atualizações", antes: 30, depois: 98 },
    ],
    lineChartData: [
      { name: "T1", valor: 100 },
      { name: "T2", valor: 108 },
      { name: "T3", valor: 118 },
      { name: "T4", valor: 128 },
      { name: "T5", valor: 138 },
      { name: "T6", valor: 150 },
    ],
    radarData: [
      { subject: "Acesso remoto", value: 98, fullMark: 100 },
      { subject: "Colaboração", value: 92, fullMark: 100 },
      { subject: "Custo", value: 88, fullMark: 100 },
      { subject: "Simplicidade", value: 95, fullMark: 100 },
      { subject: "Atualizações", value: 96, fullMark: 100 },
    ],
  },
];

/** Dados para o dashboard comparativo (custos, escalabilidade, complexidade, segurança) */
export const dashboardComparisonData = {
  costs: [
    { name: "Moda Verde", valor: 65 },
    { name: "Startup E-commerce", valor: 72 },
    { name: "Consultoria", valor: 85 },
  ],
  scalability: [
    { name: "Moda Verde", valor: 92 },
    { name: "Startup E-commerce", valor: 95 },
    { name: "Consultoria", valor: 88 },
  ],
  complexity: [
    { name: "Moda Verde", valor: 55 },
    { name: "Startup E-commerce", valor: 35 },
    { name: "Consultoria", valor: 15 },
  ],
  security: [
    { name: "Moda Verde", valor: 90 },
    { name: "Startup E-commerce", valor: 88 },
    { name: "Consultoria", valor: 92 },
  ],
};
