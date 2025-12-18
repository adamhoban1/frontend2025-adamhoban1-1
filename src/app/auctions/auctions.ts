import { Component, inject } from '@angular/core';
import { AuctionService } from './auction.service';
import { Observable } from 'rxjs';
import { Auction } from './auction.interface';
import { AsyncPipe, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from '../auth-custom.service';

@Component({
  selector: 'app-auctions',
  imports: [AsyncPipe, DatePipe, RouterModule, MatProgressSpinnerModule, MatCardModule, MatButtonModule],
  templateUrl: './auctions.html',
  styleUrl: './auctions.scss',
})
export class Auctions {
  service = inject(AuctionService);
  auction$: Observable<Auction[]> = this.service.getAuctions();
  private auth = inject(AuthCustomService);
  isAuthenticated$ = this.auth.isAuthenticated$;

}
