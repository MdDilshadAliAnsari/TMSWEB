import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametercustomComponent } from './parametercustom.component';

describe('ParametercustomComponent', () => {
  let component: ParametercustomComponent;
  let fixture: ComponentFixture<ParametercustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametercustomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParametercustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
