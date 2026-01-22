import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportsRoutingModule } from './reports-routing.module';
import { UserBookedReportComponent } from './user-booked-report/user-booked-report.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { OgplConsolidatedComponent } from './ogpl-consolidated/ogpl-consolidated.component';
import { DeliveryReportComponent } from './delivery-report/delivery-report.component';
import { UndeliveredReportComponent } from './undelivered-report/undelivered-report.component';
import { OgplSettelmentReportComponent } from './ogpl-settelment-report/ogpl-settelment-report.component';
import { LoadpendingReportComponent } from './loadpending-report/loadpending-report.component';
import { MatCardModule } from '@angular/material/card';
import { MatSortModule } from '@angular/material/sort';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTableExporterModule } from 'mat-table-exporter';
import { ColorPickerModule } from 'ngx-color-picker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import {MatTabsModule} from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgxMaskModule } from 'ngx-mask';
import { MatRadioModule } from '@angular/material/radio';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { UserSummaryBookedReportComponent } from './user-summary-booked-report/user-summary-booked-report.component';
import { BookingSummaryReportComponent } from './booking-summary-report/booking-summary-report.component';
import { ComponentsModule } from '../shared/components/components.module';
import { UserDeliveryReportComponent } from './user-delivery-report/user-delivery-report.component';
import { BookingReportComponent } from './booking-report/booking-report.component';
import { OgplComponent } from './ogpl/ogpl.component';
import { UserOgplReportComponent } from './user-ogpl-report/user-ogpl-report.component';
import { BookingTallyReportComponent } from './booking-tally-report/booking-tally-report.component';
import { OGplTallyReportComponent } from './ogpl-tally-report/ogpl-tally-report.component';
import { DeliveryTallyReportComponent } from './delivery-tally-report/delivery-tally-report.component';
@NgModule({
  declarations: [
    UserBookedReportComponent,
    UserDeliveryReportComponent,
    BookingReportComponent,
    UserOgplReportComponent,
    OgplComponent,
    OgplConsolidatedComponent,
    DeliveryReportComponent,
    UndeliveredReportComponent,
    OgplSettelmentReportComponent,
    LoadpendingReportComponent,
    UserSummaryBookedReportComponent,
    BookingSummaryReportComponent,
    BookingTallyReportComponent,
    OGplTallyReportComponent,
    DeliveryTallyReportComponent
  ],
  imports: [
    CommonModule,
    ReportsRoutingModule,
    ComponentsModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatSortModule,
    MatToolbarModule,
    MatCardModule,
    MatSelectModule,
    MatTooltipModule,
    MatTableExporterModule,
    MatProgressSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatSelectModule,
    MatSortModule,
    MatToolbarModule,
    MatTooltipModule,
    NgxMaskModule,
    ColorPickerModule,
    NgxDatatableModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTableExporterModule,
    SharedModule,
    NgxMaskModule,
    MatRadioModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatDatepickerModule,
    MatButtonModule,
    MatInputModule,
    MatCheckboxModule,

  ]
})
export class ReportsModule { }
