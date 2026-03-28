import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { HomepageBodyComponent } from '../../components/homepage-body/homepage-body.component';

@Component({
  selector: 'app-homepage',
  imports: [HeaderComponent, HomepageBodyComponent, FooterComponent],
  template: `
    <div class="page">
      <app-header />
      <app-homepage-body />
      <app-footer />
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
    }
    .page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: #ffffff;
      font-family:
        system-ui,
        -apple-system,
        'Segoe UI',
        Roboto,
        sans-serif;
    }
  `,
})
export class HomepageComponent {}
