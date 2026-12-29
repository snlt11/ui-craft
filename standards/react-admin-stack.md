# React admin app standards

Best practices taken from `shadcn-admin` (satnaing/shadcn-admin v2.2.1). Use them when starting or working on a React admin/dashboard frontend, unless the project already has its own pattern.

## 1. Stack

- Vite, React 19, TypeScript in strict mode, pnpm.
- TanStack Router with file-based routes (`tanstackRouter({ target: 'react', autoCodeSplitting: true })` in `vite.config.ts`).
- TanStack Query for server state, TanStack Table for tables, Zustand for global client state.
- react-hook-form with zod (v4) and `@hookform/resolvers/zod` for forms.
- shadcn/ui (`new-york` style, Radix, lucide icons), Tailwind v4 set up in CSS (`@import 'tailwindcss'`, no `tailwind.config`), `tw-animate-css`.
- sonner for toasts, date-fns for dates, axios for HTTP.
- **Don't build these by hand:** search panel → cmdk, one-time code → input-otp, calendar → react-day-picker,
  drag to sort → dnd-kit, image slider → embla-carousel, file upload area → react-dropzone. Use what the project
  already has first, and ask me before adding a new library.

## 2. Folder structure

```
src/
  routes/            # thin route files: validateSearch + component only
  features/<name>/
    index.tsx        # page component
    components/      # feature-only components (<name>-table, <name>-columns, <name>-dialogs, <name>-provider…)
    data/schema.ts   # zod schemas + z.infer types
    data/data.ts     # option lists (roles, statuses) shared by table, filters, forms
  components/        # shared app components
  components/ui/     # generated shadcn code: not hand-edited, excluded from lint/knip/coverage
  components/layout/ # app shell: sidebar, header, main
  hooks/  lib/  stores/  context/  config/  test-utils/  styles/
```

- `@/` alias points to `src/` (set in both `tsconfig` and `vite.config`).
- File names are kebab-case; components are named PascalCase exports (no default exports for components).
- Barrel `index.ts` only for shared component groups (e.g. `components/data-table`).
- Routes use groups and layouts: `(auth)/`, `(errors)/`, `_authenticated/route.tsx` as the layout route.

## 3. Code conventions

- **Prettier:** no semicolons, single quotes (in JSX too), `trailingComma: 'es5'`, `printWidth: 80`, `arrowParens: 'always'`, LF.
  - `@trivago/prettier-plugin-sort-imports` with a fixed order: react → libraries → `@/assets` → `@/stores` → `@/lib` → `@/context` → `@/hooks` → `@/components/ui` → `@/components` → `@/features` → relative.
  - `prettier-plugin-tailwindcss` with `tailwindFunctions: ['cn', 'clsx']` so classes are sorted inside `cn()`.
- **ESLint (flat config):** `no-console: error`; unused vars are errors unless prefixed `_`; `consistent-type-imports` with inline `type` (`import { type User } from …`); `no-duplicate-imports`; react-hooks and react-refresh rules; `@tanstack/eslint-plugin-query`.
- **TypeScript:** `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `noUncheckedSideEffectImports`.
- Types come from zod schemas via `z.infer`, not written twice.
- Extend library types with module augmentation in a `.d.ts` file (e.g. TanStack Table `ColumnMeta` with `className`/`thClassName`/`tdClassName`).
- Register the router type (`declare module '@tanstack/react-router' { interface Register { router: typeof router } }`).

## 4. UI patterns

- **Feature context:** each CRUD feature has `<name>-provider.tsx` with a context plus a `use<Name>()` hook that throws if used outside the provider.
- **Dialog state:** `useDialogState<'add' | 'edit' | 'delete'>()` holds which dialog is open; calling `setOpen` with the same value closes it. Keep `currentRow` next to it in the provider.
- **One dialogs file:** `<name>-dialogs.tsx` renders every dialog for the feature; edit/delete dialogs render only when `currentRow` is set and use `key={\`<name>-edit-${currentRow.id}\`}` so the form state resets per row.
- **Table state in the URL:** the route's `validateSearch` zod schema defines `page`, `pageSize` and filters with `.optional().catch(default)` so bad URLs never crash. A `useTableUrlState` hook maps them to TanStack Table state, drops default values from the URL, resets the page when filters change, and has `ensurePageInRange`. Sorting, selection and column visibility stay in local state.
- **Typed route access in features:** `const route = getRouteApi('/_authenticated/users/')`, then `route.useSearch()` / `route.useNavigate()`.
- **Forms:** zod schema → `useForm({ resolver: zodResolver(schema), defaultValues })` → shadcn `<Form>`, `<FormField>`, `<FormMessage>`. Use `.refine` with `path` for cross-field rules. Reset the form when the dialog closes. Give the form an `id` so a footer button can submit it with `form='<id>'`.
- **Reusable data table pieces:** shared `DataTableToolbar`, `DataTableColumnHeader`, `DataTablePagination`, `DataTableBulkActions`, faceted filters; each feature only supplies columns and filter options.
- **Styling:** always merge classes with `cn()` (`clsx` + `tailwind-merge`). Use logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `inset-s-`, `text-start`) so RTL works. Theme colors are CSS variables in `theme.css`; dark mode via `@custom-variant dark`.
- **App providers:** theme, font, direction (RTL) and layout each live in their own `context/*-provider.tsx`, persisted in cookies through `lib/cookies.ts` helpers.
- **Accessibility:** skip-to-main link, `aria-label` on icon-only controls, a top navigation progress bar.

