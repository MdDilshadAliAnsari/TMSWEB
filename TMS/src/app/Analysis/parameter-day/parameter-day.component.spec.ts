import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterDayComponent } from './parameter-day.component';

describe('ParameterDayComponent', () => {
  let component: ParameterDayComponent;
  let fixture: ComponentFixture<ParameterDayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterDayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParameterDayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
