import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-test-form',
  imports: [ReactiveFormsModule],
  templateUrl: './test-form.html',
  styleUrl: './test-form.scss',
})
export class TestForm {
    userName = new FormControl('Greetings');

    updateName() {
    this.userName.setValue(this.userName.value + ' is the greatest');
  }
  


}
