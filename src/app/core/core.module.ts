import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RightSidebarService } from './service/rightsidebar.service';
import { AuthGuard } from './guard/auth.guard';
import { AuthService } from './service/auth.service';
import { VerificationService } from './service/verification.service';
import { DynamicScriptLoaderService } from './service/dynamic-script-loader.service';
import { DirectionService } from './service/direction.service';
import { throwIfAlreadyLoaded } from './guard/module-import.guard';
import {EncrDecrService} from './Encript_Decript/encr-decr.service';
import {RoleService} from './service/role.service';
import {DepartmentsService} from './service/admin/departments.service';
import {BookingService} from './service/Booking/booking.service';
import { VehicleService } from './service/Vehicle/vehicle.service';


@NgModule({
  declarations: [],
  imports: [CommonModule],
  providers: [
    RightSidebarService,
    AuthGuard,
    AuthService,
    DynamicScriptLoaderService,
    DirectionService,
    EncrDecrService,
    VerificationService,
    RoleService,
    DepartmentsService,
    BookingService,
    VehicleService
  ],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    throwIfAlreadyLoaded(parentModule, 'CoreModule');
  }
}
