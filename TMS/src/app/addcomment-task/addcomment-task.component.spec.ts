import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcommentTaskComponent } from './addcomment-task.component';

describe('AddcommentTaskComponent', () => {
  let component: AddcommentTaskComponent;
  let fixture: ComponentFixture<AddcommentTaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddcommentTaskComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcommentTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
