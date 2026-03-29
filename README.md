# Gaming Features Admin Panel

A configuration dashboard for managing three independent gaming features: **Leaderboard**, **Raffle**, and **Wheel (Spin-to-Win)**. Operators can create, configure, and manage each feature through a clean admin interface.

---

## Architecture

The project follows **Feature-Sliced Design (FSD)**, a methodology that enforces strict module boundaries and unidirectional dependencies.

### Layer Hierarchy

```
app → features → shared
```

- `app/` — Application shell: providers, router, global error boundary, theme
- `features/` — Three fully independent feature modules (leaderboard, raffle, wheel)
- `pages/` — Route-level pages outside feature boundaries (Home, 404)
- `shared/` — Cross-cutting utilities: API client, form fields, DataTable, notifications

### Module Independence

The central mechanism is the **Feature Registry** (`src/app/router/featureRegistry.ts`). Each feature exports a `routes` array and a `navConfig` object from its `index.ts`. The registry is a single array — adding or removing a feature requires changing exactly one file. Nothing else changes.

```
To remove Wheel: delete src/features/wheel/ and remove its line from featureRegistry.ts
```

Each feature is wrapped in its own `ErrorBoundary` via `FeatureLayout`. A crash in one feature cannot affect the others.

**Dependency rule:** `features/X` may only import from `shared/`. Features never import from each other.

### Folder Structure

```
src/
├── app/
│   ├── App.tsx
│   ├── providers/           # QueryProvider, ThemeProvider, NotificationProvider
│   ├── router/
│   │   ├── featureRegistry.ts   ★ single coupling point
│   │   ├── index.tsx            # createBrowserRouter assembly
│   │   └── layouts/
│   │       ├── RootLayout.tsx   # Sidebar + AppBar + Breadcrumbs
│   │       └── FeatureLayout.tsx # per-feature ErrorBoundary + Suspense
│   └── styles/theme.ts
│
├── features/
│   ├── leaderboard/
│   │   ├── index.ts         # public API (routes + nav)
│   │   ├── routes.tsx
│   │   ├── model/           # types, Zod schemas, constants
│   │   ├── api/             # axios functions + TanStack Query hooks
│   │   └── ui/              # 4 pages + components
│   ├── raffle/              # same structure
│   └── wheel/               # same structure + WheelPreview.tsx
│
├── pages/
│   ├── home/
│   └── not-found/
│
└── shared/
    ├── api/            # apiClient.ts (axios instance), types
    ├── config/         # global route constants
    ├── lib/            # queryKeys factory, notifications hook, navigation guard, formatters
    └── ui/components/  # DataTable, FormFields, PageHeader, DetailField, EmptyState,
                        # LoadingSkeleton, ConfirmDialog, ErrorFallback
```

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Framework | React | 18.3 | UI rendering |
| Language | TypeScript | 5.9 | Type safety |
| Build Tool | Vite | 8 | Dev server + bundler |
| Routing | React Router | 6.30 | Client-side routing |
| UI Library | Material UI | 5.18 | Component library |
| Date Picker | MUI X Date Pickers | 6.20 | Date/time inputs |
| Server State | TanStack React Query | 5.95 | Data fetching + caching |
| Form Management | React Hook Form | 7.72 | Form state |
| Validation | Zod | 3.25 | Schema validation |
| HTTP | Axios | 1.13 | API requests |
| Notifications | notistack | 3.0 | Toast notifications |
| Error Boundaries | react-error-boundary | 4.1 | Declarative error boundaries |
| Date Utility | dayjs | 1.11 | Date formatting + MUI X Date Pickers adapter |
| Form-Zod Bridge | @hookform/resolvers | 3.10 | Connects React Hook Form with Zod via `zodResolver` |
| Icons | @mui/icons-material | 5.18 | MUI SVG icon library |
| Mock API | JSON Server | 0.17 | Zero-config REST API |
| Dev Runner | Node.js script | built-in | Run Vite + JSON Server together via `scripts/dev.mjs` |

---

## Getting Started

**Requirements:** Node.js 20+, npm 9+

```bash
git clone <repo-url>
cd gaming-admin
npm install
npm run dev
```

- App: http://localhost:5173
- Mock API: http://localhost:3001

Both start with a single `npm run dev`. No additional setup required.

> **Optional:** Set `VITE_API_BASE_URL` to point at a different API (defaults to `http://localhost:3001`).

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server + JSON Server in parallel |
| `npm run dev:client` | Start Vite only |
| `npm run dev:server` | Start JSON Server only (port 3001, programmatic) |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## API Reference

