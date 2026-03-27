import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, retry, throwError } from 'rxjs';
import { User } from './user.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/users`
  
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      retry(3),
      catchError(this.handleError)
    )
  }  
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(
      retry(3),
      catchError(this.handleError)
    );
  }
updateUser(id: string, user: User): Observable<any> {
  console.log('Updating user with ID:', id, 'and data:', user);
  
  const url = `${this.apiUrl}/${id}`;

  return this.http.put(url, user, { responseType: 'text' }).pipe(//used co-pilot to fix json parse error
    catchError(this.handleError)
  );
}

  deleteUser(id: string) {
    console.log('Deleting user with ID:', id);
    let url = `${this.apiUrl}/${id}`;
    return this.http.delete<User>(url).pipe(
      catchError(this.handleError)
    )
  }
  addUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      catchError(this.handleError)
    )
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    if (error.status === 404) {
      errorMessage = 'Not Found (404): The requested resource could not be found.';
    }
    else if (error.status === 500) {
      errorMessage = 'Internal Server Error (500): There was a problem with the server.';
    }
    else if (error.status == 401 || error.status == 403) {

        console.log('authorisation issue ' , error.status );
         return throwError(() => new Error('You are not authorised for that action'));

    }
    else if (error.error instanceof ErrorEvent) {
      errorMessage = `Client-side error: ${error.error.message}`;
    }
    console.error(`Error occurred: ${errorMessage}`, error);
    return throwError(() => new Error(errorMessage));
  }
  makeAdmin(userId: string){
    return this.http.post(
      `https://mhlbra2dkh.execute-api.eu-west-1.amazonaws.com/auctionLambda/${userId}`,
      catchError(this.handleError)
    );
  }
}

