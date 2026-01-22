import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { LocationComponent } from './location/location.component';
import { PaytypeComponent } from './paytype/paytype.component';
import { ManageCustomersComponent } from './manage-customers/manage-customers.component';
import { AddDeliveryDiscountComponent } from './add-delivery-discount/add-delivery-discount.component';
import { ManagerUserComponent } from './manager-user/manager-user.component';
import { ExpenseComponent } from './expense/expense.component';
import { ManageChargesComponent } from './manage-charges/manage-charges.component';
import { UserLoginReportComponent } from './user-login-report/user-login-report.component';
import { ExpenseCategoryComponent } from './expense-category/expense-category.component';
import { ExpenseSubcategoryComponent } from './expense-subcategory/expense-subcategory.component';
import { ManageDriverComponent } from './manage-driver/manage-driver.component';
import { OgplSettelmentComponent } from './ogpl-settelment/ogpl-settelment.component';
import { ConnectionPointComponent } from './connection-point/connection-point.component';
import { ManageLoadinchargeComponent } from './manage-loadincharge/manage-loadincharge.component';
import { ManageBookeduserComponent } from './manage-bookeduser/manage-bookeduser.component';
import { MassUploadComponent } from './mass-upload/mass-upload.component';


const routes: Routes = [
  {
    path: 'manage-customers',
    component: ManageCustomersComponent
  },
  {
    path: 'add-delivery-discount',
    component: AddDeliveryDiscountComponent
  },
  {
    path: 'vehicle-details',
    component: VehicleDetailsComponent
  },
  {
    path: 'manage-user',
    component: ManagerUserComponent
  },
  {
    path:'location',
    component: LocationComponent
  },
  {
    path:'pay-type',
    component: PaytypeComponent
  },
  {
    path:'expense',
    component: ExpenseComponent
  },
  {
    path:'expense-category',
    component: ExpenseCategoryComponent
  },
  {
    path:'expense-subcategory',
    component: ExpenseSubcategoryComponent
  },
  {
    path:'user-login-report',
    component: UserLoginReportComponent
  },
  {
    path:'manage-charges',
    component: ManageChargesComponent
  },
  {
    path:'manage-driver',
    component:ManageDriverComponent
  },
  {
    path:'ogpl-settlement',
    component:OgplSettelmentComponent
  },
  {
    path:'connection-point',
    component:ConnectionPointComponent,
  },
  {
    path:'manage-load-incharge',
    component:ManageLoadinchargeComponent,
  },
  {
    path:'manage-booked-user',
    component:ManageBookeduserComponent,
  },
  {
    path:'mass-upload',
    component:MassUploadComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DepartmentsRoutingModule {}
