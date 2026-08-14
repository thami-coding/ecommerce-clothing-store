# Ecommerce clothing store
 
<p>
  <img src="https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Auth.js-000000?style=for-the-badge&logo=auth0&logoColor=white" alt="Auth.js" />
</p>
A full-stack e-commerce clothing store built with Next.js (App Router), Prisma, Supabase, and Auth.js for authentication.
 
## Tech Stack
 
- **Framework:** [Next.js](https://nextjs.org/) — App Router
- **Package manager:** [pnpm](https://pnpm.io/)
- **Database ORM:** [Prisma](https://www.prisma.io/)
- **Database / Backend:** [Supabase](https://supabase.com/)
- **Authentication:** [Auth.js](https://authjs.dev/) (NextAuth)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
## Getting Started
 
### Prerequisites
 
- Node.js 18+
- [pnpm](https://pnpm.io/installation)
- A Supabase project (for the database)
### Installation
 
```bash
pnpm install
```
 
### Environment Variables
 
Create a `.env` file in the project root:
 
```env
# Database (Supabase connection string)
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
 
# Auth.js
AUTH_SECRET="your-generated-secret"
 
```
 
Generate an `AUTH_SECRET` with:
 
```bash
npx auth secret
```
 
### Database Setup
 
Generate the Prisma client and run migrations:
 
```bash
pnpm prisma generate
pnpm prisma migrate dev
```
 
### Development
 
```bash
pnpm run dev
```
 
App will be running at [http://localhost:3000](http://localhost:3000).
 
## Scripts
 
| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm prisma generate` | Generate the Prisma client |
| `pnpm prisma migrate dev` | Run database migrations locally |
| `pnpm prisma studio` | Open Prisma Studio (DB GUI) |
 
 