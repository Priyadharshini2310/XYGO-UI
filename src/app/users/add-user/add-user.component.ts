import { Component, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
  FormControl,
} from '@angular/forms';
import { UsersModule } from '../users.module';
import { UsersService } from 'src/app/core/service/users/users.service';
import { OrganizationService } from 'src/app/core/service/organization/organization.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.sass']
})
export class AddUserComponent implements OnInit {
  // [x: string]: any;

  addUser: UntypedFormGroup;
  hide = true;
  agree = false;
  customForm: UntypedFormGroup;
  OrgId: number

  breadscrums = [
    {
      title: 'Add Users',
      items: ['Users'],
      active: 'Add',
    },
  ];

  constructor(
    private fb: UntypedFormBuilder,
    public usersService: UsersService,
    public orgService: OrganizationService,


     ) {
     this.OrgId = this.orgService.currentUserValue.orgId.id;
  }

  ngOnInit(): void {
    this.addUser = this.fb.group({
      orgId:{
        id:this.OrgId
      },
      id: [''],
      role:['USER'],
      name: ['', [Validators.required, Validators.required]],
      password: ['', [Validators.required]],
      phonenumber: ['', [Validators.required]],
      email: ['',
        [Validators.required, Validators.email, Validators.minLength(5)],
      ],
      // location: ['', [Validators.required]],
      termcondition: [false, [Validators.requiredTrue]],
    });
  }


  onRegister() {
    console.log('Value', this.addUser.value);
    this.usersService.addUsers(this.addUser.value).subscribe((data: any)=>{
        console.log(data);
        if(data.isSuccess === true){
          this.addUser.controls['name'].setValue('');
          this.addUser.controls['password'].setValue('');
          this.addUser.controls['phonenumber'].setValue('');
          this.addUser.controls['email'].setValue('');
        }
    })
  }

  // onRegister() {
  //   console.log('Value', this.addUser.value);
  // }



}
