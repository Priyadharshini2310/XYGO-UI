
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { environment } from 'src/environments/environment';
import { DriverDetails } from '../../models/admin.models';
import { ConnectionPointComponent } from '../../../admin/departments/connection-point/connection-point.component';


@Injectable({
  providedIn: 'root'
})
export class DepartmentsService  extends UnsubscribeOnDestroyAdapter {

  adminUrl = environment.apiUrl+'/admin';
  bookingUrl = environment.apiUrl+'/booking';

  isTblLoading = true;

  dataChange: BehaviorSubject<DriverDetails[]> = new BehaviorSubject<DriverDetails[]>([]);


  dialogData: any;


  constructor(
    private http: HttpClient
  ) {
    super()
   }

  get data(): DriverDetails[] {
    return this.dataChange.value;

  }

  getDialogData() {
    return this.dialogData;
  }

     // Manage Location Apis
     getLocations(): Observable<any> {
      return this.http.get<any>(`${this.bookingUrl}/locations`)
    }

    postLocation(data:any): Observable<any> {
      return this.http.post<any>(`${this.bookingUrl}/location`,data)
    }

    editLocation(id:number, data:any): Observable<any> {
      return this.http.put<any>(`${this.bookingUrl}/location/${id}`,data)
    }

    deleteLocation(id:number): Observable<any> {
      return this.http.delete<any>(`${this.bookingUrl}/location/${id}`)
    }

     // Payment Type Apis
     getPaymentType(): Observable<any> {
      return this.http.get<any>(`${this.bookingUrl}/payment-types`)
    }

    postPaymentType(data:any): Observable<any> {
      return this.http.post<any>(`${this.bookingUrl}/payment-type`,data)
    }

    editPaymentType(id:number, data:any): Observable<any> {
      return this.http.put<any>(`${this.bookingUrl}/payment-type/${id}`,data)
    }

    deletePaymentType(id:number): Observable<any> {
      return this.http.delete<any>(`${this.bookingUrl}/payment-type/${id}`)
    }

     // Vehicle Details Apis
     getVehicleDetails(): Observable<any> {
      return this.http.get<any>(`${this.bookingUrl}/vehicles`)
    }

    postVehicleDetails(data:any): Observable<any> {
      return this.http.post<any>(`${this.bookingUrl}/vehicle`,data)
    }

    editVehicleDetails(id:number, data:any): Observable<any> {
      return this.http.put<any>(`${this.bookingUrl}/vehicle/${id}`,data)
    }

    deleteVehicleDetails(id:number): Observable<any> {
      return this.http.delete<any>(`${this.bookingUrl}/vehicle/${id}`)
    }

    // Manage User Apis
   getUserDetails(): Observable<any> {
    return this.http.get<any>(`${this.bookingUrl}/users`)
  }

  postUserDetails(data:any): Observable<any> {
    return this.http.post<any>(`${this.bookingUrl}/user`,data)
  }

  editUserDetails(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${this.bookingUrl}/user/${id}`,data)
  }

  deleteUserDetails(id:number): Observable<any> {
    return this.http.delete<any>(`${this.bookingUrl}/user/${id}`)
  }

  // Manage Driver Apis
  getDriverDetailsBySet(page: number, size: number): Observable<any> {
    return this.http.get<any>(`https://api.test.datacite.org/providers/caltech/dois?page[size]=${size}&page[number]=${page}`)
  }

  getDriverDetails(): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/drivers`)
  }

  postDriverDetails(data:any): Observable<any> {
    return this.http.post<any>(`${this.adminUrl}/drivers`,data)
  }

  editDriverDetails(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/drivers/${id}`,data)
  }

  deleteDriverDetails(id:number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/drivers/${id}`)
  }

  // Manage Load Incharge (conductors)
  getLoadIncharge(): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/conductors`)
  }

  postLoadIncharge(data:any): Observable<any> {
    console.log(data);
    return this.http.post<any>(`${this.adminUrl}/conductor`,data)
  }

  editLoadIncharge(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/conductor/${id}`,data)
  }

  deleteLoadIncharge(id:number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/conductor/${id}`)
  }


      // Connection point Apis
  getConnectionPoint(): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/connection-points`)
  }

  postConnectionPoint(data:any): Observable<any> {
    return this.http.post<any>(`${this.adminUrl}/connection-point`,data)
  }

  editConnectionPoint(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/connection-point/${id}`,data)
  }

  deleteConnectionPoint(id:number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/connection-point/${id}`)
  }

  // Booked User Apis
  getBookedUser(): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/booked-By`)
  }

  postBookedUser(data:any): Observable<any> {
    return this.http.post<any>(`${this.adminUrl}/booked-By`,data)
  }

  editBookedUser(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/booked-By/${id}`,data)
  }

  deleteBookedUser(id:number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/booked-By/${id}`)
  }

   // Expense sub category Apis
  getExpenseSubCategory(): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/expense-sub-categories`)
  }

  postExpenseSubCategory(data:any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/expense-sub-category`,data)
  }

  editExpenseSubCategory(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/expense-sub-category/${id}`,data)
  }

  deleteExpenseSubCategory(id:number): Observable<any> {
    return this.http.delete<any>(`${environment.apiUrl}/expense-sub-category/${id}`)
  }

    // Expense category Apis
    getExpenseCategory(): Observable<any> {
      return this.http.get<any>(`${environment.apiUrl}/expense-categories`)
    }

    postExpenseCategory(data:any): Observable<any> {
      return this.http.post<any>(`${environment.apiUrl}/expense-category`,data)
    }

    editExpenseCategory(id:number, data:any): Observable<any> {
      return this.http.put<any>(`${environment.apiUrl}/expense-category/${id}`,data)
    }

    deleteExpenseCategory(id:number): Observable<any> {
      return this.http.delete<any>(`${environment.apiUrl}/expense-category/${id}`)
    }


     // Expense  Apis

     getExpense(): Observable<any> {
      return this.http.get<any>(`${environment.apiUrl}/expenses`)
    }

    postExpense(data:any): Observable<any> {
      return this.http.post<any>(`${environment.apiUrl}/expense`,data)
    }

    editExpense(id:number, data:any): Observable<any> {
      return this.http.put<any>(`${environment.apiUrl}/expense/${id}`,data)
    }

    deleteExpense(id:number): Observable<any> {
      return this.http.delete<any>(`${environment.apiUrl}/expense/${id}`)
    }



   // Manage Charge Apis
   getCharges(): Observable<any> {
    return this.http.get<any>(`${this.bookingUrl}/charges`)
  }

  postCharge(data:any): Observable<any> {
    return this.http.post<any>(`${this.bookingUrl}/charge`,data)
  }

  editCharge(id:number, data:any): Observable<any> {
    return this.http.put<any>(`${this.bookingUrl}/charge/${id}`,data)
  }

  deleteCharge(id:number): Observable<any> {
    return this.http.delete<any>(`${this.bookingUrl}/charge/${id}`)
  }

     // Manage Customer Apis
     getCustomers (): Observable<any> {
      return this.http.get<any>(`${this.bookingUrl}/manage-customers`)
    }

    postCustomer (data:any): Observable<any> {
      return this.http.post<any>(`${this.bookingUrl}/manage-customer`,data)
    }

    editCustomer (id:number, data:any): Observable<any> {
      return this.http.put<any>(`${this.bookingUrl}/manage-customer/${id}`,data)
    }

    deleteCustomer (id:number): Observable<any> {
      return this.http.delete<any>(`${this.bookingUrl}/manage-customer/${id}`)
    }


}
