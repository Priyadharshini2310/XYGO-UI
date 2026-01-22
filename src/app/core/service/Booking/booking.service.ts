import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  bookingUrl = environment.apiUrl+'/booking';

  constructor(
    private http: HttpClient
  ) { }

  getCharges(fromLocation:string, toLocation:string): Observable<any> {
    return this.http.get<any>(`${this.bookingUrl}/charge?fromLocation=${fromLocation}&toLocation=${toLocation}`)
  }

  // Booking Api's

  getBookingDetails(): Observable<any> {
    return this.http.get<any>(`${this.bookingUrl}`)
  }

  postBooking(data:any): Observable<any> {
    return this.http.post<any>(`${this.bookingUrl}`,data)
  }


}
