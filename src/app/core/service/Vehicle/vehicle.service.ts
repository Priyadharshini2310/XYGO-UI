import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';


@Injectable({
  providedIn: 'root'
})
export class VehicleService extends UnsubscribeOnDestroyAdapter {
  adminUrl = environment.apiUrl+'/admin';
  bookingUrl = environment.apiUrl+'/booking';

  isTblLoading = true;

  //dataChange: BehaviorSubject<any> = new BehaviorSubject<any>;


  dialogData: any;

  constructor(
    public http:HttpClient
  ) {
    super();
   }


  getDialogData() {
    return this.dialogData;
  }



    //Rout management service

    getRoute(){
      return this.http.get<any>(`${this.bookingUrl}/routes`)
    }
    postRoute(data:any){
      return this.http.post<any>(`${this.bookingUrl}/route`,data)
    }
    editRoute(id:number,data:any){
      return this.http.put<any>(`${this.bookingUrl}/route/${id}`,data)
    }
    deleteRoute(id:any){
      return this.http.delete<any>(`${this.bookingUrl}/route/${id}`)
    }

    //vehicle management service

    getVehicleManagement(){
      return this.http.get<any>(`${this.bookingUrl}/vehicleManagements`)
    }
    postVehicleManagement(data:any){
      return this.http.post<any>(`${this.bookingUrl}/vehicleManagement`,data)
    }
    editVehicleManagement(id:number,data:any){
      return this.http.put<any>(`${this.bookingUrl}/vehicleManagement/${id}`,data)
    }
    deleteVehicleManagement(id:any){
      return this.http.delete<any>(`${this.bookingUrl}/vehicleManagement/${id}`)
}
}