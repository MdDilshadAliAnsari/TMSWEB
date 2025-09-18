import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamqueueComponent } from './teamqueue.component';

describe('TeamqueueComponent', () => {
  let component: TeamqueueComponent;
  let fixture: ComponentFixture<TeamqueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamqueueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamqueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
