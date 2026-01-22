import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RoleService extends UnsubscribeOnDestroyAdapter {

  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  isTblLoading = true;

  dataChange: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);


  dialogData: any;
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


  get data(): any[] {
    return this.dataChange.value;

  }


  getDialogData() {
    return this.dialogData;
  }

  getAllRole(orgId:any): void {
    this.subs.sink = this.http.post<any>(`${environment.apiUrl}/mobile/api/getRoleByOrgId`,{orgId}).subscribe(
      (data) => {
        let roles = data.data;

        this.isTblLoading = false;
        this.dataChange.next(roles);
      }
    );
  }


  addNewRole(roleName: string, orgId: any){
    return this.http.post<any>(`${environment.apiUrl}/mobile/api/saveRoleSetup`,{roleName, orgId})
  }

  editRole(id: number, roleName: string, orgId: any){
    return this.http.post<any>(`${environment.apiUrl}/mobile/api/saveRoleSetup`,{id, roleName, orgId})
  }

  deleteRole(id: number){
    debugger;
       return this.http.post(`${environment.apiUrl}/mobile/api/deleteRoleSetup`,{id});
  }

  getUserRoleMap(roleId:any) {
    return this.http.post(`${environment.apiUrl}/mobile/api/getAllUserByRole`,{roleId});
  }

  mapUserRole(roleId:any, userId:any) {
    return this.http.post(`${environment.apiUrl}/mobile/api/saveUserRoleMap`,{roleId, userId});
  }

  getAll(){
        return this.http.get<any>('../../../assets/data/menu.json')
  }

}
