import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProjectOwnerDashboardComponent } from './components/project-owner-dashboard/project-owner-dashboard.component';
import { CreateProjectComponent } from './components/create-project/create-project.component';
import { CreateIssueComponent } from './components/create-issue/create-issue.component';
import { IssueDetailComponent } from './components/issue-detail/issue-detail.component';
import { AssigneeDashboardComponent } from './components/assignee-dashboard/assignee-dashboard.component';
import { AuthGuard, OwnerGuard } from './guards/auth.guard';
import { LandingComponent } from './components/landing/landing.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Owner-only (Requirement 3)
  { path: 'project-owner-dashboard', canActivate: [AuthGuard, OwnerGuard], component: ProjectOwnerDashboardComponent },
  { path: 'create-project',          canActivate: [AuthGuard, OwnerGuard], component: CreateProjectComponent },
  { path: 'create-issue',            canActivate: [AuthGuard, OwnerGuard], component: CreateIssueComponent },

  // Both roles (field gating handled inside the form)
  { path: 'assignee-dashboard', canActivate: [AuthGuard], component: AssigneeDashboardComponent },
  { path: 'issue-detail/:id',   canActivate: [AuthGuard], component: IssueDetailComponent },

  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

