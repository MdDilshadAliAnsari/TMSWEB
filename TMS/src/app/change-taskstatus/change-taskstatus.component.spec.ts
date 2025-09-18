import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeTaskstatusComponent } from './change-taskstatus.component';

describe('ChangeTaskstatusComponent', () => {
  let component: ChangeTaskstatusComponent;
  let fixture: ComponentFixture<ChangeTaskstatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeTaskstatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangeTaskstatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
