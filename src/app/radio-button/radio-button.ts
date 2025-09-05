import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-radio-button',
  templateUrl: './radio-button.html',
  styleUrls: ['./radio-button.scss']
})
export class RadioButtonComponent {
  @Input() name: string = '';
  @Input() value: string = '';
  @Input() label: string = '';
  @Input() checked: boolean = false;
  @Input() disabled: boolean = false;
}
