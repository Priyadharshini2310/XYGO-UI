import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteManagementComponent } from './route-management/route-management.component';
import { VehicleManagementComponent } from './vehicle-management/vehicle-management.component';


const routes: Routes = [
  {
    path: 'vehicle-management',
    component: VehicleManagementComponent ,
  },
  {
    path: 'route-management',
    component: RouteManagementComponent ,
  },

 
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VehicleRoutingModule { }
