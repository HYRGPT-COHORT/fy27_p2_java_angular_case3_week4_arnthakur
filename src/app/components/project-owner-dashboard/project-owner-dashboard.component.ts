import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { IssueService } from '../../services/issue.service';
import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';
import { Issue } from '../../models/issue';
import { Project } from '../../models/project';

interface Column { key: string; label: string; statuses: string[]; }
interface UserLite { id: number; name: string; profilePicture: string; }

// 'TO DO' / 'to_do' / ' TODO ' -> 'TODO'  (casing/space/underscore proof)
function norm(s: any): string {
  return (s ?? '').toString().trim().toUpperCase().replace(/[\s_-]+/g, '');
}

@Component({
  selector: 'app-project-owner-dashboard',
  templateUrl: './project-owner-dashboard.component.html',
  styleUrls: ['./project-owner-dashboard.component.css']
})
export class ProjectOwnerDashboardComponent implements OnInit {
  projects: Project[] = [];
  selected: Project | null = null;
  allIssuesForProject: Issue[] = [];
  ownerIssueCount = 0;
  search = '';
  filterAssignee = '';
  filterPriority = '';
  loading = true;

  private issuesMaster: Issue[] = [];
  private userMap = new Map<number, UserLite>();

  // statuses stored pre-normalised (no spaces/underscores) so matching is format-proof
  columns: Column[] = [
    { key: 'todo', label: 'TODO',        statuses: ['TODO'] },
    { key: 'dev',  label: 'DEVELOPMENT', statuses: ['DEVELOPMENT', 'INPROGRESS'] },
    { key: 'test', label: 'TESTING',     statuses: ['TESTING'] },
    { key: 'done', label: 'COMPLETED',   statuses: ['COMPLETED', 'DONE'] },
  ];

  constructor(
    private auth: AuthService,
    private issues: IssueService,
    private projectSvc: ProjectService,
    private userSvc: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const ownerId = this.auth.userId();
    if (ownerId == null) { this.router.navigate(['/login']); return; }

    this.userSvc.getAll().subscribe({
      next: (users) => (users || []).forEach(u =>
        this.userMap.set(u.id, {
          id: u.id,
          name: u.name,
          profilePicture: u.profilePicture ?? ''
        })),
      error: () => {}
    });

    this.projectSvc.getByOwner(ownerId).subscribe({
      next: (list) => {
        this.projects = list || [];
        this.selected = this.projects[0] ?? null;
        this.loadAllIssues(ownerId);
      },
      error: () => { this.loading = false; }
    });
  }

  private loadAllIssues(ownerId: number): void {
    this.issues.getAll().subscribe({
      next: (list) => {
        this.issuesMaster = list || [];
        this.ownerIssueCount =
          this.issuesMaster.filter(i => Number((i as any).createdBy) === Number(ownerId)).length;

        // ONE diagnostic: if this logs [] while getAll returned issues, it's the data case
        // (issues saved against a different project than the selected one). Remove once green.
        this.applyProject();
        console.log('[owner-dash] selected id:', this.selected?.id,
                    '| issue project values:', this.issuesMaster.map(i => (i as any).project),
                    '| matched to board:', this.allIssuesForProject.length);

        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  onProjectChange(): void { this.applyProject(); }

  private applyProject(): void {
    const projId = this.selected?.id ?? null;
    this.allIssuesForProject = projId != null
      ? this.issuesMaster.filter(i => Number((i as any).project) === Number(projId))
      : [];
  }

  assigneeName(i: Issue): string {
    const id = Number((i as any).assignee);
    return this.userMap.get(id)?.name ?? ('User #' + id);
  }
  assigneePhoto(i: Issue): string {
    const id = Number((i as any).assignee);
    return this.userMap.get(id)?.profilePicture ?? '';
  }

  get assigneeNames(): string[] {
    return [...new Set(this.allIssuesForProject.map(i => this.assigneeName(i)))];
  }

  private matches(i: Issue): boolean {
    const okAssignee = !this.filterAssignee || this.assigneeName(i) === this.filterAssignee;
    const okPriority = !this.filterPriority || i.priority === this.filterPriority;
    let okSearch = true;
    if (this.search.trim()) {
      try {
        const re = new RegExp(this.search, 'i');
        okSearch = re.test(i.summary || '') || re.test(i.description || '');
      } catch { okSearch = true; }
    }
    return okAssignee && okPriority && okSearch;
  }

  issuesFor(col: Column): Issue[] {
    return this.allIssuesForProject.filter(
      i => col.statuses.includes(norm((i as any).status)) && this.matches(i)
    );
  }
  count(col: Column): number { return this.issuesFor(col).length; }

  fmt(d?: string | Date | null): string {
    if (!d) return '—';
    const dt = new Date(d);
    if (isNaN(dt.getTime())) return '—';
    const p = (n: number) => `${n}`.padStart(2, '0');
    return `${p(dt.getDate())}-${p(dt.getMonth() + 1)}-${dt.getFullYear()}`;
  }

  photo(): string { return this.auth.photoUrl(); }
  initials(): string { return this.auth.initials(); }
  name(): string { return this.auth.username(); }
  email(): string { return this.auth.email(); }
  go(path: string): void { this.router.navigate([path]); }
  logout(): void { this.auth.logout(); this.router.navigate(['/login']); }
}
