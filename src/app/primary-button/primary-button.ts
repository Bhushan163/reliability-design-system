import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  templateUrl: './primary-button.html',
  styleUrls: ['./primary-button.scss']
})
export class PrimaryButton {
  @Input() label = 'Button';
}
