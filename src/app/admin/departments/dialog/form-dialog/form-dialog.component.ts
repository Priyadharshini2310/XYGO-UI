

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
import { ExpenseSubcategoryComponent } from '../../expense-subcategory/expense-subcategory.component';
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
  expenseCategories:any;
  expenseSubCategories:any;
  add: UntypedFormGroup;
  addLocation: UntypedFormGroup;
  addPayType: UntypedFormGroup;
  addVehicleDetails: UntypedFormGroup;
  addUserDetails: UntypedFormGroup;
  manageCustomerDetails: UntypedFormGroup;
  manageDriverDetails: UntypedFormGroup;
  loadInchargeDetails: UntypedFormGroup;
  bookedUserDetails: UntypedFormGroup;
  connectionPointDetails:UntypedFormGroup;
  expenseSubCategoryDetails:UntypedFormGroup;
  expenseCategoryDetails:UntypedFormGroup;
  expenseDetails:UntypedFormGroup;
  manageChargesDetails:UntypedFormGroup;
  addLocationForm = this.hide;
  addPayTypeForm = this.hide;
  addVehicleDetailsForm = this.hide;
  addUserDetailsForm = this.hide;
  manageCustomerDetailsForm = this.hide;
  manageDriverDetailsForm = this.hide;
  loadInchargeDetailsForm = this.hide;
  bookedUserDetailsForm = this.hide;
  connectionPointDetailsForm = this.hide;
  expenseSubCategoryDetailsForm = this.hide;
  expenseCategoryDetailsForm = this.hide;
  expenseDetailsForm = this.hide;
  manageChargesDetailsForm = this.hide;
  formValue: any
  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private departmentService: DepartmentsService,
  ) {
    // Set the defaults
    console.log(data.formRole)
    console.log(data.data)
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
    this.getExpenseCategory();
    this.getExpenseSubCategory();
  }

  getExpenseCategory(){
    this.departmentService.getExpenseCategory().subscribe((response)=>{
      console.log(response);
      if(response.message === "Success"){
        this.expenseCategories = response.data;
      }
    })
  }

  getExpenseSubCategory(){
    this.departmentService.getExpenseSubCategory().subscribe((response)=>{
      console.log(response);
      if(response.message === "Success"){
        this.expenseSubCategories = response.data;
      }
    })
  }

  getLocation(){
    this.departmentService.getLocations().subscribe((response)=>{
      console.log(response);
      if(response.message === "Success"){
        this.locations = response.data;
      }
    })
  }

  onSelectExpenseCategory(data:any){
    console.log(data)
    this.expenseDetails.controls["expenseCategory"].setValue(data.category);
    console.log(this.expenseDetails);
  }

  onSelectExpenseSubCategory(data:any){
    console.log(data)
    this.expenseDetails.controls["expenseSubCategory"].setValue(data.subCategory);
    console.log(this.expenseDetails);
  }

  onSelectLocation(data:any){
    console.log(data)
    this.addUserDetails.controls["location"].setValue(data);
    console.log(this.addUserDetails);
  }


  formManager(){

    // Add location Form
    this.addLocation =this.fb.group({
      id: [this.formValue.id],
      location: [this.formValue.location],
      locationCode: [this.formValue.locationCode || null],
      address: [this.formValue.address],
      uploadingCharge: [this.formValue.uploadingCharge || null],
    });

    // Add Pay type Form
    this.addPayType =this.fb.group({
      paymentType: [this.formValue.paymentType],
      description: [this.formValue.description],
    });

    // Add Vehicle Details Form
    this.addVehicleDetails =this.fb.group({
      vehicle: [this.formValue.vehicle],
      details: [this.formValue.details],
    });

    // Add User Details Form
    this.addUserDetails =this.fb.group({
      userId: [this.formValue.userId],
      name: [this.formValue.name],
      password: [this.formValue.password],
      email: [this.formValue.email, Validators.email],
      location: [this.formValue.location],
      phonenumber: [this.formValue.phonenumber],
      role: ['USER'],   // this.formValue.role
    });

    // Add Manage Customer Details Form
    this.manageCustomerDetails =this.fb.group({
      phoneNumber: [this.formValue.phoneNumber],
      custName: [this.formValue.custName],
      customerType:[this.formValue.customerType],
      discount: [this.formValue.discount],
    });

      // Add Manage Driver Details Form
      this.manageDriverDetails =this.fb.group({
        driverName: [this.formValue.name],
        driverLicenseNumber: [this.formValue.name],
        driverContactNumber: [this.formValue.name],
        driverAddress: [this.formValue.name],
      });

      // Add Load Incharge Details Form
      this.loadInchargeDetails =this.fb.group({
        name: [this.formValue.name],
      });

       // Add Booked User Details Form
       this.bookedUserDetails =this.fb.group({
        name: [this.formValue.name],
      });

        // Add connection Point Details Form
        this.connectionPointDetails =this.fb.group({
          fromLocation: [this.formValue.fromLocation],
          toLocation: [this.formValue.toLocation],
          checkPoint: [this.formValue.checkPoint],
        });

          // Add expenseSubCategory Details Form
          this.expenseSubCategoryDetails =this.fb.group({
            subCategory: [this.formValue.subCategory],
            description: [this.formValue.description],
          });

            // Add expenseCategory Details Form
            this.expenseCategoryDetails =this.fb.group({
              category: [this.formValue.category],
              description: [this.formValue.description],
            });

             // Add Expense Details Form
             this.expenseDetails =this.fb.group({
              expenseBranch:[this.formValue.expenseBranch],
              expenseCategory: [this.formValue.expenseCategory],
              expenseSubCategory: [this.formValue.expenseSubCategory],
              expenseNumber: [this.formValue.expenseNumber],
              amount: [this.formValue.amount],
              paymentMode:[this.formValue.paymentMode],
              description: [this.formValue.description],
            });
             // Add Manage Charges Details Form
             this.manageChargesDetails =this.fb.group({
              // chargetype: [this.formValue.chargetype],
              // value: [this.formValue.value],
              fromLocation: [this.formValue.fromLocation],
              toLocation: [this.formValue.toLocation],
              freight: [this.formValue.freight],
              loading: [this.formValue.loading],
              fuel: [this.formValue.fuel],
            });
  }


  formController(caseValue:string){
    switch(caseValue) {
      case "location": {
        this.addLocationForm= false
         break;
      }
      case "paymentType": {
        this.addPayTypeForm = false
         break;
      }
      case "vehicleDetails": {
        this.addVehicleDetailsForm = false
         break;
      }
      case "manageUser": {
        this.addUserDetailsForm = false
         break;
      }

      case "loadIncharge": {
        this.loadInchargeDetailsForm = false
         break;
      }
      case "bookedUser": {
        this.bookedUserDetailsForm = false
         break;
      }
      case "connectionPoint" : {
        this.connectionPointDetailsForm = false
         break;
      }
      case "subCategory" : {
        this.expenseSubCategoryDetailsForm = false
         break;
      }
      case "category" : {
        this.expenseCategoryDetailsForm = false
         break;
      }
      case "expense" : {
        this.expenseDetailsForm = false
         break;
      }

      case "manageCharges" : {
        this.manageChargesDetailsForm = false
         break;
      }
      case "manageCustomer" : {
        this.manageCustomerDetailsForm = false
         break;
      }
      case "driverDetails" : {
        this.manageDriverDetailsForm = false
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

  case "location": {
    console.log(this.addLocation.value)
    if(this.action === 'edit'){
      this.departmentService.editLocation(this.data.data.id, this.addLocation.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postLocation(this.addLocation.value).subscribe((response)=>{
        console.log(response);
            })
    }


     break;
  }
  case "paymentType": {
    console.log(this.addPayType.value)
    if(this.action === 'edit'){
      this.departmentService.editPaymentType(this.data.data.id, this.addPayType.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postPaymentType(this.addPayType.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }
  case "vehicleDetails": {
    console.log(this.addVehicleDetails.value)
    if(this.action === 'edit'){
      this.departmentService.editVehicleDetails(this.data.data.id, this.addVehicleDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postVehicleDetails(this.addVehicleDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }
  case "manageUser": {
    console.log(this.addUserDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editUserDetails(this.data.data.id, this.addUserDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postUserDetails(this.addUserDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }

     break;
  }
  case "manageCustomer": {
    console.log(this.manageCustomerDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editCustomer(this.data.data.id, this.manageCustomerDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postCustomer(this.manageCustomerDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }
  case "driverDetails": {
    console.log(this.manageDriverDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editDriverDetails(this.data.data.id, this.manageDriverDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postDriverDetails(this.manageDriverDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }

     break;
  }
  case "loadIncharge": {
    console.log(this.loadInchargeDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editLoadIncharge(this.data.data.id, this.loadInchargeDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      console.log('-----');
      this.departmentService.postLoadIncharge(this.loadInchargeDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }

     break;
  }
  case "bookedUser": {
    console.log(this.bookedUserDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editBookedUser(this.data.data.id, this.bookedUserDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      console.log('-----');
      this.departmentService.postBookedUser(this.bookedUserDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }

     break;
  }
  case "connectionPoint": {
    console.log(this.connectionPointDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editConnectionPoint(this.data.data.id, this.connectionPointDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postConnectionPoint(this.connectionPointDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }

  case "subCategory": {
    console.log(this.expenseSubCategoryDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editExpenseSubCategory(this.data.data.id, this.expenseSubCategoryDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postExpenseSubCategory(this.expenseSubCategoryDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }

  case "category": {
    console.log(this.expenseCategoryDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editExpenseCategory(this.data.data.id, this.expenseCategoryDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postExpenseCategory(this.expenseCategoryDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }

   case "expense": {
    console.log(this.expenseDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editExpense(this.data.data.id, this.expenseDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postExpense(this.expenseDetails.value).subscribe((response)=>{
        console.log(response);
            })
    }
     break;
  }

  case "manageCharges": {
    console.log(this.manageChargesDetails.value);
    if(this.action === 'edit'){
      this.departmentService.editCharge(this.data.data.id, this.manageChargesDetails.value).subscribe((response)=>{
        console.log(response);
            })
    } else{
      this.departmentService.postCharge(this.manageChargesDetails.value).subscribe((response)=>{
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
