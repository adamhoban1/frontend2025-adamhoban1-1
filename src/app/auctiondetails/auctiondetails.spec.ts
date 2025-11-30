import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Auctiondetails } from './auctiondetails';

describe('Auctiondetails', () => {
  let component: Auctiondetails;
  let fixture: ComponentFixture<Auctiondetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Auctiondetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Auctiondetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
