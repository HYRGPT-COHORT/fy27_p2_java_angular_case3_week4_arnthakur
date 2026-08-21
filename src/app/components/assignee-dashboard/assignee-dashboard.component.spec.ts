import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssigneeDashboardComponent } from './assignee-dashboard.component';

describe('AssigneeDashboardComponent', () => {
  let component: AssigneeDashboardComponent;
  let fixture: ComponentFixture<AssigneeDashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssigneeDashboardComponent]
    });
    fixture = TestBed.createComponent(AssigneeDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
