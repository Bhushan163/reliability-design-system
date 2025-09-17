import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.html',
  styleUrls: ['./tabs.scss']
})
export class TabsComponent {
  tabs = [
    { label: 'Tab 1', count: 5 },
    { label: 'Tab 2', count: 10 },
    { label: 'Tab 3', count: 2 }
  ];

  activeIndex = 0;

  selectTab(index: number) {
    this.activeIndex = index;
  }
}
