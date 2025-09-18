import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HQComponent } from './hq.component';

describe('HQComponent', () => {
  let component: HQComponent;
  let fixture: ComponentFixture<HQComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HQComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HQComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
