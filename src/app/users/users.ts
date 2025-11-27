import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './user.interface';
import { UserService } from './user.service';
import { AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, RouterModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  service = inject(UserService)
  private datasource = inject(UserService);
  user$: Observable<User[]> = this.service.getUsers();

}
