import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
@Component({
  selector: 'app-add-delivery-discount',
  templateUrl: './add-delivery-discount.component.html',
  styleUrls: ['./add-delivery-discount.component.sass']
})
export class AddDeliveryDiscountComponent implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'Add Delivery Discount',
    },
  ];

  deliveryForm: FormGroup;
  lrForm:any;
  seactions: string[] = ["Hold", "Delivered","Printed"];

  constructor(
    private fb: UntypedFormBuilder,
  ) { }

  ngOnInit(): void {

    this.lrForm = new FormGroup({
      lrNumber: new FormControl()
  });

    this.deliveryForm = this.fb.group({
      id: [],
      typelrno:["",Validators.required],
      ogpl:["",Validators.required],
      from:["",Validators.required],
      to:["",Validators.required],
      cash:["",Validators.required],
      numberofitems:["",Validators.required],
      vechileno:["",Validators.required],
      status:[{value: 'delivered', disabled:true}],
      deliverydate:["",Validators.required],
      paid:["",Validators.required],
      topay:["",Validators.required],
      bookingdiscount:["",Validators.required],
      deliveredby:["",Validators.required],
      unloadingcharges:["",Validators.required],
      doordeliverycharges:["",Validators.required],
      demurrage:["",Validators.required],
      deliverydiscount:["",Validators.required],
      total: ["",Validators.required],
      refund:["",Validators.required],
      fromPhoneNo: ["", [Validators.required]],
      fromName: ["", [Validators.required]],
      toPhoneNumber: ["", [Validators.required]],
      toName: ["", [Validators.required]],
      eWayBill: ["", [Validators.required]],
    });
  }

  searchLR(data:any){
    console.log("--"+data.value.lrNumber)
    console.log("-----.."+this.lrForm.value.lrNumber)
  }

  status(data:any){
    console.log(data);
  }

}
