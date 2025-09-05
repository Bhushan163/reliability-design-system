import { Component, signal } from '@angular/core';
import { PrimaryButton } from './primary-button/primary-button';
import { CheckboxComponent } from './checkbox/checkbox';
import { RadioButtonComponent } from './radio-button/radio-button';
import { TextFieldComponent } from './text-field/text-field'; 
import { TabsComponent } from './tabs/tabs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    PrimaryButton,
    CheckboxComponent,
    RadioButtonComponent,
    TextFieldComponent,
    TabsComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('design-system');

  // ✅ Signals
  isChecked = signal(false);
  selectedOption = signal('');
  textValue = signal('');
  activeTab = signal(0);

  // ✅ Tabs data
  tabs = [
    { label: 'Tab', count: 3 },
    { label: 'Tab', count: 3 },
    { label: 'Tab', count: 3 },
    { label: 'Tab', count: 3 },
    { label: 'Tab', count: 3 },
    { label: 'Tab', count: 3 }
  ];

  // ✅ Checkbox change
  onCheckboxChange(value: boolean) {
    this.isChecked.set(value);
    console.log('Checkbox state:', value);
  }

  // ✅ Radio change
  onRadioChange(value: string) {
    this.selectedOption.set(value);
    console.log('Selected radio option:', value);
  }

  // ✅ Text field change
  onTextChange(value: string) {
    this.textValue.set(value);
    console.log('Text field value:', value);
  }

  // ✅ Tab change
  onTabChange(index: number) {
    this.activeTab.set(index);
    console.log('Active tab index:', index);
  }
}
