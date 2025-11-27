import { Component, inject } from '@angular/core';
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


@Component({
  selector: 'app-test-form',
  imports: [ReactiveFormsModule, CommonModule, MatInputModule, MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule, MatFormFieldModule, MatCardModule],
  templateUrl: './test-form.html',
  styleUrl: './test-form.scss',
})
export class TestForm {
    userName = new FormControl('Greetings');

    private fb = inject(FormBuilder);


    userForm = this.fb.group({
      name: [''],
      phonenumber: [''],
      email: [],
      dob: [null, [minimumAgeValidator(18)]],
      tags: this.fb.array([])
    });


    

    updateName() {
    this.userName.setValue(this.userName.value + ' is the greatest');
  }
    onSubmit() {
    console.log('forms submitted with ');
    console.table(this.userForm.value);
  }
  addTag(): void {
    const tagControl = this.fb.control('');
    this.tags.push(tagControl);
  }
  removeTag(index: number): void {
    this.tags.removeAt(index);
  }

  get tags(): FormArray {
    return this.userForm.get('tags') as FormArray;
  }
  get name() { 
    return this.userForm.get('name');
  }
  get dob() {
    return this.userForm.get('dob');
  }
  


  


}
