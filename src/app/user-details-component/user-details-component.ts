import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { UserService } from '../users/user.service';
import { Observable } from 'rxjs';
import { User } from '../users/user.interface';
import { MatAnchor } from "@angular/material/button";
import { userForm} from '../user-form/user-form';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../shared/confirm-dialog/confirm-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-details-component',
  imports: [RouterModule, AsyncPipe, MatAnchor, userForm],
  templateUrl: './user-details-component.html',
  styleUrl: './user-details-component.scss',
})
export class UserDetailsComponent {
  private snackBar = inject(MatSnackBar);
  public dialog = inject(MatDialog);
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
  deleteUser() {
    this.openConfirmDeleteDialog();
  }
  deleteItem(): void {
    if (this.id) {
      this.userService.deleteUser(this.id).subscribe({
        next: Response => {
          this.router.navigateByUrl('/user-list')
        },
        error: (err : Error) => {
          console.error('Error deleting user:', err);
          this.openErrorSnackbar('Error deleting user: ' + err.message);
        }

      });
    }
  }
  editUser(): void {
    this.showForm = true;
  }
  openConfirmDeleteDialog(): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '300px',
      data: {
        title: 'Confirm Deletion',
        message: 'Are you sure you want to delete this user?'
      }
    });

  

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.deleteItem();
      }
    });
  }
  openErrorSnackbar(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 15000,
      panelClass: ['error-snackbar']
    });
  }
  makeAdmin() {
    if (this.id) {
      this.userService.makeAdmin(this.id).subscribe({
        next: (res) => {
          console.log('User promoted', res);
          window.location.reload();
        },
        error: (err : Error) => {
          console.error('Error making user admin:', err);
          this.openErrorSnackbar('Error making user admin: ' + err.message);
        }
      });
    }
  }
}