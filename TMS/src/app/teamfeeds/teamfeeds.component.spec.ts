import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamfeedsComponent } from './teamfeeds.component';

describe('TeamfeedsComponent', () => {
  let component: TeamfeedsComponent;
  let fixture: ComponentFixture<TeamfeedsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamfeedsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamfeedsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
