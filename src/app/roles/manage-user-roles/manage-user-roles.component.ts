import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { OrganizationService } from 'src/app/core/service/organization/organization.service';
import { RoleService } from 'src/app/core/service/role.service';


@Component({
  selector: 'app-manage-user-roles',
  templateUrl: './manage-user-roles.component.html',
  styleUrls: ['./manage-user-roles.component.sass']
})
export class ManageUserRolesComponent implements OnInit {


	selectRole: UntypedFormGroup;
hide = true;
agree = false;
roles: any;
OrgId: number;
orgId: any;
breadscrums = [
  {
	title: 'Manage',
	items: ['UserRoles'],
	active: 'Manage',
  },
];

name = 'Angular';
private sourceUser: AssignedDeviceCode[] = [];
    private confirmedUser: Array<any>;
    //AssignUser: AssignedDeviceCode[] = [];
    //UnassignUser: UnAssignedDeviceCode[] = [];
    tab = 1;
    keepSorted = true;
    key: string;
    display: any;
    filter = true;
    source: AssignedDeviceCode[] = [];
    confirmed: UnAssignedDeviceCode[] = [];
    userAdd = '';
    roleId: any;
    disabled = false;
    sourceLeft = true;
    AssignUser=[];
    UnassignUser=[];
    format: any = { add: 'Assign User', remove: 'Remove User', all: 'Select All', none: 'Unselect All', direction: 'left-to-right', draggable: true, locale: undefined };


    constructor(
      private fb: UntypedFormBuilder,
      public roleService: RoleService,
      public orgService: OrganizationService,
    ) {
      this.OrgId = this.orgService.currentUserValue.orgId.id;
      this.orgId={
        id:this.OrgId
      }

    }

    ngOnInit(): void {
        this.doReset();
        this.selectRole = this.fb.group({
          id: [],
          role: ['', [Validators.required]],
          });

          this.roleService.getAllRole(this.orgId);

          setTimeout(() => {
            this.roles = this.roleService.dataChange.value
          }, 3000);

    }

    onSelectRole(data:any){
      this.roleId={
        id: data.id,
        orgId:{
          id:this.OrgId
        }
      }
      console.log(this.roleId)
      this.roleService.getUserRoleMap(this.roleId).subscribe((response:any)=>{
        if(response.isSuccess === true){
          this.AssignUser=response.data.activeUser;
          this.UnassignUser=response.data.allUser;
          console.log("AssignUser"+this.AssignUser);
          console.log("UnassignUser"+this.UnassignUser);
        } else{
          console.log("something went wrong")
        }
        this.doReset();
      })
    }


  doReset() {
        this.sourceUser = JSON.parse(JSON.stringify(this.UnassignUser));
        this.confirmedUser = JSON.parse(JSON.stringify(this.AssignUser));
        this.populateList();
    }

    private populateList() {
        this.key = 'id';
        this.display = this.showLabel;
        this.keepSorted = true;
        this.source = [...this.sourceUser, ...this.confirmedUser];
        this.confirmed = this.confirmedUser;
        console.log("source: " + JSON.stringify(this.source));
        console.log("confirmed: " + JSON.stringify(this.confirmed));
    }

    private showLabel(item: any) {
        return item.name;
    }

    mapRole(){

      let roleId={
        id: this.roleId.id,
      }

      if(this.confirmed.length > 0){
        this.roleService.mapUserRole(roleId ,this.confirmed).subscribe((response)=>{
          console.log(response);
        })
      } else{
        console.log("No Data")
      }
      console.log("source: " + JSON.stringify(this.source));
      console.log("confirmed: " + JSON.stringify(this.confirmed));
    }


}


export class AssignedDeviceCode {
    public DeviceCode: number;
}
export class UnAssignedDeviceCode {
    public DeviceCode: number;
}
