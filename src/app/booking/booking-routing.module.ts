import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OutgoingParcelComponent } from './outgoing-parcel/outgoing-parcel.component';
import { DeliveryComponent } from './delivery/delivery.component';
import { ParcelBookingComponent } from './parcel-booking/parcel-booking.component';
import { IncomingParcelsComponent } from './incoming-parcels/incoming-parcels.component';



const routes: Routes = [
  {
    path: 'inventory',
    loadChildren: () =>
      import('./inventory/inventory.module').then((m) => m.InventoryModule),
  },
  {
    path: 'parcel-booking', component: ParcelBookingComponent
  },
   {
    path: 'incoming-parcels',component:IncomingParcelsComponent
  },
  {
    path: 'delivery',
    component: DeliveryComponent,
  },
  {
    path: 'outgoing-parcel',
    component: OutgoingParcelComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookingRoutingModule { }
