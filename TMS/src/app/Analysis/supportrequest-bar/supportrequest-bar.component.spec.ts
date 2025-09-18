import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportrequestBarComponent } from './supportrequest-bar.component';

describe('SupportrequestBarComponent', () => {
  let component: SupportrequestBarComponent;
  let fixture: ComponentFixture<SupportrequestBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportrequestBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupportrequestBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
