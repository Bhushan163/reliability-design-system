import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.html',
  styleUrls: ['./tabs.scss']
})
export class TabsComponent {
  @Input() tabs: { label: string; count: number }[] = [];
  @Input() activeIndex = 0;
  @Output() tabChange = new EventEmitter<number>();

  selectTab(index: number) {
    this.activeIndex = index;
    this.tabChange.emit(index);
  }
}
