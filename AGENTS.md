# Agent Guide: real-estate

This repository is a modern full-stack web application built with **TanStack Start** (React 19), **Bun**, **Vite**, **Tailwind CSS 4**, **Shadcn UI**, and **Drizzle ORM**.

## Commands

### Development

- `bun --bun run dev`: Start the development server (port 3000)
- `bun --bun run build`: Build the production application
- `bun --bun run preview`: Preview the production build locally

### Quality & Verification

- `bun --bun run lint`: Run ESLint checks
- `bun --bun run format`: Run Prettier formatting check
- `bun --bun run check`: Run Prettier and ESLint fix (Recommended before committing)
- `bun --bun run test`: Run all tests with Vitest
- `bun --bun run test <path/to/test>`: Run a specific test file

### Database (Drizzle)

- `bun run db:generate`: Generate migration files
- `bun run db:migrate`: Run migrations
- `bun run db:push`: Push schema changes directly to the DB (development)
- `bun run db:pull`: Pull schema from DB (development)
- `bun run db:studio`: Open Drizzle Studio UI
- `bun run db:seed`: Seed the database with initial data

### UI Components (Shadcn)

- `pnpm dlx shadcn@latest add <component>`: Add a new Shadcn UI component

## Code Style & Guidelines

### TypeScript & Types

- **Strict Mode**: `strict: true` is enabled in `tsconfig.json`.
- **Naming**:
  - Components/Types/Interfaces: `PascalCase`
  - Variables/Functions/Properties: `camelCase`
  - Constants: `UPPER_SNAKE_CASE`
- **Interfaces vs Types**: Prefer `interface` for object definitions that might be extended, `type` for unions, primitives, and complex types.
- **Explicit Returns**: Prefer explicit return types for functions, especially for exported ones.

### Imports & File Structure

- **Path Alias**: Use `@/` to refer to the `src/` directory (e.g., `import { cn } from '@/lib/utils'`).
- **File-Based Routing**: All routes are located in `src/routes/`.
  - `src/routes/__root.tsx`: Global layout and providers.
  - Route definitions use `createFileRoute('/path')`.
- **Components**:
  - Reusable UI components: `src/components/ui/` (Shadcn)
  - Business components: `src/components/`
- **Utilities**: `src/lib/` (e.g., `src/lib/utils.ts` for Tailwind merging).

### React & Styling

- **React 19**: Use modern React patterns (e.g., `use` hook, server components if applicable).
- **Functional Components**: Only use functional components with hooks.
- **Tailwind CSS 4**: Use utility classes for styling. Avoid inline styles unless necessary for dynamic values.
- **Class Merging**: Always use the `cn` utility for conditional or merged class names:

  ```tsx
  import { cn } from '@/lib/utils'

  export function MyComponent({ className, isActive }: Props) {
    return (
      <div
        className={cn(
          'p-4 transition-colors',
          isActive ? 'bg-blue-500' : 'bg-gray-200',
          className,
        )}
      >
        Content
      </div>
    )
  }
  ```

### Data Fetching & Server Functions

- **TanStack Query**: Use `@tanstack/react-query` for client-side state, caching, and mutations.
- **Server Functions**: Use `createServerFn` from `@tanstack/react-start` for server-side logic (DB access, file system, etc.).
- **Route Loaders**: Use the `loader` property in `createFileRoute` to prefetch data before rendering.
- **API Routes**: API endpoints are defined in `src/routes/` with `.api.ts` extensions.

### Database (Drizzle ORM)

- **Schema**: Defined in `src/db/schema.ts`.
- **Conventions**:
  - JavaScript property names: `camelCase`
  - Database column names: `snake_case` (defined explicitly in the schema)
  ```ts
  export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    firstName: text('first_name').notNull(),
  })
  ```
- **Instance**: Access the database via the instance exported from `src/db/index.ts`.

### Error Handling

- **Server-side**: Use `try/catch` in server functions. Return meaningful error messages or throw appropriate errors.
- **Client-side**: Use TanStack Router's `errorComponent` and React Error Boundaries.
- **Validations**: Use `inputValidator` in server functions to ensure type-safe inputs.

### Formatting & Linting

- **Rules**: Defined in `eslint.config.js` and `prettier.config.js`.
- **Prettier Settings**: `semi: false`, `singleQuote: true`, `trailingComma: 'all'`
- Run `bun run check` after every significant change to ensure linting and formatting pass.
- Run `bun run test` to verify that changes haven't introduced regressions.
- If database changes are made, run `bun run db:generate` and `bun run db:migrate`.
- Remove any temporary console logs or commented-out code before finalizing.

## Design Aesthetics

- **Theme**: Dark mode by default with slate/zinc palettes.
- **Visuals**: Use gradients, backdrop blurs (glassmorphism), and subtle shadows.
- **Icons**: Use `lucide-react`.
- **Typography**: Clean, sans-serif fonts (Inter/system-default).

## Project Conventions

- **Proactiveness**: Agents should proactively run `bun run check` after modifying code to ensure compliance.
- **Documentation**: Keep `AGENTS.md` updated as the project's tech stack or conventions evolve.
- **Demo Files**: Files in `src/routes/demo/` are examples and can be referenced for patterns or deleted if no longer needed.
