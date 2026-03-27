import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, retry, throwError } from 'rxjs';  
import { Auction } from './auction.interface';
import { environment } from '../../environments/environment';   

@Injectable({
  providedIn: 'root',
})
export class AuctionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/auctions`;
  private bidUrl = `${environment.apiUrl}/bids`;
  

  getAuctions(): Observable<Auction[]> {
    return this.http.get<Auction[]>(this.apiUrl).pipe(
      retry(3),
      catchError(this.handleError)
    )
  }
  placeBid(auctionId: string, userId: string, bidAmount: number): Observable<any> {
    const bidData = { userId, amount: bidAmount };
    return this.http.post(`${this.bidUrl}/${auctionId}`, bidData, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  getAuctionById(id: string): Observable<Auction> {
    return this.http.get<Auction>(`${this.apiUrl}/${id}`).pipe(
      retry(3),
      catchError(this.handleError)
    );
  }
  createAuction(auction: Auction): Observable<Auction> {
    return this.http.post<Auction>(this.apiUrl, auction).pipe(
      catchError(this.handleError)
    )
  }
  updateAuction(id: string, auction: Auction): Observable<any> {
    console.log('Updating auction with ID:', id, 'and data:', auction);
    const url = `${this.apiUrl}/${id}`;
    return this.http.put(url, auction, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }
  deleteAuction(id: string) {
    console.log('Deleting auction with ID:', id);
    let url = `${this.apiUrl}/${id}`;
    return this.http.delete<Auction>(url).pipe(
      catchError(this.handleError)
    )
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status == 401 || error.status == 403) {

        console.log('authorisation issue ' , error.status );
         return throwError(() => new Error('You are not authorised for that action'));

    }
    else if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      console.error('An error occurred:', error.error.message);
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong.
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // Return an observable with a user-facing error message.
    return throwError(() => new Error('Something bad happened; please try again later.'));
  }
}