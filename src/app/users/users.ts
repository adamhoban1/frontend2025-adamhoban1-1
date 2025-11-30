import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './user.interface';
import { UserService } from './user.service';
import { AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, RouterModule, MatProgressSpinnerModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  service = inject(UserService)
  user$: Observable<User[]> = this.service.getUsers();

}
