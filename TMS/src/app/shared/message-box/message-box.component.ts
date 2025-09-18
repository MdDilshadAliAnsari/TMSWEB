import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message-box.component.html',
  styleUrls: ['./message-box.component.css']
})
export class MessageBoxComponent {
  @Input() type: 'success' | 'error' | 'warning' | 'info' | 'confirm' = 'info';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() show: boolean = false;

  // 👇 strongly type as boolean
  @Output() confirmed = new EventEmitter<boolean>();

  onConfirm(result: boolean) {
    this.confirmed.emit(result); // ✅ emits boolean, not event
    this.show = false;
  }
}
