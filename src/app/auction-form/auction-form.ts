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
import { Auction } from '../auctions/auction.interface';
import { AuctionService } from '../auctions/auction.service';
import { checkBidEndDate } from '../validators/checkBidEndDate';
import { D } from '@angular/cdk/keycodes';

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
      sellerId: ['68f4e75b4bc66fd8978eee73', [Validators.required, Validators.minLength(24)]],
      status: ['open', [Validators.required, Validators.pattern(/^(open|closed)$/)]],
    });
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
    const currentAuction = this.auction();
    const formValue = this.auctionForm.value;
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


}
