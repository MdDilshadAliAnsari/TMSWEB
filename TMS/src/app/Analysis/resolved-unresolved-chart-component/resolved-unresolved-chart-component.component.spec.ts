import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolvedUnresolvedChartComponentComponent } from './resolved-unresolved-chart-component.component';

describe('ResolvedUnresolvedChartComponentComponent', () => {
  let component: ResolvedUnresolvedChartComponentComponent;
  let fixture: ComponentFixture<ResolvedUnresolvedChartComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResolvedUnresolvedChartComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResolvedUnresolvedChartComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
