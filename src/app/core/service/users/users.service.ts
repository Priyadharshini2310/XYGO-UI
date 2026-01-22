import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { userDetails } from '../../models/user';


@Injectable({
  providedIn: 'root'
})
export class UsersService extends UnsubscribeOnDestroyAdapter {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

 isTblLoading = true;

 dataChange: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);

 dialogData: any;

 get data(): any[] {
   return this.dataChange.value;
 }


 getDialogData() {
   return this.dialogData;
 }


  constructor(private http: HttpClient) {
    super();
    this.currentUserSubject = new BehaviorSubject<any>(
      JSON.parse(localStorage.getItem('currentUser'))
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  // registerUser(userName: string, regEmailId: string,mobileNumber: string, password:string,country:string): Observable<Object>{
  //   return this.http.post(`${environment.apiUrl}/mobile/user/registerUser`,{
  //     userName,
  //     password,
  //     regEmailId,
  //     mobileNumber,
  //     country,
  //   })
  // }

  getAllUser(orgId:any): void{
    this.subs.sink = this.http.post<any>(`${environment.apiUrl}/mobile/api/getUserByOrgId`,{orgId}).subscribe(
      (data) => {

        let Users = data.data;
        this.isTblLoading = false;
        this.dataChange.next(Users);

      }
    );

}

addUsers(data:any): Observable<Object>{
  return this.http.post(`${environment.apiUrl}/mobile/api/saveUser`,data)

}



deleteUsers(id:number): Observable<Object>{
  return this.http.post(`${environment.apiUrl}/mobile/api/deleteUser`,{id})
}
}
