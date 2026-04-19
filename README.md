<div align="center">
  <img src="public/favicon.svg" alt="NINEVENTORY Logo" width="80" height="80" />

# NINEVENTORY

Premium, high-performance office equipment loan management system built for speed and visual excellence.
<br />
A complete ecosystem for tracking equipment, managing loan requests, and analyzing utilization with a pitch-black premium aesthetic.

[![Build Status](https://img.shields.io/github/actions/workflow/status/andi-nugroho/nineventory-nextjs/ci.yml?style=for-the-badge&logo=github&color=FF6626)](https://github.com/andi-nugroho/nineventory-nextjs)
[![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![Tailwind v4](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

</div>

![NINEVENTORY Interface](/public/assets/images/og-image.png)

- **Live System**: [nineventory.internal](https://nineventory.internal)
- **Documentation**: [docs/INTRODUCTION.md](docs/INTRODUCTION.md)

## Why NINEVENTORY

- **Pitch-Black Premium UI**: Deep black aesthetics with orange accents for a high-contrast, modern professional look.
- **Office Equipment Loan Focus**: Specialized logic for administrative approval and equipment lifecycle tracking.
- **Fast & Responsive**: Built on Next.js 16 and React 19 for industry-leading performance and smooth transitions.
- **Real-time Analytics**: Built-in reporting with visual charts for equipment utilization and loan frequency.
- **Custom Scroll Experience**: Integrated premium scroll indicators and route-based progress bars.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Vanilla CSS + Framer Motion
- **Database**: Prisma ORM + PostgreSQL
- **Auth**: NextAuth.js v5 (auth.js)
- **State Management**: Zustand
- **Icons**: Lucide React

## Local Development

### Prerequisites

- Node.js 20+
- pnpm 10+

### Install

```bash
pnpm install
```

### Start development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Run production build
- `pnpm start`: Start production server
- `pnpm lint`: Run ESLint checks
- `pnpm postinstall`: Generate Prisma client

## Architecture Overview

- `src/app/(dashboard)`: User-facing loan management and inventory browsing.
- `src/app/(admin)`: Administrative dashboard, user management, and detailed reports.
- `src/app/api`: Serverless API routes for loans, inventory, and analytics.
- `src/components/layout`: Global UI components including sticky headers and custom sidebar.
- `src/components/providers`: App-level providers for Auth, Progress Bar, and Session management.

## Deployment

Optimized for deployment on Vercel or any Node.js environment supporting Next.js 16. Includes pre-configured CI pipeline for automated testing.

## Contributing

We welcome contributions to the NINEVENTORY core system. Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

MIT © 2026 Andi Nugroho.
