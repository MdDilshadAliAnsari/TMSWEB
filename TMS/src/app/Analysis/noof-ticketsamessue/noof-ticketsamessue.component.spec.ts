import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoofTicketsamessueComponent } from './noof-ticketsamessue.component';

describe('NoofTicketsamessueComponent', () => {
  let component: NoofTicketsamessueComponent;
  let fixture: ComponentFixture<NoofTicketsamessueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoofTicketsamessueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoofTicketsamessueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
