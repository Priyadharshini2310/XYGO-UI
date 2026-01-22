import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserBookedReportComponent } from './user-booked-report/user-booked-report.component';
import { UserDeliveryReportComponent } from './user-delivery-report/user-delivery-report.component';
import { UserOgplReportComponent } from './user-ogpl-report/user-ogpl-report.component';
import { BookingReportComponent } from './booking-report/booking-report.component';
import { OgplComponent } from './ogpl/ogpl.component';
import { OutgoingParcelComponent } from '../booking/outgoing-parcel/outgoing-parcel.component';
import { DeliveryReportComponent } from './delivery-report/delivery-report.component';
import { LoadpendingReportComponent } from './loadpending-report/loadpending-report.component';
import { OgplConsolidatedComponent } from './ogpl-consolidated/ogpl-consolidated.component';
import { OgplSettelmentReportComponent } from './ogpl-settelment-report/ogpl-settelment-report.component';
import { UndeliveredReportComponent } from './undelivered-report/undelivered-report.component';
import { BookingSummaryReportComponent } from './booking-summary-report/booking-summary-report.component';
import { UserSummaryBookedReportComponent } from './user-summary-booked-report/user-summary-booked-report.component';
import { BookingTallyReportComponent } from './booking-tally-report/booking-tally-report.component';
import { DeliveryTallyReportComponent } from './delivery-tally-report/delivery-tally-report.component';
import { OGplTallyReportComponent } from './ogpl-tally-report/ogpl-tally-report.component';

const routes: Routes = [
  {
    path: 'user-booked-reports',
    component: UserBookedReportComponent,
  },
  {
    path: 'user-delivery-reports',
    component: UserDeliveryReportComponent,
  },
  {
    path: 'user-ogpl-reports',
    component: UserOgplReportComponent,
  },
  {
    path: 'booking-reports',
    component: BookingReportComponent,
  },
  {
    path: 'ogpl',
    component: OgplComponent,
  },
  {
    path:'delivery-report',
component:DeliveryReportComponent
},
{
  path:'loadpending-report',
component:LoadpendingReportComponent
},
{
  path:'ogpl-consolidated',
component:OgplConsolidatedComponent
},
{
  path:'ogpl-settelment-report',
component:OgplSettelmentReportComponent
},
{
  path:'undelivered-report',
component:UndeliveredReportComponent
},
{
  path:"user-summary-booked-report",
  component:UserSummaryBookedReportComponent

},
{
  path:"booking-summary-report",
  component:BookingSummaryReportComponent
},
{
  path:"booking-tally-report",
  component:BookingTallyReportComponent
},
{
  path:"delivery-tally-report",
  component:DeliveryTallyReportComponent
},
{
  path:"ogpl-tally-report",
  component:OGplTallyReportComponent
},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule { }
