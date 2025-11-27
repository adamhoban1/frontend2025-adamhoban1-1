import { Component, inject, input } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { minimumAgeValidator } from '../validators/minimumAgeValidator';
import { CommonModule } from '@angular/common';
import { MatInputModule, } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { User } from '../users/user.interface';
import { UserService } from '../users/user.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-test-form',
  imports: [ReactiveFormsModule, CommonModule, MatInputModule, MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule, MatFormFieldModule, MatCardModule],
  templateUrl: './test-form.html',
  styleUrl: './test-form.scss',
})
export class TestForm {
    userName = new FormControl('Greetings');

    private fb = inject(FormBuilder);
    private userService = inject(UserService);
    private router = inject(Router);

    user = input<User | undefined>();


    userForm: FormGroup;

  constructor() {
    if (this.user()) {
      console.log(this.user()?.username || "no user");
    }
    this.userForm = this.fb.group({
      username: [''],
      password: [''],
      phonenumber: [''],
      email: ['']
    });
  }

    


    

    updateName() {
    this.userName.setValue(this.userName.value + ' is the greatest');
  }
    onSubmit() {
    console.log('forms submitted with ');
    console.table(this.userForm.value);
    this.createnew(this.userForm.value as User)
  }
  createnew(formValues: User) {
    this.userService.addUser({...formValues}).subscribe({
      next: response => {
        this.router.navigateByUrl('/user-list');
      },
      error: err => {
        console.error('Error creating user:', err);
      }
    });

  }

  get username() {
    return this.userForm.get('username');
  }
    

  


  


}
