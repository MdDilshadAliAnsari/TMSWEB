import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssueResolutionChartComponent } from './issue-resolution-chart.component';

describe('IssueResolutionChartComponent', () => {
  let component: IssueResolutionChartComponent;
  let fixture: ComponentFixture<IssueResolutionChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssueResolutionChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssueResolutionChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
