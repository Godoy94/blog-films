import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent {
  @Input() message = '';
  @Input() kind: 'warning' | 'danger' = 'warning';
  @Output() closed = new EventEmitter<void>();

  close(): void {
    this.closed.emit();
  }
}
