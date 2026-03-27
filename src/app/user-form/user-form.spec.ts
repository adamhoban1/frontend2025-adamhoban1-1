import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { userForm } from './user-form';

describe('userForm', () => {
  let component: userForm;
  let fixture: ComponentFixture<userForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [userForm],
      providers: [provideHttpClient()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(userForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
