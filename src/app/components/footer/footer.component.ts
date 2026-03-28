import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  template: `
    <footer class="site-footer">
      <p class="note">Placeholder — replace with real links and legal copy.</p>
      <p class="copy">© {{ year }} Acme Co</p>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }
    .site-footer {
      padding: 1rem 1.25rem;
      background: #0f172a;
      color: #94a3b8;
      border-top: 1px solid #1e293b;
      text-align: center;
      font-size: 0.85rem;
    }
    .note {
      margin: 0 0 0.35rem;
    }
    .copy {
      margin: 0;
      color: #64748b;
      font-size: 0.8rem;
    }
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
