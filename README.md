# NINEVENTORY - Smart Inventory Management System (Next.js Edition)

**NINEVENTORY** is a modern, comprehensive inventory management system migrated from PHP to **Next.js 15 & PostgreSQL**. It is designed to streamline asset tracking, manage equipment loan requests, and facilitate administrative workflows with a premium, resource-injection aesthetic.

![NINEVENTORY Preview](public/assets/images/og-image.png)

## 🚀 Key Features

### 📦 Inventory & Loan Management
-   **Master-Detail Loan System**: Users can request **multiple items** in a single loan transaction with a reactive shopping cart.
-   **Real-time Stock Tracking**: Automatic stock deduction upon approval and restoration upon return, powered by PostgreSQL transactions.
-   **Approval Workflow**: Admins can review, approve, or reject loan requests with a dedicated administrative dashboard.
-   **User History**: Comprehensive log of current and past loans for every user with real-time status updates.
-   **Resource Injection UI**: A premium, high-contrast design system featuring HSL-balanced colors and smooth Framer Motion animations.

### 🤖 AI Chatbot Assistant
-   **Smart Context Awareness**: The chatbot understands the inventory context and user's loan history using the AI SDK.
-   **Stock Recommendations**: Automatically suggests **related items** if a requested item is out of stock.
-   **Natural Language Processing**: Powered by **Cohere** for human-like interactions in a native sidebar widget.

### 📊 Reporting & Administration
-   **Intelligence Dashboard**: Real-time analytics on demand velocity, low stock alerts, and top borrowers.
-   **Audit Protocol**: A full audit trail of all transactions with strict data integrity.
-   **Print-Ready Proofs**: Generate professional, print-optimized loan proofs (Surat Jalan) directly from the browser.
-   **PostgreSQL Infrastructure**: High-performance data storage with Prisma ORM for type-safe queries.

## 🛠️ Tech Stack

### Core
-   **Framework**: [Next.js 15+](https://nextjs.org) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Database**: [PostgreSQL](https://www.postgresql.org/) (via Prisma ORM)
-   **Auth**: [NextAuth.js v5](https://authjs.dev/)

### UI & Styling
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com)
-   **Components**: [Shadcn UI](https://ui.shadcn.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [Lucide React](https://lucide.dev)

### AI & Data
-   **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/)
-   **LLM Provider**: [Cohere](https://cohere.com/)
-   **Validation**: [Zod](https://zod.dev/)

## ⚙️ Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/andi-nugroho/nineventory-nextjs.git
    cd nineventory-nextjs
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Variables**
    Copy `.env.example` to `.env` and fill in your credentials:
    ```env
    DATABASE_URL="postgresql://user:pass@host:port/db?schema=public"
    AUTH_SECRET="your_nextauth_secret"
    COHERE_API_KEY="your_cohere_api_key"
    ```

4.  **Database Migration**
    ```bash
    npx prisma db push
    npx prisma db seed
    ```

5.  **Run Development Server**
    ```bash
    npm run dev
    ```

6.  **Access**
    -   Open `http://localhost:3000` in your browser.
    -   Credentials: Refer to [akun.md](./akun.md) for sample accounts.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
