import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { RoleService } from 'src/app/core/service/role.service';
import {
  UntypedFormControl,
  Validators,
  UntypedFormGroup,
  UntypedFormBuilder
} from '@angular/forms';
import { formatDate } from '@angular/common';
import { AuthService } from 'src/app/core/service/auth.service';
@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  buttonTitle: string;
  addRole: UntypedFormGroup;
  role: any
  orgDetails: any
  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public roleService: RoleService,
    public authService: AuthService,
    private fb: UntypedFormBuilder
  ) {
    // Set the defaults
    console.log(data.role)
    this.orgDetails= this.authService.currentUserValue;
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.role.roleName;
      this.buttonTitle = "Edit & Save"
      this.role = data.role;
    } else {
      this.dialogTitle = 'New Role';
      this.buttonTitle = "Save"
      this.role = new UntypedFormControl({});
    }
    this.addRole = this.createContactForm();
  }
  formControl = new UntypedFormControl('', [
    Validators.required
    // Validators.email,
  ]);
  getErrorMessage() {
    return this.formControl.hasError('required')
      ? 'Required field'
      : '';
  }
  createContactForm(): UntypedFormGroup {
    return this.fb.group({
      roleName: [this.role.roleName]
    });
  }
  submit() {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }

  public confirmAdd(): void {
    debugger;
   let roleName = this.addRole.value.roleName.toUpperCase()
   let orgId={
        id : this.orgDetails.orgId.id
    };
    if(this.data.role != undefined ){
      let data = this.data.role;
     this.roleService.editRole(data.id, roleName, orgId).subscribe((Response)=>{
      console.log(Response);
     });
    } else{

     this.roleService.addNewRole(roleName, orgId).subscribe((Response)=>{
      console.log(Response);
     });
    }
  }
}
