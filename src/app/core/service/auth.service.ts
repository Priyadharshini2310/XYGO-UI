import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  dashboard() {
  }

  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<object>;


  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<any>(
      JSON.parse(localStorage.getItem('currentUser'))
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User {
    return this.currentUserSubject.value;
  }

  login(userId: string, password: string) {
    return this.http
      .post<any>(`${environment.apiUrl}/authenticate`, {
        userId,
        password,
      })
      .pipe(
        map((user) => {
          // store user details and jwt token in local storage to keep user logged in between page refreshes
console.log(user.data);
if(user.isSuccess === true){
  localStorage.setItem('currentUser', JSON.stringify(user.data));
  localStorage.setItem('user-id',user.data.id)

  this.currentUserSubject.next(user.data);
  return user.data;
}
        })
      );
  }


  logout() {
    // remove user from local storage to log user out
    localStorage.removeItem('currentUser');
    localStorage.removeItem('user-id');
    this.currentUserSubject.next(null);
    return of({ success: false });
  }
}

