import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoofTicketbyDeveloperComponent } from './noof-ticketby-developer.component';

describe('NoofTicketbyDeveloperComponent', () => {
  let component: NoofTicketbyDeveloperComponent;
  let fixture: ComponentFixture<NoofTicketbyDeveloperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoofTicketbyDeveloperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoofTicketbyDeveloperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
