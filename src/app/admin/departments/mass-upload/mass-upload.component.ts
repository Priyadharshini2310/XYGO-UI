import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mass-upload',
  templateUrl: './mass-upload.component.html',
  styleUrls: ['./mass-upload.component.sass']
})
export class MassUploadComponent implements OnInit {


  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: ' Mass Upload',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
