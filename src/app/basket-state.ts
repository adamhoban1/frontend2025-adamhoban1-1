import { Injectable, signal, computed } from '@angular/core';
import { Auction } from './auctions/auction.interface';

@Injectable({
  providedIn: 'root'
})
export class BasketService {

  basket = signal<Auction[]>([]);

  totalPrice = computed(() =>
    this.basket().reduce((sum, item) => sum + (item.currenthighestbid || item.startingbid), 0)
  );

  addToBasket(item: Auction) {
    this.basket.update(items => [...items, item]);
  }

  removeFromBasket(id: string) {
    this.basket.update(items => items.filter(i => i._id !== id));
  }

  clearBasket() {
    this.basket.set([]);
  }
}