import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { IssueService } from '../../services/issue.service';
import { Issue, Status } from '../../models/issue';

interface Column { key: Status; label: string; icon: string; }

@Component({
  selector: 'app-assignee-dashboard',
  templateUrl: './assignee-dashboard.component.html',
  styleUrls: ['./assignee-dashboard.component.css'],
})
export class AssigneeDashboardComponent implements OnInit {
  issues: Issue[] = [];
  search = '';
  invalidRegex = false;

  // keys MUST equal your issue.status ENUM members
  columns: Column[] = [
    { key: 'TODO',        label: 'TO DO',       icon: '≣' },
    { key: 'DEVELOPMENT', label: 'DEVELOPMENT', icon: '⚙' },
    { key: 'TESTING',     label: 'TESTING',     icon: '🧪' },
    { key: 'COMPLETED',   label: 'COMPLETED',   icon: '✓' },
  ];

  constructor(
    private router: Router,
    public auth: AuthService,
    private issueService: IssueService
  ) {}

  ngOnInit(): void {
    const me = this.auth.userId();
    if (me == null) { this.router.navigate(['/login']); return; }
    this.issueService.getByAssignee(me).subscribe(list => (this.issues = list));
  }

  /** RegEx filter across summary + description */
  get filtered(): Issue[] {
    const q = this.search.trim();
    if (!q) { this.invalidRegex = false; return this.issues; }
    let re: RegExp;
    try { re = new RegExp(q, 'i'); this.invalidRegex = false; }
    catch { this.invalidRegex = true; return this.issues; }
    return this.issues.filter(i => re.test(i.summary) || re.test(i.description));
  }

  issuesFor(status: Status): Issue[] {
    return this.filtered.filter(i => i.status === status);
  }

  get displayName(): string { return this.auth.username() || 'User'; }
  get displayEmail(): string { return this.auth.email() || ''; }
  get initials(): string {
    return this.displayName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  editIssue(id: number): void { this.router.navigate(['/issue-detail', id]); }
  logout(): void { this.auth.logout(); this.router.navigate(['/login']); }
}
