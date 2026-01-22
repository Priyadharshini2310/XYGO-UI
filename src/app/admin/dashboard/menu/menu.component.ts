import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.sass']
})
export class MenuComponent implements OnInit {

  breadscrums = [
    {
      title: 'Dashboad',
      items: [],
      active: 'Menus',
    },
  ];

  parcelManagement=[
    {menu:'BOOKING', icon:'fas fa-cart-plus float-start', routePath:'/booking/parcel-booking'},
    {menu:'OUTGOING PARCELS', icon:'fas fa-business-time float-start', routePath:'/booking/outgoing-parcel'},
    {menu:'INCOMING PARCELS', icon:'fas fa-business-time float-start', routePath:'/booking/incoming-parcels'},
    {menu:'INVENTORY', icon:'fas fa-chart-line float-start', routePath:'/booking/inventory'},
    {menu:'DELIVERY', icon:'fas fa-dollar-sign float-start', routePath:'/booking/delivery'},
  ]

  adminManagement=[

    {menu:'LOCATION', icon:'fas fa-cart-plus float-start', routePath:'/admin/departments/location'},
    {menu:'PAY TYPE', icon:'fas fa-business-time float-start', routePath:'/admin/departments/pay-type'},
    {menu:'VEHICLE DETAILS', icon:'fas fa-chart-line float-start', routePath:'/admin/departments/vehicle-details'},
    {menu:'MANAGE USER', icon:'fas fa-dollar-sign float-start', routePath:'/admin/departments/manage-user'},
    {menu:'MANAGE CUSTOMERS', icon:'fas fa-cart-plus float-start', routePath:'/admin/departments/manage-customers'},
    {menu:'ADD DELIVERY DISCOUNT', icon:'fas fa-business-time float-start', routePath:'/admin/departments/add-delivery-discount'},
    {menu:'MANAGE DRIVER', icon:'fas fa-chart-line float-start', routePath:'/admin/departments/manage-driver'},
    {menu:'MASS UPLOAD', icon:'fas fa-dollar-sign float-start', routePath:'/admin/departments/mass-upload'},
    {menu:'OGPL SETTLEMENT', icon:'fas fa-cart-plus float-start', routePath:'/admin/departments/ogpl-settelment'},
    {menu:'CONNECTION POINT', icon:'fas fa-cart-plus float-start', routePath:'/admin/departments/connection-point'},
    {menu:'MANAGE LOAD INCHARGE', icon:'fas fa-business-time float-start', routePath:'/admin/departments/manage-loadincharge'},
    {menu:'MANAGE BOOKED USER', icon:'fas fa-chart-line float-start', routePath:'/admin/departments/manage-bookeduser'},
    {menu:'MANAGE CHARGES', icon:'fas fa-dollar-sign float-start', routePath:'/admin/departments/manage-charges'},
    {menu:'USER LOGIN REPORT', icon:'fas fa-business-time float-start', routePath:'/admin/departments/user-login-report'},
    {menu:'EXPENSE', icon:'fas fa-chart-line float-start', routePath:'/admin/departments/expense'},
    {menu:'EXPENSE CATEGORY', icon:'fas fa-dollar-sign float-start', routePath:'/admin/departments/expense-category'},
    {menu:'EXPENSE SUBCATEGORY', icon:'fas fa-chart-line float-start', routePath:'/admin/departments/expense-subcategory'},
  ]

  reportManagement=[
    {menu:'USER BOOKED REPORT', icon:'fas fa-cart-plus float-start', routePath:'/report/user-booked-reports'},
    {menu:'USER DELIVERY REPORT', icon:'fas fa-business-time float-start', routePath:'/report/user-delivery-reports'},
    {menu:'USER OGPL REPORT', icon:'fas fa-chart-line float-start', routePath:'/report/user-ogpl-reports'},
    {menu:'BOOKING REPORT', icon:'fas fa-dollar-sign float-start', routePath:'/report/booking-reports'},
    {menu:'OGPL', icon:'fas fa-cart-plus float-start', routePath:'/report/ogpl'},
    {menu:'OGPL CONSOLIDATED', icon:'fas fa-business-time float-start', routePath:'/report/ogpl-consolidated'},
    {menu:'DELIVERY REPORT', icon:'fas fa-chart-line float-start', routePath:'/report/delivery-report'},
    {menu:'UNDELIVERED REPORT', icon:'fas fa-cart-plus float-start', routePath:'/report/undelivered-report'},
    {menu:'OGPL SETTLEMENT REPORT', icon:'fas fa-cart-plus float-start', routePath:'/report/ogpl-settelment-report'},
    {menu:'LOAD PENDING REPORT', icon:'fas fa-business-time float-start', routePath:'/report/loadpending-report'},
    {menu:'BOOKING SUMMARY REPORT(with and without connection)', icon:'fas fa-chart-line float-start', routePath:'/report/booking-summary-report'},
    {menu:'USER SUMMARY BOOKED REPORT', icon:'fas fa-dollar-sign float-start', routePath:'/report/user-summary-booked-report'},
    {menu:'BOOKED TALLY REPORT', icon:'fas fa-business-time float-start', routePath:'/report/booked-tally-report'},
    {menu:'OGPL TALLY REPORT', icon:'fas fa-chart-line float-start', routePath:'/report/ogpl-tally-report'},
    {menu:'DELIVERY TALLY REPORT', icon:'fas fa-dollar-sign float-start', routePath:'/report/delivery-tally-report'},
  ]

  constructor() {}

  ngOnInit() {
  }

}
