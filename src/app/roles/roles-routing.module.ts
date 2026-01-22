import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManageUserRolesComponent } from './manage-user-roles/manage-user-roles.component';
import { AddRoleComponent } from './add-role/add-role.component';


const routes: Routes = [
  {
    path: 'add-new-role',component: AddRoleComponent
  },
  {
    path: 'manage-user-roles',component: ManageUserRolesComponent
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RolesRoutingModule { }
