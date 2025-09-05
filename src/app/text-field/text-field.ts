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
  // Label that floats when focused or filled
  @Input() label: string = '';

  // Placeholder text (visible only when not focused and empty)
  @Input() placeholder: string = '';

  // Supporting helper text
  @Input() supportingText: string = '';

  // Input type (text, password, email, etc.)
  @Input() type: string = 'text';

  // Left icon (can be string or emoji)
  @Input() leftIcon: string = '';

  // Right icon (optional)
  @Input() rightIcon: string = '';

  // Bound input value
  value: string = '';

  // Focus state
  isFocused: boolean = false;
}
