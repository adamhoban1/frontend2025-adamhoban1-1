import { Component,inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../shared/confirm-dialog/confirm-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Auction } from '../auctions/auction.interface';
import { AuctionService } from '../auctions/auction.service';
import { AuctionForm } from '../auction-form/auction-form';
import { AuthCustomService } from '../auth-custom.service';
import { BasketService } from '../basket-state';


@Component({
  selector: 'app-auctiondetails',
  imports: [RouterModule, AsyncPipe, FormsModule, MatButtonModule, AuctionForm],
  templateUrl: './auctiondetails.html',
  styleUrl: './auctiondetails.scss',
})
export class Auctiondetails {

  constructor(private basketService: BasketService) {}
  private snackBar = inject(MatSnackBar);
  public dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private auctionService = inject(AuctionService);
  private router = inject(Router);
  private auth = inject(AuthCustomService);
    isAuthenticated$ = this.auth.isAuthenticated$;

  id: string = "";
  showForm: boolean = false;
  bidAmount: number | null = null;
  auction$: Observable<Auction> | undefined;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || "";
    if (this.id) {
      this.auction$ = this.auctionService.getAuctionById(this.id);
    }
  }

  private getCurrentUserId(): string | null {
    // Prefer the persisted authenticated user object and fall back to legacy userId storage.
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as { _id?: string };
        if (parsedUser?._id) {
          return parsedUser._id;
        }
      } catch {
        // Ignore malformed local storage values and continue to fallback.
      }
    }

    return localStorage.getItem('userId');
  }

  placeBid(): void {
    if (this.id) {
      const userId = this.getCurrentUserId();
      if (userId) {
        if (this.bidAmount !== null && this.bidAmount > 0) {
          this.auctionService.placeBid(this.id, userId, this.bidAmount).subscribe({
            next: () => {
              this.router.navigateByUrl('/auctions');
            },
            error: (err) => {
              console.error('Error placing bid:', err);
              this.openErrorSnackbar('Error placing bid: ' + err.message);
            }
          });
        } else {
          this.openErrorSnackbar('Please enter a valid bid amount.');
        }
      } else {
        this.openErrorSnackbar('You must be logged in to place a bid.');
      }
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

  addToBasket(item: Auction) {
  this.basketService.addToBasket(item);
}
}
