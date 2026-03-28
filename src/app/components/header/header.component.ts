import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="site-header">
      <a class="brand" href="/" routerLink="/">Acme Co</a>
      <nav class="nav" aria-label="Primary">
        <a href="/" routerLink="/">Home</a>
        <span class="muted">About</span>
        <span class="muted">Contact</span>
      </nav>
    </header>
  `,
  styles: `
    :host {
      display: block;
    }
    .site-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 0.75rem 1.25rem;
      background: #0f172a;
      color: #f8fafc;
      border-bottom: 1px solid #1e293b;
    }
    .brand {
      font-weight: 700;
      font-size: 1.05rem;
      color: inherit;
      text-decoration: none;
    }
    .brand:hover {
      text-decoration: underline;
    }
    .nav {
      display: flex;
      gap: 1rem;
      align-items: center;
      font-size: 0.9rem;
    }
    .nav a {
      color: #e2e8f0;
      text-decoration: none;
    }
    .nav a:hover {
      text-decoration: underline;
    }
    .muted {
      color: #64748b;
      cursor: default;
    }
  `,
})
export class HeaderComponent {}
