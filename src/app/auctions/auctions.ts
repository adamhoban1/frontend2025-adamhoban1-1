import { Component, inject } from '@angular/core';
import { AuctionService } from './auction.service';
import { Observable } from 'rxjs';
import { Auction } from './auction.interface';
import { AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-auctions',
  imports: [AsyncPipe, RouterModule, MatProgressSpinnerModule],
  templateUrl: './auctions.html',
  styleUrl: './auctions.scss',
})
export class Auctions {
  service = inject(AuctionService);
  auction$: Observable<Auction[]> = this.service.getAuctions();

}
