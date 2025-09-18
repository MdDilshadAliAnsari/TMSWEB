import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterMonthsComponent } from './parameter-months.component';

describe('ParameterMonthsComponent', () => {
  let component: ParameterMonthsComponent;
  let fixture: ComponentFixture<ParameterMonthsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterMonthsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParameterMonthsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
