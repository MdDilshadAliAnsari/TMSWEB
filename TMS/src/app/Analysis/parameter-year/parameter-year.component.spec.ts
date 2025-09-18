import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterYearComponent } from './parameter-year.component';

describe('ParameterYearComponent', () => {
  let component: ParameterYearComponent;
  let fixture: ComponentFixture<ParameterYearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterYearComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParameterYearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
