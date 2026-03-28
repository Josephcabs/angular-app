# angular-app

Small Angular 19 app with a homepage layout (header, main body, footer) and SSR support.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Dev server at `http://localhost:4200/` |
| `npm run build` | Production build → `dist/angular-app` |
| `npm run serve:ssr:angular-app` | Run the Node SSR server (after `npm run build`) |

---

## Components in Angular

A **component** is a reusable UI unit: TypeScript class + template (HTML) + optional styles. Angular renders it wherever you place its **selector** in a template (for example `<app-header />`).

In this project, components are **standalone**: they declare their own dependencies in an `imports` array instead of belonging to an `NgModule`. The root shell is `AppComponent`, which only hosts a `<router-outlet />` so routed pages can render inside it.

Rough layout of this repo:

| Path | Role |
| --- | --- |
| `src/app/pages/homepage/` | Page-level component that composes the layout |
| `src/app/components/header/` | Top bar / navigation |
| `src/app/components/homepage-body/` | Main content for the home route |
| `src/app/components/footer/` | Footer |

The homepage component imports those pieces and lists them in `imports`, which makes their selectors valid in the homepage template. That pattern—building pages by composing smaller components—is the normal way to structure an Angular UI.

For the full picture, see the official guide: [Angular Components](https://angular.dev/guide/components).

---

## Routing in Angular

**Routing** maps URL paths to components. The browser URL decides which component tree appears inside `<router-outlet />`.

Configuration lives in a **`Routes`** array. Here, the empty path `''` loads `HomepageComponent` for `/`:

```typescript
export const routes: Routes = [
  { path: '', component: HomepageComponent },
];
```

That array is registered when the app bootstraps via **`provideRouter(routes)`** in `app.config.ts`. Child components can use **`RouterLink`** (and `routerLink`) for client-side navigation without full page reloads.

Server-side rendering uses extra route metadata in `app.routes.server.ts` (for example prerender mode); that is separate from the browser route table but aligned with the same paths.

More detail: [Angular Routing](https://angular.dev/guide/routing).
