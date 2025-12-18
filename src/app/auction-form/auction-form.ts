import { Component, inject, input, effect } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule, } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { AuthCustomService } from '../auth-custom.service';
import { Auction } from '../auctions/auction.interface';
import { AuctionService } from '../auctions/auction.service';
import { checkBidEndDate } from '../validators/checkBidEndDate';

@Component({
  selector: 'app-auction-form',
  imports: [ReactiveFormsModule, CommonModule, MatInputModule, MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule, MatFormFieldModule, MatCardModule],
  templateUrl: './auction-form.html',
  styleUrl: './auction-form.scss',
})
export class AuctionForm {
  private fb = inject(FormBuilder);
  private auctionService = inject(AuctionService);
  private router = inject(Router);
  private authService = inject(AuthCustomService);

  auction = input<Auction | undefined>();

  auctionForm: FormGroup;

  constructor() {
    if (this.auction()) {
      console.log(this.auction()?.itemName || "no auction");
    }
    this.auctionForm = this.fb.group({
      itemName: ['', [Validators.required,Validators.minLength(3),Validators.maxLength(100), Validators.pattern(/^[a-zA-ZÀ-ÿ0-9' _-]+$/)]],
      description: ['', [Validators.maxLength(500)]],
      startingbid: ['', [Validators.required, Validators.min(0), Validators.max(1000000), Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      enddate: ['', [Validators.required, checkBidEndDate()]],
      // sellerId is set programmatically from the signed-in user's _id
      sellerId: [''],
      status: ['open', [Validators.required, Validators.pattern(/^(open|closed)$/)]],
    });

    // sellerId is system-set; keep it out of validation/UI state
    this.auctionForm.get('sellerId')?.disable({ emitEvent: false });

    // Keep sellerId in sync with the signed-in user
    this.authService.currentUser$.subscribe(user => {
      this.setSellerFromUser(user);
    });

    // Set initial sellerId if a user is already present
    this.setSellerFromUser(this.authService.currentUser$.value);
    effect(() => {
      const auction = this.auction();
      if (auction) {
        this.auctionForm.patchValue({
          itemName: auction.itemName,
          description: auction.description,
          startingbid: auction.startingbid,
          enddate: auction.enddate ? new Date(auction.enddate).toISOString().substring(0, 10) : '',
          status: auction.status,
          sellerId: auction.sellerId,
        });
      }
    });
  }

  onSubmit() {
    console.log("Auction form submitted");
    console.log(this.auctionForm.value);
    const sellerId = this.resolveSellerId(this.authService.currentUser$.value);
    if (!sellerId) {
      console.error('No seller id available for current user.');
      return;
    }
    const currentAuction = this.auction();
    const formValue = this.auctionForm.getRawValue();
    formValue.sellerId = sellerId;
    formValue.description = formValue.description || '';
    if (!currentAuction || !currentAuction._id) {
      this.createNewAuction(formValue as Auction)
    } else {
      this.updateAuction(currentAuction._id, formValue as Auction)
    }
  }

  createNewAuction(newAuction: Auction) {
    this.auctionService.createAuction({...newAuction}).subscribe({
      next: Response => {
        this.router.navigateByUrl('/auctions');
      },
      error: err => {
        console.error('Error creating auction:', err);
      }
    });
  }
  updateAuction(id: string, updatedValues: Auction) {
    this.auctionService.updateAuction(id, updatedValues).subscribe({
      next: (updatedAuction) => {
        console.log('Auction updated successfully:', updatedAuction);
        this.router.navigateByUrl('/auctions');
      },
      error: (error) => {
        console.error('Error updating auction:', error);
      }
    });
  }
  get itemName() {
    return this.auctionForm.get('itemName');
  }
  get description() {
    return this.auctionForm.get('description');
  }
  get startingbid() {
    return this.auctionForm.get('startingbid');
  }
  get enddate() {
    return this.auctionForm.get('enddate');
  }

  private resolveSellerId(user: any): string {
    // With login fetching full user, _id should be present
    return user?._id || '';
  }

  private setSellerFromUser(user: any) {
    const sellerId = this.resolveSellerId(user);
    if (sellerId) {
      this.auctionForm.patchValue({ sellerId });
    }
  }


}
