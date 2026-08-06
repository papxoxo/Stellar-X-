# Contributing Guidelines

Thank you for contributing to the **Stellar X** interactive learning platform! This guide provides standard conventions, architecture boundaries, setup procedures, and pull request requirements for developer onboarding.

---

## 🛠️ 1. Project Setup

### Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

### Installation & Local Development
```bash
# 1. Clone the repository
git clone https://github.com/stellar-x/stellar-x-platform.git
cd stellar-x-platform

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Run TypeScript & production bundle verification
npm run build
```

---

## 🌿 2. Branch Naming Conventions

All development must occur on topic branches created from `main`. Use the following prefixes:

* **Feature Branches**: `feature/<group-id>-<short-description>`  
  *Example*: `feature/group-a-mission-2-quiz`
* **Bug Fixes**: `fix/<component-or-bug-name>`  
  *Example*: `fix/aira-assistant-hint-state`
* **Documentation**: `docs/<topic-name>`  
  *Example*: `docs/engine-api-update`
* **Refactoring & Engine**: `engine/<feature-name>`  
  *Example*: `engine/timeline-interpolation`

---

## 🎯 3. Architecture Boundaries

### Code Organization Rules

```text
src/
├── frontend/             # Shared UI components & page views (LandingPage, MissionLibrary, etc.)
├── engine/               # Reusable 3D engine runtimes & registries (Canvas, Timeline, Physics)
├── groups/               # Curriculum group ownership (group-a, group-b, group-c)
├── shared/               # Shared cross-cutting components (Earth, Starfield, gameStore)
├── types/                # Core TypeScript interfaces (mission.ts)
├── utils/                # Web Audio synthesizer & Spline registry
└── assets/               # Preloader & static media assets
```

### Shared Code vs Group Code

| Category | Where it Belongs | Rules |
| :--- | :--- | :--- |
| **Shared Code** | `src/frontend/`, `src/engine/`, `src/shared/`, `src/types/`, `src/utils/` | Code used across multiple missions or platform views. Must NOT contain group-specific or mission-specific hardcoded data. |
| **Group Code** | `src/groups/group-a/`, `src/groups/group-b/`, `src/groups/group-c/` | Group-specific mission data, content, cinematics, timelines, AIRA knowledge, and `Mission.tsx` entries. Must NOT import from sibling group folders. |

---

## 🚀 4. How to Add a New Mission (e.g. Mission 2)

Our architecture uses a **Generic Mission Framework** where new missions plug directly into the group without altering core engine runtimes:

1. **Create Mission Directory**:
   ```bash
   mkdir -p src/groups/group-a/missions/mission-2-space-secrets/content
   mkdir -p src/groups/group-a/missions/mission-2-space-secrets/aira
   ```

2. **Define `config.ts`**:
   Create `src/groups/group-a/missions/mission-2-space-secrets/config.ts` with metadata (`id`, `title`, `totalXP`, `badge`).

3. **Define Mission Entry (`Mission.tsx`)**:
   Create `src/groups/group-a/missions/mission-2-space-secrets/Mission.tsx` orchestrating the intro, activities, visualizations, and completion views for Mission 2.

4. **Export in Group Entry (`src/groups/group-a/index.ts`)**:
   Import `mission2` and append it to `groupAMissions` array.

5. **Verify**:
   Run `npm run build` to confirm compilation.

---

## 📐 5. Coding Standards

* **TypeScript**: Strict mode enabled. Avoid `any` types; define explicit interfaces in `src/types/mission.ts` or local component props.
* **React Components**: Functional components with `React.FC<Props>`.
* **Imports**: Use standard relative imports. Group files must never import from sibling group directories (`group-a` must not import `group-b`).
* **Styling**: Vanilla CSS with Tailwind design tokens defined in `src/index.css`.

---

## 📋 6. Pull Request Checklist

Before submitting a Pull Request (PR), verify:

- [ ] `npm run build` completes with **0 errors**.
- [ ] `npx tsc --noEmit` passes cleanly.
- [ ] No cross-group dependencies introduced.
- [ ] Group and mission README files updated if new files were added.
- [ ] Commit messages follow conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`).
