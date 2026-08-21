import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Issue, Priority } from '../../../models/issue';

@Component({
  selector: 'app-issue-card',
  templateUrl: './issue-card.component.html',
  styleUrls: ['./issue-card.component.css'],
})
export class IssueCardComponent {
  @Input() issue!: Issue;
  @Input() assigneeName = '';
  @Input() assigneeInitials = '';
  @Input() canRemove = false;            // owner dashboard passes true to show delete
  @Output() edit = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();   // <-- fixes the TS2345 error

  prioClass(p: Priority): string {
    if (p === 'HIGH' || p === 'CRITICAL') { return 'p-high'; }
    return p === 'MEDIUM' ? 'p-med' : 'p-low';
  }
}
