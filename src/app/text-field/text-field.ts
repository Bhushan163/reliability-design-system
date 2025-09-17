import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-field',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './text-field.html',
  styleUrls: ['./text-field.scss']
})
export class TextFieldComponent {
  @Input() label: string = 'Label'; // used as both floating label & placeholder
  @Input() supportingText: string = '';
  @Input() type: string = 'text';
  @Input() leftIcon: string = '';
  @Input() rightIcon: string = '';

  value: string = '';
  isFocused: boolean = false;

  onFocus() {
    this.isFocused = true;
  }

  onBlur() {
    this.isFocused = false;
  }
}
