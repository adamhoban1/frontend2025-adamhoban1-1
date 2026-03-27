import { TestBed } from '@angular/core/testing';

import { Auction } from './auctions/auction.interface';
import { BasketService } from './basket-state';

describe('BasketService', () => {
  let service: BasketService;

  const firstItem: Auction = {
    _id: 'a1',
    itemName: 'Phone',
    description: 'Phone auction item',
    startingbid: 100,
    currenthighestbid: 125,
    sellerId: 'seller-1',
    enddate: new Date(),
    status: 'open',
  };

  const secondItem: Auction = {
    _id: 'a2',
    itemName: 'Laptop',
    description: 'Laptop auction item',
    startingbid: 500,
    sellerId: 'seller-2',
    enddate: new Date(),
    status: 'open',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BasketService);
    service.clearBasket();
  });

  // it makes sure the service can be instantiated by Angular's DI container.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // it makes sure addToBasket appends a new auction item into the basket signal.
  it('should add an item to the basket', () => {
    service.addToBasket(firstItem);

    expect(service.basket().length).toBe(1);
    expect(service.basket()[0]).toEqual(firstItem);
  });

  // it conforms removeFromBasket deletes only the item matching the provided id.
  it('should remove an item from the basket by id', () => {
    service.addToBasket(firstItem);
    service.addToBasket(secondItem);

    service.removeFromBasket('a1');

    expect(service.basket().length).toBe(1);
    expect(service.basket()[0]._id).toBe('a2');
  });

  // it makes sure clearBasket resets basket state and computed total back to zero.
  it('should clear all items from the basket', () => {
    service.addToBasket(firstItem);
    service.addToBasket(secondItem);

    service.clearBasket();

    expect(service.basket().length).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });

  // it validates totalPrice uses currenthighestbid when present, else startingbid.
  it('should calculate total using currenthighestbid when available', () => {
    service.addToBasket(firstItem);
    service.addToBasket(secondItem);

    expect(service.totalPrice()).toBe(625);
  });
});
