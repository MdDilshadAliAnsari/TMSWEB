import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomAnalyticsComponent } from './custom-analytics.component';

describe('CutomAnalyticsComponent', () => {
  let component: CustomAnalyticsComponent;
  let fixture: ComponentFixture<CustomAnalyticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CutomAnalyticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CutomAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
