import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeeklyAnalyticsComponent } from './weekly-analytics.component';

describe('WeeklyAnalyticsComponent', () => {
  let component: WeeklyAnalyticsComponent;
  let fixture: ComponentFixture<WeeklyAnalyticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeeklyAnalyticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeeklyAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
