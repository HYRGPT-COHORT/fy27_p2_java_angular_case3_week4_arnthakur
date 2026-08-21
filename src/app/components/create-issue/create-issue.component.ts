import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { CreateIssueRequest, Priority, Status, IssueType } from '../../models/issue';

// story point must be a prime number
function prime(c: AbstractControl): ValidationErrors | null {
  const n = c.value;
  if (n == null || n === '') return null;
  if (!Number.isInteger(+n) || +n < 2) return { prime: true };
  for (let d = 2; d * d <= +n; d++) if (+n % d === 0) return { prime: true };
  return null;
}

@Component({
  selector: 'app-create-issue',
  templateUrl: './create-issue.component.html',
  styleUrls: ['./create-issue.component.css']
})
export class CreateIssueComponent implements OnInit {
  // dropdown options — typed to the unions in issue.ts (edit here to add/remove values)
  priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  statuses: { value: Status; label: string }[] = [
    { value: 'TODO', label: 'TO DO' },
    { value: 'DEVELOPMENT', label: 'Development' },
    { value: 'TESTING', label: 'Testing' },
    { value: 'COMPLETED', label: 'Completed' },
  ];
  types: IssueType[] = ['BUG', 'TASK', 'STORY', 'EPIC'];

  projects: any[] = [];
  users: any[] = [];
  saving = false;
  serverError = '';

  form = this.fb.group({
    summary: this.fb.control('', { nonNullable: true,
      validators: [Validators.required, Validators.maxLength(255),
                   Validators.pattern(/^[A-Za-z0-9 \-\/\|\.]+$/)] }),
    description: this.fb.control('', { nonNullable: true,
      validators: [Validators.required, Validators.maxLength(255)] }),
    project: new FormControl<number | null>(null, Validators.required),
    assignee: new FormControl<number | null>(null, Validators.required),
    priority: new FormControl<Priority | null>(null, Validators.required),
    status: new FormControl<Status | null>('TODO', Validators.required),
    type: new FormControl<IssueType | null>(null, Validators.required),
    storyPoint: new FormControl<number | null>(null, [Validators.required, prime]),
    sprint: this.fb.control('', { nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[1-9]\d*$/)] }),
    tags: this.fb.control('', { nonNullable: true, validators: [Validators.maxLength(255)] }),
  });

  constructor(
    private fb: FormBuilder,
    private issues: IssueService,
    private projectSvc: ProjectService,
    private userSvc: UserService,
    private auth: AuthService,
    private router: Router
  ) {}

    ngOnInit(): void {
    const ownerId = this.auth.userId();
    if (ownerId != null) this.projectSvc.getByOwner(ownerId).subscribe(p => this.projects = p || []);

    // only ASSIGNEE-role users appear in the assignee dropdown
    this.userSvc.getAll().subscribe(u =>
      this.users = (u || []).filter((x: any) => x.role === 'ASSIGNEE')
    );
  }

  get f() { return this.form.controls; }

  submit(): void {
    if (this.form.invalid || this.saving) { this.form.markAllAsTouched(); return; }

    const createdBy = this.auth.userId();
    if (createdBy == null) { this.router.navigate(['/login']); return; }

    this.saving = true; this.serverError = '';

    // matches CreateIssueRequest exactly — no createdOn/lastUpdated (server sets those)
    const payload: CreateIssueRequest = {
      summary: this.f.summary.value.trim(),
      description: this.f.description.value.trim(),
      project: this.f.project.value!,
      assignee: this.f.assignee.value!,
      priority: this.f.priority.value!,
      status: this.f.status.value!,
      type: this.f.type.value!,
      storyPoint: +this.f.storyPoint.value!,
      sprint: this.f.sprint.value,
      tags: this.f.tags.value,
      createdBy,
    };
    this.issues.create(payload).subscribe({
      next: () => this.router.navigate(['/project-owner-dashboard']),
      error: (e) => { this.serverError = e?.error?.message || 'Could not create issue.'; this.saving = false; }
    });
  }

  cancel(): void { this.router.navigate(['/project-owner-dashboard']); }
}
