import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { IssueService } from '../../services/issue.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-issue-detail',
  templateUrl: './issue-detail.component.html',
  styleUrls: ['./issue-detail.component.css'],
})
export class IssueDetailComponent implements OnInit {
  form!: FormGroup;
  issueId!: number;
  assignees: User[] = [];

  statuses = ['TODO', 'DEVELOPMENT', 'TESTING', 'COMPLETED'];

  priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  types = ['BUG', 'TASK', 'STORY', 'EPIC'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    public auth: AuthService,
    private userService: UserService,
    private issueService: IssueService
  ) {}

  ngOnInit(): void {
    this.issueId = Number(this.route.snapshot.paramMap.get('id'));
    this.form = this.fb.group({
      summary: ['', Validators.required],
      description: [''],
      status: ['TODO', Validators.required],
      priority: ['MEDIUM', Validators.required],
      type: ['BUG', Validators.required],
      assignee: [null],
      createdBy: [null],
      project: [null],
      sprint: [''],
      storyPoint: [null],
      tags: [''],
    });

    if (this.auth.isOwner()) {
      this.userService.getAssignees().subscribe(list => (this.assignees = list));
    }

    this.issueService.getById(this.issueId).subscribe(issue => this.form.patchValue(issue));
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Backend enforces field-level rules by role; UI only sends what's shown.
    this.issueService.update(this.issueId, this.form.value).subscribe(() => {
      const dest = this.auth.isOwner() ? '/project-owner-dashboard' : '/assignee-dashboard';
      this.router.navigate([dest]);
    });
  }
}

