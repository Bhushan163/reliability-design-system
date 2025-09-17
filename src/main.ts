import { bootstrapApplication } from '@angular/platform-browser';
import { ShowcaseComponent } from './app/showcase/showcase';

bootstrapApplication(ShowcaseComponent)
  .catch(err => console.error(err));
