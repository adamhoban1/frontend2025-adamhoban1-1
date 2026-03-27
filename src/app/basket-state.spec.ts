import { TestBed } from '@angular/core/testing';

import { BasketState } from './basket-state';

describe('BasketState', () => {
  let service: BasketState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BasketState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
