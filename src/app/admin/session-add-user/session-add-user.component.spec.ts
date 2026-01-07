import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SessionAddUserComponent } from './session-add-user.component';

describe('SessionAddUserComponent', () => {
  let component: SessionAddUserComponent;
  let fixture: ComponentFixture<SessionAddUserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SessionAddUserComponent]
    });
    fixture = TestBed.createComponent(SessionAddUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
