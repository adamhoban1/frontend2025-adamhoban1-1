import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';
import { UserService } from '../users/user.service';
import { Observable } from 'rxjs';
import { User } from '../users/user.interface';
import { MatAnchor } from "@angular/material/button";
import { TestForm} from '../test-form/test-form';

@Component({
  selector: 'app-user-details-component',
  imports: [RouterModule, AsyncPipe, MatAnchor, TestForm, DatePipe],
  templateUrl: './user-details-component.html',
  styleUrl: './user-details-component.scss',
})
export class UserDetailsComponent {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private router = inject(Router);

  id: string = "";
  showForm: boolean = false;
  user$: Observable<User> | undefined;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || "";
    
    if (this.id) {
      this.user$ = this.userService.getUserById(this.id);
    }
  }
  deleteUser(): void {
    var result = confirm("Are you sure you want to delete this user?");
    if (!result) {
      return;
    }
    if (this.id) {
      this.userService.deleteUser(this.id).subscribe({
        next: Response => {
          this.router.navigateByUrl('/user-list')
        },
        error: (err : Error) => {
          console.error('Error deleting user:', err);
        }

      });
    }
  }
  editUser(): void {
    this.showForm = true;
  }
  
}