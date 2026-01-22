import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VerificationService {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(
    private http: HttpClient,
    private router: Router,
    ) {
      this.currentUserSubject = new BehaviorSubject<any>(
        JSON.parse(localStorage.getItem('verifyUser'))
      );
      this.currentUser = this.currentUserSubject.asObservable();
    }

    public get currentUserValue(): any {
      return this.currentUserSubject.value;
    }

  verifyEmail(email: string){
    return this.http
    .post<any>(`${environment.apiUrl}/mobile/org/orgEmailVerification`, {
      email
    })
    .subscribe((responce)=>{
        if(responce){
          // this.router.navigate(['/']);
        }else{

        }
    });
  }

  verifyOtp(email: string, mobile: string, mobileOtp: string) {
    return this.http
      .post<any>(`${environment.apiUrl}/mobile/org/orgOtpVerification`, {
        email,
        mobile,
        mobileOtp
      }).pipe(
        map((user) => {
          console.log(user)
          if(user.isSuccess === true){
            // this.router.navigate(['/']);
            localStorage.setItem('verifyUser', JSON.stringify(user.data));
            this.currentUserSubject.next(user.data);
            return user;
          }
          return user;
        })
      );
  }

  resetPassword(id: number, password: string) {
    return this.http
      .post<any>(`${environment.apiUrl}/mobile/api/createPassword`, {
        id,
        password
      })
  }


}
