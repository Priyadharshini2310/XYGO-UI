import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { VehicleService } from 'src/app/core/service/Vehicle/vehicle.service';

@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.sass']
})
export class DeleteDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public vehicleService:VehicleService

  ) {}
  onNoClick(): void {
    this.dialogRef.close();
  }
  confirmDelete(): void {
    console.log(this.data);
    switch(this.data.formRole) {

      case "addRoute": {
        this.vehicleService.deleteRoute(this.data.row.id).subscribe((response)=>{
          console.log(response);
              })
         break;
            }
         case "vehicleManagement":{
          this.vehicleService.deleteVehicleManagement(this.data.row.id).subscribe((response)=>{
console.log(response)
                      })
                      break;
                    }
         }
      }
      default: {
         //statements;
         break;
      }
    }
  

