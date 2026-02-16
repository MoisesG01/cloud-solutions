# Cloud Solutions – Exercício 01

Aplicação web para apresentação das soluções de computação em nuvem para três cenários: **Moda Verde**, **Startup E-commerce** e **Consultoria em Gestão de Projetos**.

## Stack

- **Frontend:** React 18 + TypeScript
- **Framework:** Next.js 14 (App Router)
- **Estilização:** Tailwind CSS
- **Componentes:** UI custom (estilo shadcn)
- **Gráficos:** Recharts
- **Diagramas:** Mermaid.js
- **Animações:** Framer Motion
- **Ícones:** Lucide React
- **Export PDF:** html2canvas + jsPDF

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Desenvolvimento (abre em http://localhost:3000)
npm run dev
```

Depois acesse **http://localhost:3000** no navegador.

Para build e produção (só se quiser rodar a versão otimizada):

```bash
npm run build
npm start
```

## Estrutura do projeto

```
src/
├── app/                 # Páginas (App Router)
│   ├── page.tsx         # Dashboard
│   ├── cenario-01/      # Moda Verde (PaaS + IaaS)
│   ├── cenario-02/      # Startup E-commerce (PaaS)
│   └── cenario-03/      # Consultoria (SaaS)
├── components/
│   ├── charts/         # Gráficos (Recharts)
│   ├── diagram/        # Mermaid
│   ├── gantt/          # Cronograma Gantt
│   ├── layout/         # Sidebar, Header, ThemeToggle
│   └── ui/             # Card, Button
├── data/
│   └── scenarios.ts    # Dados dos 3 cenários
└── lib/                # Utils, exportPdf
```

## Funcionalidades

- **Dashboard:** visão geral, KPIs, gráficos comparativos (custos, escalabilidade, complexidade, segurança) e cards para cada cenário.
- **Páginas por cenário:** Definição do escopo, justificativa, modelo (IaaS/PaaS/SaaS), arquitetura (diagrama Mermaid), implementação, migração, benefícios e planejamento (Gantt).
- **Gráficos por cenário:** barras (antes vs depois), linha (crescimento), radar (critérios técnicos).
- **Dark mode:** alternância no header.
- **Exportar PDF:** botão no header exporta a página atual.
