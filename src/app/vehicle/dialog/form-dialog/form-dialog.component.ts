import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import {
  UntypedFormControl,
  Validators,
  UntypedFormGroup,
  UntypedFormBuilder
} from '@angular/forms';
import { formatDate } from '@angular/common';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { VehicleService } from 'src/app/core/service/Vehicle/vehicle.service';

@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent implements OnInit{
  action: string;
  dialogTitle: string;
  buttonTitle: string;
  hide = true;
  locations:any;
  addRoute: UntypedFormGroup;
  addvehicleManagement: UntypedFormGroup;
  addRouteForm = this.hide;
  addvehicleManagementForm = this.hide;
  formValue: any
  
  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private departmentService: DepartmentsService,
    private vehicleService: VehicleService,
  ) {
    // Set the defaults
    // console.log(data.formRole)
    // console.log(data.data)
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.data.location;
      this.buttonTitle = "Edit & Save"
      this.formValue = data.data;
    } else {
      this.dialogTitle = 'New';
      this.buttonTitle = "Save"
      this.formValue = new UntypedFormControl({});
    }
  }

  ngOnInit(): void {
    this.formManager();
    this.formController(this.data.formRole);

    this.getLocation();
  }


  getLocation(){
    this.departmentService.getLocations().subscribe((response)=>{
      console.log(response);
      if(response.message === "Success"){
        this.locations = response.data;
      }
    })
  }


  onSelectLocation(data:any){
    console.log(data)

  }


  formManager(){

    // Add Route Form
    this.addRoute =this.fb.group({
      id: [this.formValue.id],
      routeName: [this.formValue.routeName],
      startingLocation: [this.formValue.startingLocation],
      destination: [this.formValue.destination],
      distance: [this.formValue.distance],
      duration: [this.formValue.duration],
      frequency: [this.formValue.frequency],
      vehicleType: [this.formValue.vehicleType],
      driver: [this.formValue.driver],
    });
 

    // Add VehicleManagement  Form
  this.addvehicleManagement=this.fb.group({
    id:[this.formValue.id],
    vehicleType:[this.formValue.vehicleType],
    vehicleNumber:[this.formValue.vehicleNumber],
    vehicleMake:[this.formValue.vehicleMake],
    vehicleModel:[this.formValue.vehicleModel],
    purchaseDate:[this.formValue.purchaseDate],
    purchasePrice:[this.formValue.purchasePrice],
  })



  }


  formController(caseValue:string){
    switch(caseValue) {
      case "addRoute": {
        this.addRouteForm= false
         break;
      }
      case "vehicleManagement": {
        this.addvehicleManagementForm = false
         break;
      }

      default: {
         //statements;
         break;
      }
   }
  }

  formControl = new UntypedFormControl('', [
    Validators.required,
    // Validators.email,
  ]);

  getErrorMessage() {
    return this.formControl.hasError('required')
      ? 'Required field'
      : '';
  }

  submit() {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }

  public confirmAdd(): void {

 switch(this.data.formRole) {

  case "addRoute": {
    console.log(this.addRoute.value)
    if(this.action === 'edit'){
      this.vehicleService.editRoute(this.data.data.id, this.addRoute.value).subscribe((response)=>{
        console.log('edit',response);
            })
    } else{
      this.vehicleService.postRoute(this.addRoute.value).subscribe((response)=>{
        console.log('add',response);
            })
    }break;
  }

  case "vehicleManagement": {
    console.log(this.addvehicleManagement.value)
    if(this.action === 'edit'){
      this.vehicleService.editVehicleManagement(this.data.data.id, this.addvehicleManagement.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.vehicleService.postVehicleManagement(this.addvehicleManagement.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }

  default: {
     //statements;
     break;
  }
}
}
}
