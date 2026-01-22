import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatSortModule } from '@angular/material/sort';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTableExporterModule } from 'mat-table-exporter';
import { ColorPickerModule } from 'ngx-color-picker';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import {MatTabsModule} from '@angular/material/tabs';
import { DepartmentsRoutingModule } from './departments-routing.module';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ComponentsModule } from './../../shared/components/components.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { ManagerUserComponent } from './manager-user/manager-user.component';
import { LocationComponent } from './location/location.component';
import { PaytypeComponent } from './paytype/paytype.component';
import { NgxMaskModule } from 'ngx-mask';
import { ManageCustomersComponent } from './manage-customers/manage-customers.component';
import { AddDeliveryDiscountComponent } from './add-delivery-discount/add-delivery-discount.component';
import { MatRadioModule } from '@angular/material/radio';
import { DeleteDialogComponent } from './dialog/delete/delete.component';
import { FormDialogComponent } from './dialog/form-dialog/form-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ManageChargesComponent } from './manage-charges/manage-charges.component';
import { UserLoginReportComponent } from './user-login-report/user-login-report.component';
import { ExpenseComponent } from './expense/expense.component';

import { ExpenseCategoryComponent } from './expense-category/expense-category.component';
import { ExpenseSubcategoryComponent } from './expense-subcategory/expense-subcategory.component';
import { ManageDriverComponent } from './manage-driver/manage-driver.component';
import { OgplSettelmentComponent } from './ogpl-settelment/ogpl-settelment.component';
import { ConnectionPointComponent } from './connection-point/connection-point.component';
import { ManageLoadinchargeComponent } from './manage-loadincharge/manage-loadincharge.component';
import { ManageBookeduserComponent } from './manage-bookeduser/manage-bookeduser.component';
import { MassUploadComponent } from './mass-upload/mass-upload.component';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  declarations: [
    VehicleDetailsComponent,
    ManagerUserComponent,
    LocationComponent,
    PaytypeComponent,
    ManageCustomersComponent,
    AddDeliveryDiscountComponent,
    DeleteDialogComponent,
    FormDialogComponent,
    ManageChargesComponent,
    UserLoginReportComponent,
    ExpenseComponent,
    ExpenseCategoryComponent,
    ExpenseSubcategoryComponent,
    ManageDriverComponent,
    OgplSettelmentComponent,
    ConnectionPointComponent,
    ManageLoadinchargeComponent,
    ManageBookeduserComponent,
    MassUploadComponent
  ],
  imports: [
    CommonModule,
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
    DepartmentsRoutingModule,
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
    ComponentsModule,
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
    MatButtonModule,
    ],
  providers: [],
})
export class DepartmentsModule {}
