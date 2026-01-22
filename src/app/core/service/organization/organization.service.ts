import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { orgDetails } from '../../models/organization';

import {  HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import {throwError } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class OrganizationService extends UnsubscribeOnDestroyAdapter {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
 // dataChange: BehaviorSubject<orgDetails[]> = new BehaviorSubject<orgDetails[]>([]);

  orgId:any;

  constructor(private http: HttpClient) {
    super();
    this.currentUserSubject = new BehaviorSubject<any>(
      JSON.parse(localStorage.getItem('currentUser'))
    );
    this.currentUser = this.currentUserSubject.asObservable();

  }

  public get currentUserValue(): any {
    this.orgId ={
      id: this.currentUserSubject.value.orgId.id
    }
    console.log(this.orgId)
    return this.currentUserSubject.value;
  }

  registerOrganization(firstName: string, lastName: string, email: string,mobile: string): Observable<Object>{
    return this.http.post(`${environment.apiUrl}/mobile/org/registerOrg`,{
      firstName,
      lastName,
      email,
      mobile
    })

  }

  getAllOrganization(): Observable<Object>{
    return this.http.get(`${environment.apiUrl}/mobile/api/getOrgSetup`)

}

getOrganizationbyId(id: number ): Observable<Object>{
  return this.http.post(`${environment.apiUrl}/mobile/api/getOrgSetupById`,{id});

}

getAddressbyId(id: any ): Observable<Object>{
  let orgId = {
    id : id
  }
  return this.http.post(`${environment.apiUrl}/mobile/api/getAddressSetupByOrgId`,{
    orgId
  });

}

   addOrganization(orgSetup:any, orgAddress:any){
  return this.http.post<any>(`${environment.apiUrl}/mobile/api/saveOrgAndAddress`,{
    orgSetup,
    orgAddress,
  });

}

getCountry(){
  return this.http.get<any>(`${environment.apiUrl}/mobile/api/getCountry`).pipe(
    catchError(this.handleError)
  );
}



 getState(refCountryId: number) {

  return this.http.post<any>(`${environment.apiUrl}/mobile/api/getStateByCountryId`,{refCountryId}).pipe(
    catchError(this.handleError)
  );
}
getDistrict(refStateId:number){
  return this.http.post<any>(`${environment.apiUrl}/mobile/api/getDistrictByStateId`,{refStateId}).pipe(
    catchError(this.handleError)
  );
}

getpincode(refDistrictId:number){
  return this.http.post<any>(`${environment.apiUrl}/mobile/api/getPinCodeByDistrictId`,{refDistrictId}).pipe(
    catchError(this.handleError)
 );
}


// }
private handleError(error: HttpErrorResponse) {
  if (error.error instanceof ErrorEvent) {
    // A client-side or network error occurred. Handle it accordingly.
    console.error('An error occurred:', error.error.message);
  } else {
    // The backend returned an unsuccessful response code.
    // The response body may contain clues as to what went wrong,
    console.error(`Backend returned code ${error.status}, ` + `body was: ${error.error}`);
  }
  // return an observable with a user-facing error message
  return throwError('Something bad happened. Please try again later.');
}

}
