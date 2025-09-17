import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  standalone: true, // ✅ This is important
  templateUrl: './checkbox.html',
  styleUrls: ['./checkbox.scss']
})
export class CheckboxComponent {
  @Input() label: string = 'Terms and Conditions';
  @Input() checked: boolean = false;
  @Input() disabled: boolean = false;
  @Output() checkedChange = new EventEmitter<boolean>();

  toggleCheck() {
    if (!this.disabled) {
      this.checked = !this.checked;
      this.checkedChange.emit(this.checked);
    }
  }
}