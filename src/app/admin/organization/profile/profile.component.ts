import { Component, Input, OnInit } from '@angular/core';
import { OrganizationService } from 'src/app/core/service/organization/organization.service';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {

  userDetails:any;
  OrgId : number;
  OrgDetails : any;
  OrgAddress : any;

  breadscrums = [
    {
      title: 'Organization',
      items: ['Organization'],
      active: 'Profile',
    },
  ];

  constructor(
   private orgService : OrganizationService
  ) {
    this.userDetails = orgService.currentUserValue
    this.OrgId = this.orgService.currentUserValue.orgId.id
    console.log(this.OrgId)
  }
  ngOnInit() {
   this.getOrgDetails();
   this.getOrgAddress();
   console.log(this.userDetails);
  }

  getOrgDetails(){
    this.orgService.getOrganizationbyId(this.OrgId).subscribe((Response : any)=>{
      this.OrgDetails = Response.data;
      console.log(this.OrgDetails)
      console.log(this.OrgDetails.registerMobileNumber)

       })
  }

  getOrgAddress(){
    this.orgService.getAddressbyId(this.OrgId).subscribe((Response : any)=>{
      if(Response.isSuccess === true){
        this.OrgAddress = Response.data[0]
        console.log(this.OrgAddress)
      }
    })
  }

}