Base URL: `http://localhost:3001`

JSON Server provides standard REST endpoints. Pagination metadata is returned in the `X-Total-Count` response header.

### Query Parameters

| Param | Description | Example |
|---|---|---|
| `_page` | Page number (1-indexed) | `_page=1` |
| `_limit` | Items per page | `_limit=10` |
| `_sort` | Sort field | `_sort=createdAt` |
| `_order` | Sort direction | `_order=desc` |
| `status` | Filter by status | `status=active` |

### Endpoints

| Resource | GET list | GET one | POST | PATCH | DELETE |
|---|---|---|---|---|---|
| Leaderboards | `/leaderboards` | `/leaderboards/:id` | `/leaderboards` | `/leaderboards/:id` | `/leaderboards/:id` |
| Raffles | `/raffles` | `/raffles/:id` | `/raffles` | `/raffles/:id` | `/raffles/:id` |
| Wheels | `/wheels` | `/wheels/:id` | `/wheels` | `/wheels/:id` | `/wheels/:id` |

### Example Request/Response

```http
GET /leaderboards?_page=1&_limit=10&_sort=createdAt&_order=desc&status=active
```

```json
[
  {
    "id": "lb-1",
    "title": "March Madness Points Race",
    "description": "Earn points by playing eligible games",
    "startDate": "2026-03-01T00:00:00.000Z",
    "endDate": "2026-03-31T23:59:59.000Z",
    "status": "active",
    "scoringType": "points",
    "prizes": [
      { "id": "lbp-1", "rank": 1, "name": "Grand Prize", "type": "coins", "amount": 50000, "imageUrl": "" }
    ],
    "maxParticipants": 1000,
    "createdAt": "2026-02-15T10:00:00.000Z",
    "updatedAt": "2026-02-15T10:00:00.000Z"
  }
]
```
Response header: `X-Total-Count: 3`

---

## პროექტის დიზაინის გადაწყვეტილებები

### 1. ფიჩერებად დაყოფილი დიზაინი და მოდულური დამოუკიდებლობა

პროექტის ყველაზე მნიშვნელოვანი არქიტექტურული გადაწყვეტილება იყო **Feature-Sliced Design (FSD)** მეთოდოლოგიის გამოყენება. ამ მიდგომამ მოგვცა საშუალება, თითოეული ფიჩერი (Leaderboard, Raffle, Wheel) ისე დაგვეპროექტებინა, რომ ნებისმიერ მათგანს სრულიად დამოუკიდებლად ეარსება. ფიჩერებს შორის ერთადერთი კავშირი არის `featureRegistry.ts` ფაილი, სადაც ყველა ფიჩერი ერთ მასივში რეგისტრირდება. ამ ფაილიდან ერთი ხაზის წაშლა ფიჩერის სრულ "ამოღებას" ნიშნავს — სხვა ფიჩერები ანდა UI არ ფუჭდება.

### 2. ფერ ფიჩერ ერორების დაჰენდლვა

ყოველ ფიჩერს საკუთარი `ErrorBoundary` აქვს `FeatureLayout`-ში. ეს ნიშნავს, რომ თუ Wheel ფიჩერში კრიტიკული შეცდომა მოხდება, Leaderboard-ი და Raffle-ი გამართულად განაგრძობენ მუშაობას. ტრადიციულ მიდგომაში ერთი global error boundary გამოიყენება, რაც მთლიანი აპლიკაციის "ჩამოვარდნას" გამოიწვევდა. FSD-სთან ერთად per-feature boundary ლოგიკურია, რადგან boundary ემთხვევა feature-ის "კომპეტენციას".

### 3. JSON Server — ზერო კონფიგ ბექის სტრატეგია

Backend-ის სტრატეგიისათვის JSON Server ავირჩიე, რადგან ის საკმაოდ მოსახერხებელია მსგავსი დავალებებისთვის. სრული CRUD ოპერაციები, pagination (`X-Total-Count` header), sorting და filtering — ყველაფერი `db.json` ფაილიდან მუშაობს, ცალკე ბექის კოდის გარეშე. Node.js-ის built-in `child_process.spawn`-ის გამოყენებით დაწერილი `scripts/dev.mjs` სკრიპტი ერთი `npm run dev` კომანდით Vite dev server-სა და JSON Server-ს ერთდროულად ამუშავებს. JSON Server პროგრამულად იწყება (CLI-ს გარეშე), რაც Node.js v20+ ვერსიებთან თავსებადობას უზრუნველყოფს.