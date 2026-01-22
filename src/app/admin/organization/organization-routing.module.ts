import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrganizationComponent } from './organization/organization.component';
import { ProfileComponent } from './profile/profile.component';

const routes: Routes = [
  {
    path: 'organization',
    component: OrganizationComponent
  },
  {
    path: 'organization-Profile',
    component: ProfileComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrganizationRoutingModule { }
