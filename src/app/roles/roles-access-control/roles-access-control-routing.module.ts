import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubmenuComponent } from './submenu/submenu.component';


const routes: Routes = [
  {path:'submenu',component:SubmenuComponent},
 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RolesAccessControlRoutingModule { }
