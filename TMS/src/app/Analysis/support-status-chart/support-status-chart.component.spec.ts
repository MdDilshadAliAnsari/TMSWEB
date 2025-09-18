import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportStatusChartComponent } from './support-status-chart.component';

describe('SupportStatusChartComponent', () => {
  let component: SupportStatusChartComponent;
  let fixture: ComponentFixture<SupportStatusChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportStatusChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupportStatusChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
