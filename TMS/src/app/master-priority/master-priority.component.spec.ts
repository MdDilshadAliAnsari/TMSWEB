import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterPriorityComponent } from './master-priority.component';

describe('MasterPriorityComponent', () => {
  let component: MasterPriorityComponent;
  let fixture: ComponentFixture<MasterPriorityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterPriorityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterPriorityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
