import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeliveryInventoryComponent } from './delivery-inventory/delivery-inventory.component';
import { BookingInventoryComponent } from './booking-inventory/booking-inventory.component';
import { InventoryComponent } from './inventory/inventory.component';
import { TransitInventoryComponent } from './transit-inventory/transit-inventory.component';

const routes: Routes = [
  {
    path: '',
    component: InventoryComponent,
  },
  {
    path: 'delivery-inventory',
    component: DeliveryInventoryComponent,
  },
  {
    path:'transit-inventory',
    component:TransitInventoryComponent
  },
  {
    path: 'booking-inventory',
    component: BookingInventoryComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryRoutingModule { }
