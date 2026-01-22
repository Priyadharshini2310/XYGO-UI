import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrganizationComponent } from './add-organization/add-organization.component';
import { ManageOrganizationComponent } from './manage-organization/manage-organization.component';

const routes: Routes = [
  {
    path: 'add-organization',
    component: AddOrganizationComponent
  },
  {
    path: 'manage-organization',
    component: ManageOrganizationComponent
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrganizationRoutingModule { }
