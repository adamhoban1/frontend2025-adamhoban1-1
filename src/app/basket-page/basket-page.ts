import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { catchError, forkJoin, map, of } from 'rxjs';
import { Auction } from '../auctions/auction.interface';
import { AuctionService } from '../auctions/auction.service';
import { BasketService } from '../basket-state';

@Component({
  selector: 'app-basket-page',
  imports: [FormsModule, MatButtonModule],
  templateUrl: './basket-page.html',
  styleUrl: './basket-page.scss',
})
export class BasketPage {
  private basketService = inject(BasketService);
  private auctionService = inject(AuctionService);

  basket = this.basketService.basket;
  total = this.basketService.totalPrice;
  bidAmounts: Record<string, number> = {};
  bidMessage = '';

  private getCurrentUserId(): string | null {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as { _id?: string };
        if (parsedUser?._id) {
          return parsedUser._id;
        }
      } catch {
        // Ignore malformed local storage values
      }
    }

    return localStorage.getItem('userId');
  }

  bidAmountFor(item: Auction): number {
    const id = item._id;
    const defaultBid = (item.currenthighestbid || item.startingbid) + 1;
    if (!id) {
      return defaultBid;
    }

    if (this.bidAmounts[id] == null) {
      this.bidAmounts[id] = defaultBid;
    }

    return this.bidAmounts[id];
  }

  setBidAmount(item: Auction, value: number): void {
    if (!item._id) {
      return;
    }
    this.bidAmounts[item._id] = Number(value);
  }

  placeBid(): void {
    this.bidMessage = '';

    const userId = this.getCurrentUserId();
    if (!userId) {
      this.bidMessage = 'You must be logged in to place bids.';
      return;
    }

    const itemsWithId = this.basket().filter((item): item is Auction & { _id: string } => !!item._id);
    if (itemsWithId.length === 0) {
      this.bidMessage = 'Your basket has no valid items to bid on.';
      return;
    }

    const requests = itemsWithId.map((item) => {
      const minimumBid = (item.currenthighestbid || item.startingbid) + 0.01;
      const amount = this.bidAmounts[item._id] ?? this.bidAmountFor(item);

      if (!Number.isFinite(amount) || amount < minimumBid) {
        return of({ id: item._id, success: false, message: `${item.itemName}: bid must be greater than current bid.` });
      }

      return this.auctionService.placeBid(item._id, userId, amount).pipe(
        map(() => ({ id: item._id, success: true, message: `${item.itemName}: bid placed.` })),
        catchError(() => of({ id: item._id, success: false, message: `${item.itemName}: bid failed.` }))
      );
    });

    forkJoin(requests).subscribe((results) => {
      const successIds = results.filter((r) => r.success).map((r) => r.id);
      const failed = results.filter((r) => !r.success).map((r) => r.message);

      successIds.forEach((id) => {
        this.basketService.removeFromBasket(id);
        delete this.bidAmounts[id];
      });

      if (successIds.length > 0 && failed.length === 0) {
        this.bidMessage = `Placed bids for ${successIds.length} item(s).`;
        return;
      }

      if (successIds.length > 0 && failed.length > 0) {
        this.bidMessage = `Placed ${successIds.length} bid(s). Some failed: ${failed.join(' ')}`;
        return;
      }

      this.bidMessage = failed.join(' ');
    });
  }

}
