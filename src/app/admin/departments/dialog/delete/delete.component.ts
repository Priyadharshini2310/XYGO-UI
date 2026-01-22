


import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.sass']
})
export class DeleteDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private departmentService: DepartmentsService,
  ) {}
  onNoClick(): void {
    this.dialogRef.close();
  }
  confirmDelete(): void {
    console.log(this.data);
    switch(this.data.formRole) {

      case "location": {
        this.departmentService.deleteLocation(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "paymentType": {
        this.departmentService.deletePaymentType(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "vehicleDetails": {
        this.departmentService.deleteVehicleDetails(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "manageUser": {
        this.departmentService.deleteUserDetails(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "manageCustomer": {
        this.departmentService.deleteCustomer(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "driverDetails": {
        this.departmentService.deleteDriverDetails(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "loadIncharge": {
        this.departmentService.deleteLoadIncharge(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "bookedUser": {
        this.departmentService.deleteBookedUser(this.data.row.id).subscribe((response)=>{
                  console.log(response);
              })
         break;
      }
      case "connectionPoint": {
        this.departmentService.deleteConnectionPoint(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "subCategory": {
        this.departmentService.deleteExpenseSubCategory(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }
      case "category": {
        this.departmentService.deleteExpenseCategory(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }

      case "expense": {
        this.departmentService.deleteExpense(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }

      case "manageCharges": {
        this.departmentService.deleteCharge(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
      }

      default: {
         //statements;
         break;
      }
    }
  }
}