## 5. Error handling

- One `QueryClient` in `main.tsx` holds the global rules:
  - Queries: no retry in dev; at most 3 retries in prod; never retry 401/403. `refetchOnWindowFocus` only in prod; `staleTime: 10s`.
  - `queryCache.onError`: 401 → toast "Session expired", reset the auth store, go to `/sign-in?redirect=<current>`. 500 → toast, and in prod go to `/500` (not in dev, so HMR keeps working).
  - `mutations.onError` → `handleServerError(error)`, one helper that picks the server's message (e.g. `response.data.title`) or a fallback and shows a toast.
- Root route sets `errorComponent` (general error page) and `notFoundComponent` (404 page). Dedicated error pages: 401, 403, 404, 500, 503.
- Pass `queryClient` through router context (`createRootRouteWithContext<{ queryClient: QueryClient }>()`).
- Devtools (React Query, Router) render only in development.
- Logging goes through `if (import.meta.env.DEV)`, never a bare `console.log` (lint blocks it).

## 6. Testing

- Vitest in browser mode with Playwright Chromium (`@vitest/browser-playwright`); run headless in scripts and CI.
- `render` from `vitest-browser-react`, `userEvent` from `vitest/browser`.
- Find elements by role and accessible name (`getByRole('button', { name: /Delete/i })`); assert with `await expect.element(el).toBeInTheDocument() / toBeDisabled() / toHaveValue()`.
- Tests sit next to the file (`users-delete-dialog.test.tsx`).
- `vi.mock` side-effect modules; `beforeEach(() => vi.clearAllMocks())`; use a tiny `Harness` component when a test needs real open/close state; clean up timers.
- Shared fixtures and helpers live in `src/test-utils/` (e.g. `clearCookies`, a table mock).
- Test config: `silent: 'passed-only'`, `unstubEnvs: true`; coverage excludes `components/ui`, `assets`, `routes`, generated files and `test-utils`.

## 7. Tooling and CI

- Scripts: `dev`, `build` (`tsc -b && vite build`), `lint`, `format`, `format:check`, `knip`, `test`, `test:watch`, `test:coverage`, `test:browser:install`.
- CI on push and PR to `main`: `pnpm install --frozen-lockfile` → `pnpm lint` → `pnpm format:check` → install the Playwright browser → `pnpm test` → `pnpm build`.
- knip finds unused files, exports and dependencies.
- Conventional commits (`feat`, `fix`, `refactor`, `chore`, `test`, `ci`, `build(deps)`) with commitizen; semver tags `v$version`; CHANGELOG updated on bump.
- PR template with change types (bug fix, feature, refactor, breaking change) and a checklist.
- Commit `.vscode/settings.json` (format on save with Prettier) and `.vscode/extensions.json`; ignore the rest of `.vscode/`.
- Commit `.env.example` with key names; keep `.env` gitignored. Only `VITE_`-prefixed public values go to the browser.
- SPA hosting: rewrite all paths to `/index.html` (e.g. Netlify `[[redirects]] from="/*" to="/index.html" status=200`).
