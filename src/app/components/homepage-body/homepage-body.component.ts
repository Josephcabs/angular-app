import { Component } from '@angular/core';

@Component({
  selector: 'app-homepage-body',
  imports: [],
  template: `
    <main class="body">
      <section class="hero">
        <h1>Homepage</h1>
        <p class="lead">
          Main content area — add hero media, features, or CTAs here.
        </p>
        <div class="cards">
          <article class="card">
            <h2>Section A</h2>
            <p>Placeholder block for primary CTA or highlight.</p>
          </article>
          <article class="card">
            <h2>Section B</h2>
            <p>Placeholder for secondary content or testimonials.</p>
          </article>
          <article class="card">
            <h2>Section C</h2>
            <p>Placeholder for lists, grids, or embedded widgets.</p>
          </article>
        </div>
      </section>
    </main>
  `,
  styles: `
    :host {
      display: block;
    }
    .body {
      flex: 1;
      min-height: 0;
    }
    .hero {
      max-width: 960px;
      margin: 0 auto;
      padding: 2rem 1.25rem 3rem;
    }
    h1 {
      margin: 0 0 0.5rem;
      font-size: clamp(1.75rem, 4vw, 2.25rem);
      font-weight: 700;
      color: #0f172a;
    }
    .lead {
      margin: 0 0 2rem;
      font-size: 1.05rem;
      line-height: 1.55;
      color: #475569;
      max-width: 42rem;
    }
    .cards {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }
    .card {
      padding: 1.25rem;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
    }
    .card h2 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
      font-weight: 600;
      color: #334155;
    }
    .card p {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.5;
      color: #64748b;
    }
  `,
})
export class HomepageBodyComponent {}
