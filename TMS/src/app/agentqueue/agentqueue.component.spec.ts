import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentqueueComponent } from './agentqueue.component';

describe('AgentqueueComponent', () => {
  let component: AgentqueueComponent;
  let fixture: ComponentFixture<AgentqueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentqueueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentqueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
