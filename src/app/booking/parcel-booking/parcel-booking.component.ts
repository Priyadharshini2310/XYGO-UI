import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import {
  FormControl,
  FormGroup,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { DepartmentsService } from "src/app/core/service/admin/departments.service";
import { BookingService } from "src/app/core/service/Booking/booking.service";

@Component({
  selector: "app-parcel-booking",
  templateUrl: "./parcel-booking.component.html",
  styleUrls: ["./parcel-booking.component.sass"],
})
export class ParcelBookingComponent implements OnInit {
  breadscrums = [
    {
      title: "Booking",
      items: [],
      active: "Parcel",
    },
  ];

  bookingForm: UntypedFormGroup;
  lrForm: UntypedFormGroup;
  error = true;
  hidePaytype = true;
  hideBilling = true;
  disable = true;
  btnHide = true;
  currentDate: string;
  generatedNumber:number;
  locations:any;
  payTypes: any;
  fromLocations: any;
  toLocations: any;
  sections: string[] = ["With Bill", "Without Bill"];
  Charges: string[] = ["Paid", "To Paid", "Free Service"];
  setFreightCharge: number;
  setLoadingCharge: number;
  setFuelCharge: number;
  setTotal: number;

  constructor(
    private fb: UntypedFormBuilder,
    private departmentService: DepartmentsService,
    private bookingService: BookingService,
    public datepipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.getDatas();

    this.bookingForm = this.fb.group({
      // id: [],
      fromLocation: ["", [Validators.required]],
      toLocation: ["", [Validators.required]],
      from_phone: ["", [Validators.required]],
      fromName: ["", [Validators.required]],
      item_count: ["", [Validators.required]],
      weight: ["", [Validators.required]],
      freight_status: ["", [Validators.required]],
      freightvalue: ["", [Validators.required]],
      loadingchargespay: ["", [Validators.required]],
      loadingcharges: ["", [Validators.required]],
      doorpickchargespay: ["", [Validators.required]],
      doorpickcharges: ["", [Validators.required]],
      discount: [""],
      total: ["", [Validators.required]],
      comments: [""],
      refund: [""],
      selectPaymentType: [""],
      paymentType: [""],
      bookedOn: ["", [Validators.required]],
      to_phone: ["", [Validators.required]],
      toName: ["", [Validators.required]],
      remarks: ["", [Validators.required]],
      fromValue: ["", [Validators.required]],
      invNo: [""],
      billValue: [""],
      eWayBill: [""],
      bookedBy: ["", [Validators.required]],
      paid: ["", [Validators.required]],
      topay: ["", [Validators.required]],
      lrNumber: ["", [Validators.required]],
    });

    this.lrForm = this.fb.group({
      lrNumber: ["", [Validators.required]],
    });

    this.currentDate = this.datepipe.transform(new Date(), "MM-dd-yyyy");
    this.generatedNumber =  Math.floor(1000 * Math.random());
    this.bookingForm.controls["bookedOn"].setValue(this.currentDate);
  }

  getDatas() {
    // get Location
    this.departmentService.getLocations().subscribe((response) => {
      console.log(response);
      if (response.message === "Success") {
        this.locations = response.data;
      }
    });

    // get Pay Type
    this.departmentService.getPaymentType().subscribe((response) => {
      console.log(response);
      if (response.message === "Success") {
        this.payTypes = response.data;
      }
    });
  }

  onSelectFromLocation(data: any) {
    this.bookingForm.controls["fromLocation"].setValue(data.id);
    console.log(this.bookingForm.value);
    let lr = data.id+'-'+this.bookingForm.value.toLocation+'/'+this.currentDate+'/'+this.generatedNumber
    this.lrForm.controls["lrNumber"].setValue(lr);
    this.bookingForm.controls["lrNumber"].setValue(lr);
    this.getCharges();
  }

  onSelectToLocation(data: any) {
    this.bookingForm.controls["toLocation"].setValue(data.id);
    console.log(this.bookingForm.value);
    let lr = this.bookingForm.value.fromLocation+'-'+data.id+'/'+this.currentDate+'/'+this.generatedNumber
    this.lrForm.controls["lrNumber"].setValue(lr);
    this.bookingForm.controls["lrNumber"].setValue(lr);
    this.getCharges();
  }

  getCharges(){
      let fromLoc = this.bookingForm.value.fromLocation;
      let toLoc = this.bookingForm.value.toLocation;
    if(fromLoc && toLoc){
       this.bookingService.getCharges(fromLoc, toLoc).subscribe((response)=>{
        console.log(response);
    this.setFreightCharge = Number(response.data[0].freight)
    this.setLoadingCharge = Number(response.data[0].loading)
    this.setFuelCharge = Number(response.data[0].fuel)
    this.setTotal = this.setFreightCharge + this.setLoadingCharge + this.setFuelCharge
       })
    }
  }

  getDataByPhoneNo(data: number) {
    const number = Object.keys(data).length;
    if (number === 10) {
      console.log(data);
    }
  }

  onChangeNoItems(data: number) {
    console.log(data);
  }

  onSelectFrieghtCharge(data: string) {
    console.log(data);
    if (data === "Free Service") {
      this.hidePaytype = true;
      this.bookingForm.controls["freightvalue"].setValue(0);
      this.bookingForm.controls["loadingcharges"].setValue(0);
      this.bookingForm.controls["doorpickcharges"].setValue(0);
      this.bookingForm.controls["total"].setValue(0);
      this.bookingForm.controls["paid"].setValue(0);
      this.bookingForm.controls["topay"].setValue(0);
      console.log(this.bookingForm.value);
    } else {
      if( data === "Paid"){
        this.hidePaytype = false;
        this.bookingForm.controls["paid"].setValue(this.setTotal);
        this.bookingForm.controls["topay"].setValue(0);
      } else {
        this.hidePaytype = true;
        this.bookingForm.controls["paid"].setValue(0);
        this.bookingForm.controls["topay"].setValue(this.setTotal);
      }
      this.bookingForm.controls["loadingchargespay"].setValue(data);
      this.bookingForm.controls["doorpickchargespay"].setValue(data);
      console.log(this.bookingForm.value);
      this.bookingForm.controls["freightvalue"].setValue(this.setFreightCharge);
      this.bookingForm.controls["loadingcharges"].setValue(this.setLoadingCharge);
      this.bookingForm.controls["doorpickcharges"].setValue(this.setFuelCharge);
      this.bookingForm.controls["total"].setValue(this.setTotal);
    }
  }

  onSelectPaymentType(data: any) {
    console.log(data);
    if (data.paymentType != "Cash") {
      this.disable = true;
      this.bookingForm.controls["paymentType"].setValue(this.setTotal);
    } else {
      this.disable = false;
    }
  }

  onChangePayType(data: number) {
    console.log(data);
    let changeAmount = 0;
    if (data < this.setTotal) {
      this.bookingForm.controls["refund"].setValue(null);
      this.error = false;
    } else {
      changeAmount = data - this.setTotal;
      this.bookingForm.controls["refund"].setValue(changeAmount);
      this.error = true;
    }
  }

  billing(data:string){
      if(data === "With Bill"){
this.hideBilling = false;
      } else{
this.hideBilling = true;
      }
  }

  searchLR(data: any) {
    console.log("--" + data.value.lrNumber);
    console.log("-----.." + this.lrForm.value.lrNumber);
  }

  submit() {
  }
  confirmAdd(){
    console.log(this.bookingForm.value);
    this.bookingService.postBooking(this.bookingForm.value).subscribe((response)=>{
      console.log(response);
     })
  }
}
