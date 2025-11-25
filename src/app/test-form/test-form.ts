import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-test-form',
  imports: [ReactiveFormsModule],
  templateUrl: './test-form.html',
  styleUrl: './test-form.scss',
})
export class TestForm {
    userName = new FormControl('Greetings');

    userForm  = new FormGroup (
      {
        name: new FormControl(''),
        phonenumber: new FormControl(''),
        email: new FormControl(''),
        dob: new FormControl(null)
      }
    );

    

    updateName() {
    this.userName.setValue(this.userName.value + ' is the greatest');
  }
    onSubmit() {
    console.log('forms submitted with ');
    console.table(this.userForm.value);
  }

  


}
