import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({ selector: 'app-landing', templateUrl: './landing.component.html', styleUrls: ['./landing.component.css'] })
export class LandingComponent {
  features = [
    { icon: '📋', title: 'Organized boards', text: 'Track issues across To Do, Development, Testing and Completed at a glance.' },
    { icon: '⚡', title: 'Fast search & filter', text: 'Find any issue instantly by summary or description with live filtering.' },
    { icon: '👥', title: 'Role-based views', text: 'Owners manage projects and issues; assignees focus on their own work.' },
    { icon: '🏷️', title: 'Priorities & sprints', text: 'Tag issues, set priority and story points, and organize them by sprint.' },
  ];

  constructor(private router: Router) {}

  goLogin(): void { this.router.navigate(['/login']); }
  goSignup(): void { this.router.navigate(['/register'], { queryParams: { mode: 'signup' } }); }
}
