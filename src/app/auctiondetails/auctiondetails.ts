import { Component,inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { MatAnchor } from "@angular/material/button";
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../shared/confirm-dialog/confirm-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Auction } from '../auctions/auction.interface';
import { AuctionService } from '../auctions/auction.service';
import { AuctionForm } from '../auction-form/auction-form';


@Component({
  selector: 'app-auctiondetails',
  imports: [RouterModule, AsyncPipe, MatAnchor, AuctionForm],
  templateUrl: './auctiondetails.html',
  styleUrl: './auctiondetails.scss',
})
export class Auctiondetails {
  private snackBar = inject(MatSnackBar);
  public dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private auctionService = inject(AuctionService);
  private router = inject(Router);

  id: string = "";
  showForm: boolean = false;
  auction$: Observable<Auction> | undefined;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || "";
    if (this.id) {
      this.auction$ = this.auctionService.getAuctionById(this.id);
    }
  }
  deleteAuction() {
    this.openConfirmDeleteDialog();
  }
  deleteItem(): void {
    if (this.id) {
      this.auctionService.deleteAuction(this.id).subscribe({
        next: Response => {
          this.router.navigateByUrl('/auctions')
        },
        error: (err : Error) => {
          console.error('Error deleting auction:', err);
          this.openErrorSnackbar('Error deleting auction: ' + err.message);
        }
      });
    }
  }
  editAuction(): void {
    this.showForm = true;
  } 
  openConfirmDeleteDialog(): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '300px',
      data: {
        title: 'Confirm Deletion',
        message: 'Are you sure you want to delete this auction?'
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


}
