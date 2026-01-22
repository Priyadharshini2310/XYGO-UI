import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import {
  UntypedFormControl,
  Validators,
  UntypedFormGroup,
  UntypedFormBuilder
} from '@angular/forms';
import { formatDate } from '@angular/common';
import { AuthService } from 'src/app/core/service/auth.service';
import { UsersService } from 'src/app/core/service/users/users.service';
@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  buttonTitle: string;
  editUser: UntypedFormGroup;
  role: any
  orgDetails: any
  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public userService: UsersService,
    public authService: AuthService,
    private fb: UntypedFormBuilder
  ) {
    // Set the defaults
    console.log(data.role)
    this.orgDetails= this.authService.currentUserValue;
    this.action = data.action;
      this.dialogTitle = data.role.name;
      this.buttonTitle = "Edit & Save"
      this.role = data.role;
  }

  ngOnInit(): void {
    this.editUser = this.fb.group({
      orgId:{
        id:this.orgDetails.orgId.id
      },
      id: [this.role.id],
      role:['USER'],
      name: [this.role.name, [Validators.required, Validators.required]],
      password: [this.role.password, [Validators.required]],
      phonenumber: [this.role.phonenumber, [Validators.required]],
      email: [this.role.email,
        [Validators.required, Validators.email, Validators.minLength(5)],
      ],
      // location: ['', [Validators.required]],
    });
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

  submit() {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }

  public confirmAdd(): void {
    debugger;
    if(this.data.role != undefined ){
      let data = this.data.role;
     this.userService.addUsers(this.editUser.value).subscribe((Response)=>{
      console.log(Response);
     });
    } else{
     this.userService.addUsers(this.editUser.value).subscribe((Response)=>{
      console.log(Response);
     });
    }
  }
}
