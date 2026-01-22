import { Component, OnInit, ViewChild, TemplateRef  } from '@angular/core';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import {
  UntypedFormGroup,
  UntypedFormBuilder,
  UntypedFormControl,
  Validators,
} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { orgDetails } from '../../../core/models/organization';
import {OrganizationService} from '../../../core/service/organization/organization.service'

@Component({
  selector: 'app-manage-organization',
  templateUrl: './manage-organization.component.html',
  styleUrls: ['./manage-organization.component.sass']
})
export class ManageOrganizationComponent implements OnInit {

  // @ViewChild('roleTemplate', { static: true }) roleTemplate: TemplateRef<any>;
  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  rows = [];
  orgDetails: orgDetails;
  newUserImg = 'assets/images/user/user1.jpg';
  data = [];
  filteredData = [];
  editForm: UntypedFormGroup;
  register: UntypedFormGroup;
  selectedOption: string;
  columns = [
    { org: 'Organization Name' },
    { phone: 'Phone' },
    { email: 'Email' },
  ];

  breadscrums = [
    {
      title: 'Manage Organization',
      items: ['Organization'],
      active: 'Manage',
    },
  ];


  constructor(
    public orgService:OrganizationService ,
    private fb: UntypedFormBuilder,
    // private _snackBar: MatSnackBar,
    private modalService: NgbModal 
  ) {
    this.editForm = this.fb.group({
      id: new UntypedFormControl(),
      orgId: new UntypedFormControl(),
      orgName: new UntypedFormControl(),
      contactNumber: new UntypedFormControl(),
      panNumber: new UntypedFormControl(),
      gstNumber: new UntypedFormControl(),
      tinNumber: new UntypedFormControl(),
      registerEmailId: new UntypedFormControl(),
      registerMobileNumber: new UntypedFormControl(),
      orgAddress: new UntypedFormControl(),
      city: new UntypedFormControl(),
      state: new UntypedFormControl(),
      country: new UntypedFormControl(),
      logo: new UntypedFormControl()
    });
  }
  ngOnInit() {

    this.orgService.getAllOrganization().subscribe(
      (data:any)=>{
        this.data = data.data;
        this.filteredData= data.data;
        console.log(this.data);
        // const datas = data.data;
        // this.orgDetails = data;
      }
    );
  }

  editRow(row, rowIndex, content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' });
    this.editForm.setValue({
      orgId: row.id,
      orgName: row.orgName,
      contactNumber: row.contactNumber,
      panNumber: row.panNumber,
      gstNumber: row.gstNumber,
      tinNumber: row.tinNumber,
      registerEmailId: row.registerEmailId,
      registerMobileNumber: row.registerMobileNumber,
      orgAddress: row.orgAddress,
      city: row.city,
      state: row.state,
      country: row.country,
      logo: row.logo,
    });
    this.orgDetails = row;
  }

  deleteRow(row) {
    this.data = this.arrayRemove(this.data, row.id);
    // this.showNotification(
    //   'bg-red',
    //   'Delete Record Successfully',
    //   'bottom',
    //   'right'
    // );
  }
  arrayRemove(array, id) {
    return array.filter(function (element) {
      return element.id != id;
    });
  }
  onEditSave(form: UntypedFormGroup) {
    this.data = this.data.filter((value, key) => {

      if (value.orgId == form.value.id) {
        value.orgName= form.value.orgName,
        value.contactNumber= form.value.contactNumber,
        value.panNumber= form.value.panNumber,
        value.gstNumber= form.value.gstNumber,
        value.tinNumber= form.value.tinNumber,
        value.registerEmailId= form.value.registerEmailId,
        value.registerMobileNumber= form.value.registerMobileNumber,
        value.orgAddress= form.value.orgAddress,
        value.city= form.value.city,
        value.state= form.value.state,
        value.country= form.value.country,
        value.logo= form.value.logo
      }
      this.modalService.dismissAll();
      return true;
    });
    // this.showNotification(
    //   'bg-black',
    //   'Edit Record Successfully',
    //   'bottom',
    //   'right'
    // );
  }

  filterDatatable(event) {
    // get the value of the key pressed and make it lowercase
    const val = event.target.value.toLowerCase();
    // get the amount of columns in the table
    const colsAmt = this.columns.length;
    // get the key names of each column in the dataset
    const keys = Object.keys(this.filteredData[0]);
    // assign filtered matches to the active datatable
    this.data = this.filteredData.filter(function (item) {
      // iterate through each row's column data
      for (let i = 0; i < colsAmt; i++) {
        // check for a match
        if (
          item[keys[i]].toString().toLowerCase().indexOf(val) !== -1 ||
          !val
        ) {
          // found match, return true to add to result set
          return true;
        }
      }
    });
    // whenever the filter changes, always go back to the first page
    this.table.offset = 0;
  }
  getId(min, max) {
    // min and max included
    return Math.floor(Math.random() * (max - min + 1) + min);
  }
  // openSnackBar(message: string) {
  //   this._snackBar.open(message, '', {
  //     duration: 2000,
  //     verticalPosition: 'bottom',
  //     horizontalPosition: 'right',
  //     panelClass: ['bg-red'],
  //   });
  // }
  // showNotification(colorName, text, placementFrom, placementAlign) {
  //   this._snackBar.open(text, '', {
  //     duration: 2000,
  //     verticalPosition: placementFrom,
  //     horizontalPosition: placementAlign,
  //     panelClass: colorName,
  //   });
  // }
}

