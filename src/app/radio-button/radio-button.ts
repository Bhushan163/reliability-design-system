import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-radio-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio-button.html',
  styleUrls: ['./radio-button.scss']
})
export class RadioButtonComponent {
  selectedOption: string = 'option1';

  selectOption(option: string) {
    this.selectedOption = option;
  }
}
