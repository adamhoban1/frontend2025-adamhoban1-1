import { Component, inject, input, effect } from '@angular/core';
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
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, CommonModule, MatInputModule, MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule, MatFormFieldModule, MatCardModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class userForm {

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
      username: ['' , [Validators.required, Validators.minLength(3), Validators.maxLength(30), Validators.pattern(/^[a-zA-ZÀ-ÿ0-9'_-]+$/)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(64), Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
      phonenumber: ['', [Validators.required, Validators.pattern(/^(?:\+353|0)87\d{7}$/)]],
      email: ['', [Validators.required, Validators.email]],
      role: [''],
    });

    effect(() => {
      const user = this.user();
      if (user) {
        this.userForm.patchValue({
          username: user.username.trim(),
          password: user.password.trim(),
          phonenumber: user.phonenumber.trim(),
          email: user.email.trim(),
          role: user.role?.trim() ? user.role?.trim() : '',
        });
      }
    });
  }
  

    


    


    onSubmit() {
    console.log('forms submitted with ');
    console.table(this.userForm.value);
    const currentUser = this.user();
    if (!currentUser || !currentUser._id) {
      this.createnew(this.userForm.value as User)
    } else {
      this.updateUser(currentUser._id, this.userForm.value as User)
    }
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
  updateUser(id: string, formValues: User) {
    this.userService.updateUser(id, {...formValues}).subscribe({
      next: response => {
        this.router.navigateByUrl('/user-list');
      },
      error: err => {
        console.error('Error updating user:', err);
      }
    });

  }

  get username() {
    return this.userForm.get('username');
  }
  get password() {
    return this.userForm.get('password');
  }
  get phonenumber() {
    return this.userForm.get('phonenumber');
  }
  get email() {
    return this.userForm.get('email');
  }
  
    

  


  


}
