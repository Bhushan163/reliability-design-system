import { Component } from '@angular/core';
import { ShowcaseComponent } from './showcase/showcase';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ShowcaseComponent],
  template: `<app-showcase></app-showcase>`
})
export class App {}
