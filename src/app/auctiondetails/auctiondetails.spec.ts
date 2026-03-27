import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute, provideRouter } from '@angular/router';

import { Auctiondetails } from './auctiondetails';

describe('Auctiondetails', () => {
  let component: Auctiondetails;
  let fixture: ComponentFixture<Auctiondetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Auctiondetails],
      providers: [
        provideHttpClient(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'auction-id-1',
              },
            },
          },
        },
      ],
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
