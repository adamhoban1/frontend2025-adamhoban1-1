import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';
import { UserService } from '../users/user.service';
import { Observable } from 'rxjs';
import { User } from '../users/user.interface';
import { MatAnchor } from "@angular/material/button";
import { TestForm} from '../test-form/test-form';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../shared/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-user-details-component',
  imports: [RouterModule, AsyncPipe, MatAnchor, TestForm, DatePipe],
  templateUrl: './user-details-component.html',
  styleUrl: './user-details-component.scss',
})
export class UserDetailsComponent {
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
        this.deleteUser();
      }
    });
  }
}