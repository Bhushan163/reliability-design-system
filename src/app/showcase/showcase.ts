import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import your standalone components
import { PrimaryButton } from '../primary-button/primary-button';
import { CheckboxComponent } from '../checkbox/checkbox';
import { RadioButtonComponent } from '../radio-button/radio-button';
import { TabsComponent } from '../tabs/tabs';
import { TextFieldComponent } from '../text-field/text-field';

@Component({
  selector: 'app-showcase',
  standalone: true,
  imports: [
    CommonModule,
    PrimaryButton,
    CheckboxComponent,
    RadioButtonComponent,
    TabsComponent,
    TextFieldComponent
  ],
  templateUrl: './showcase.html',
  styleUrls: ['./showcase.scss']
})
export class ShowcaseComponent {
  mode: 'preview' | 'code' = 'preview';
  activeTab: 'html' | 'ts' | 'scss' = 'html';

  components = [
    {
      name: 'Primary Button',
      selector: 'app-primary-button',
      component: PrimaryButton,
      code: {
        html: `<app-primary-button></app-primary-button>`,
        ts: `// primary-button.ts (sample TS code here)`,
        scss: `// primary-button.scss (sample SCSS code here)`
      }
    },
    {
      name: 'Checkbox',
      selector: 'app-checkbox',
      component: CheckboxComponent,
      code: {
        html: `<app-checkbox></app-checkbox>`,
        ts: `// checkbox.ts (sample TS code here)`,
        scss: `// checkbox.scss (sample SCSS code here)`
      }
    },
    {
      name: 'Radio Button',
      selector: 'app-radio-button',
      component: RadioButtonComponent,
      code: {
        html: `<app-radio-button></app-radio-button>`,
        ts: `// radio-button.ts (sample TS code here)`,
        scss: `// radio-button.scss (sample SCSS code here)`
      }
    },
    {
      name: 'Tabs',
      selector: 'app-tabs',
      component: TabsComponent,
      code: {
        html: `<app-tabs></app-tabs>`,
        ts: `// tabs.ts (sample TS code here)`,
        scss: `// tabs.scss (sample SCSS code here)`
      }
    },
    {
      name: 'Text Field',
      selector: 'app-text-field',
      component: TextFieldComponent,
      code: {
        html: `<app-text-field></app-text-field>`,
        ts: `// text-field.ts (sample TS code here)`,
        scss: `// text-field.scss (sample SCSS code here)`
      }
    }
  ];

  selectedComponent = this.components[0];

  selectComponent(component: any) {
    this.selectedComponent = component;
    this.mode = 'preview';
    this.activeTab = 'html';
  }

  switchTab(tab: 'html' | 'ts' | 'scss') {
    this.activeTab = tab;
  }
}
