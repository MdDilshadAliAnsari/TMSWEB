import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterweekComponent } from './parameterweek.component';

describe('ParameterweekComponent', () => {
  let component: ParameterweekComponent;
  let fixture: ComponentFixture<ParameterweekComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterweekComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParameterweekComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
