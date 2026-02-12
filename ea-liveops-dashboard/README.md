# EA LiveOps Dashboard

Internal platform for managing live game operations across EA studios. Built with Angular 14, this dashboard provides tools for monitoring player telemetry, scheduling content releases, managing in-game economies, and tracking deployment health.

## Quick Start

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200/`. The app runs with mock data — no backend required.

## Running Tests

```bash
ng test                    # Run tests
ng test --code-coverage    # Run tests with coverage report
```

Coverage reports are generated in `./coverage/ea-liveops-dashboard/`.

> **Note:** Test coverage is currently low (~8-12%) and needs improvement. Only `AuthService` and `DataTableComponent` have test coverage.

## Architecture

```
src/app/
├── core/                          # Singleton services, guards, interceptors
│   ├── services/                  # AuthService, ApiService, WebSocketService, etc.
│   ├── guards/                    # AuthGuard, RoleGuard, FeatureFlagGuard
│   ├── interceptors/              # Auth, Error, Cache interceptors
│   └── models/                    # Core interfaces (User, Auth, Notification)
├── shared/                        # Reusable components, pipes, directives, utils
│   ├── components/                # DataTable, MetricCard, StatusBadge, etc.
│   ├── pipes/                     # TimeAgo, NumberAbbreviate, Duration, etc.
│   ├── directives/                # Permission, ClickOutside, AutoFocus
│   └── utils/                     # date-utils, number-utils, array-utils, etc.
├── features/
│   ├── player-analytics/          # DAU/MAU/CCU, retention, cohort analysis
│   ├── live-events/               # Event scheduling, rewards, eligibility
│   ├── economy/                   # Currency flows, marketplace, price alerts
│   ├── deployments/               # Pipeline tracking, rollouts, hotfixes
│   ├── qa/                        # Test runs, coverage reports, flaky tests
│   └── settings/                  # User management, feature flags, API keys
└── mocks/                         # Mock data generators and fixtures
```

## Feature Modules

| Module | Description | Components | Services |
|--------|-------------|------------|----------|
| **Player Analytics** | Real-time and historical player metrics | 7 | 2 |
| **Live Events Manager** | Content scheduling and event configuration | 6 | 3 |
| **Economy Monitor** | In-game economy health monitoring | 6 | 3 |
| **Deployment Tracker** | Multi-stage release management | 6 | 3 |
| **QA Automation** | Test execution monitoring and coverage | 6 | 3 |
| **Studio Settings** | Admin configuration and RBAC | 6 | 3 |

## Game Titles

The dashboard manages operations for:
- EA SPORTS FC 26
- Madden NFL 26
- Battlefield 2042
- Apex Legends
- The Sims 5
- EA SPORTS College Football 26
- Star Wars Jedi: Survivor
- Need for Speed Unbound

## Tech Stack

- Angular 14.2
- TypeScript 4.7 (strict mode)
- Angular Material
- Chart.js / ng2-charts
- RxJS 7
- Karma + Jasmine
