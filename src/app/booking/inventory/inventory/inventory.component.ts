import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.sass']
})
export class InventoryComponent implements OnInit {

  breadscrums = [
    {
      title: 'Booking',
      items: ['Inventory'],
      active: '',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
