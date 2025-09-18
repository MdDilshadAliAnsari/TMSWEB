import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyAnalyticsComponent } from './monthly-analytics.component';

describe('MonthlylyAnalyticsComponent', () => {
  let component: MonthlyAnalyticsComponent;
  let fixture: ComponentFixture<MonthlyAnalyticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyAnalyticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
