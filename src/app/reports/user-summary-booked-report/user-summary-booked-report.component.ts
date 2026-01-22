import{ DataSource, SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { ExportType, MatTableExporterDirective } from 'mat-table-exporter';
import { BehaviorSubject, fromEvent, map, merge, Observable } from 'rxjs';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';

@Component({
  selector: 'app-user-summary-booked-report',
  templateUrl: './user-summary-booked-report.component.html',
  styleUrls: ['./user-summary-booked-report.component.sass']
})
export class UserSummaryBookedReportComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'User Summary Booked Report',
    },
  ];


  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild(MatTableExporterDirective, { static: true }) exporter: MatTableExporterDirective;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('table') tableData!: ElementRef;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };
  displayedColumns = [
    'bookedUser',
    'from',
    'to',
    'totalLr',
    'totalItemCount',
    'frightValue',
    'loadingCharges',
    'fuelCharges',
    'bookingDiscount',
    'paid',
    'toPay',
    'totalAmount'


 ,];

  exampleDatabase: DepartmentsService  | null;
  dataSource: ExampleDataSource | null;
  selection = new SelectionModel<any>(true, []);
  rows = [];
  loading= false;
  data = [];
  filteredData = [];
  selectedOption: string;
  id: number;
  subs: any;
  userSummaryBookedForm:FormGroup;


  constructor(
    public httpClient: HttpClient,
   public departmentService: DepartmentsService,
    public datepipe : DatePipe,
    public fb:FormBuilder
  ) {
    super();
  }

  ngOnInit(): void {
    // this.departmentService.getPayType();
    this.loadData();
    this.userSummaryBookedForm= this.fb.group({
      fromLocation:["",[Validators.required]],
      fromDate: ["", [Validators.required]],
      toDate:["",[Validators.required]],
      bookedBy:["",[Validators.required]]


    })

  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_UserSummaryBooked_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Booked Summary Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles:{fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [
        { header:'Booked User',dataKey:'bookedUser' },
        { header:'From',dataKey:'from'},
        { header:'To',dataKey:'to'},
        { header:'Total LR',dataKey:'totalLr' },
        { header:'Total Item Count',dataKey:'totalItemCount'},
        { header:'Fright Value',dataKey:'frightValue' },
        { header:'loading Charges',dataKey:'loadingCharges' },
        { header:'Fuel Charges',dataKey:'fuelCharges' },
        { header:'Booking Discount',dataKey:'bookingDiscount' },
        { header:'Paid',dataKey:'paid' },
        { header:'ToPay',dataKey:'toPay' },
        { header:'Total Amount',dataKey:'totalAmount' },

      ],
    })
    doc.save( "XXYGO_UserSummaryBooked_"+currentDateTime,)
  }
  applyFilter(data:Event, column:string){
    console.log(data , column)
    let filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.filterColumn = column;
   }
  public loadData() {

    this.loading= true;

    this.data= tableData
      this.dataSource = new ExampleDataSource(
        this.data,
        this.paginator,
        this.sort
      );
      // this.dataSource.paginator = this.paginator
      this.subs.sink = fromEvent(this.filter.nativeElement, 'keyup').subscribe(
        () => {
         this.loading=false;

          if (!this.dataSource) {
            return;
          }
          this.dataSource.filter = this.filter.nativeElement.value;
        }
      );

    }

    removeSelectedRows() {
      const totalSelect = this.selection.selected.length;
      this.selection.selected.forEach((item) => {

        this.selection = new SelectionModel<any>(true, []);
      });
      this.loadData();
      this.refreshTable();
    }

    private refreshTable() {
      this.paginator._changePageSize(this.paginator.pageSize);
    }


}

export class ExampleDataSource extends DataSource<any> {

  filterChange = new BehaviorSubject('');
  get filter(): string {
    return this.filterChange.value;
  }
  set filter(filter: string) {
    this.filterChange.next(filter);
  }
  filterColumn:string;
  filteredData: any[] = [];
  renderedData: any[] = [];
  constructor(
    public exampleDatabase: any[]= [],
    public paginator: MatPaginator,
    public _sort: MatSort
  ) {
    super();
    // Reset to the first page when the user changes the filter.
    this.filterChange.subscribe(() => (this.paginator.pageIndex = 0));
  }
  /** Connect function called by the table to retrieve one stream containing the data to render. */
  connect(): Observable<any[]> {
    // Listen for any changes in the base data, sorting, filtering, or pagination
    const displayDataChanges = [
      this.exampleDatabase,
      this._sort.sortChange,
      this.filterChange,
      this.paginator.page,
    ];
    return merge(...displayDataChanges).pipe(
      map(() => {
        // Filter data
        this.filteredData = this.exampleDatabase.slice().filter((data: any) => {
          let searchStr = data.totalLr.toLowerCase();
          switch(this.filterColumn){
            case "bookedUser":
              searchStr = data.bookedUser.toLowerCase();
              break;
              case "from":
                searchStr = data.from.toLowerCase();
                break;
                case "to":
                  searchStr = data.to.toString().toLowerCase();
                  break;
                  case "totalLr":
                    searchStr = data.totalLr.toLowerCase();
                    break;
                    case "totalItemCount":
                      searchStr = data.totalItemCount.toString().toLowerCase();
                      break;
                      case "frightValue":
                        searchStr = data.frightValue.toLowerCase();
                        break;
                        case "loadingCharges":
                          searchStr = data.loadingCharges.toLowerCase();
                          break;
                          case "fuelCharges":
                            searchStr = data.fuelCharges.toString().toLowerCase();
                            break;
                            case "bookingDiscount":
                              searchStr = data.bookingDiscount.toLowerCase();
                              break;
                              case "paid":
                                searchStr = data.paid.toString().toLowerCase();
                                break;
                                case "toPay":
                              searchStr = data.toPay.toLowerCase();
                              break;
                              case "totalAmount":
                                searchStr = data.totalAmount.toString().toLowerCase();
                                break;
          }
          return searchStr.indexOf(this.filter.toLowerCase()) !== -1;
        });
        // Sort filtered data
        const sortedData = this.sortData(this.filteredData.slice());
        // Grab the page's slice of the filtered sorted data.
        const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
        this.renderedData = sortedData.splice(
          startIndex,
          this.paginator.pageSize
        );
        return this.renderedData;
      })
    );
  }
  disconnect() {}
  /** Returns a sorted copy of the database data. */
  sortData(data: any[]): any[] {
    if (!this._sort.active || this._sort.direction === '') {
      return data;
    }
    return data.sort((a, b) => {
      let propertyA: number | string = '';
      let propertyB: number | string = '';
      switch (this._sort.active) {

        case 'bookedUser':
          [propertyA, propertyB] = [a.bookedUser, b.bookedUser];
          break;
          case 'from':
          [propertyA, propertyB] = [a.from, b.from];
          break;
          case 'to':
            [propertyA, propertyB] = [a.to, b.to];
            break;
            case 'totalLr':
              [propertyA, propertyB] = [a.totalLr, b.totalLr];
              break;
              case 'totalItemCount':
                [propertyA, propertyB] = [a.totalItemCount, b.totalItemCount];
                break;
                case 'frightValue':
                  [propertyA, propertyB] = [a.frightValue, b.frightValue];
                  break;
                  case 'loadingCharges':
                    [propertyA, propertyB] = [a.loadingCharges, b.loadingCharges];
                    break;
                    case 'fuelCharges':
                      [propertyA, propertyB] = [a.fuelCharges, b.fuelCharges];
                      break;
                      case 'bookingDiscount':
                        [propertyA, propertyB] = [a.bookingDiscount, b.bookingDiscount];
                        break;
                        case 'paid':
                          [propertyA, propertyB] = [a.paid, b.paid];
                          break;
                          case 'toPay':
                            [propertyA, propertyB] = [a.toPay, b.toPay];
                            break;
                            case 'totalAmount':
                              [propertyA, propertyB] = [a.totalAmount, b.totalAmount];
                              break;
      }
      const valueA = isNaN(+propertyA) ? propertyA : +propertyA;
      const valueB = isNaN(+propertyB) ? propertyB : +propertyB;
      return (
        (valueA < valueB ? -1 : 1) * (this._sort.direction === 'asc' ? 1 : -1)
      );
    });
  }
}

const tableData = [
  {
    'bookedUser':"varun",
    'from':"gopi",
    'to':"mtp",
    'totalLr':"12",
    'totalItemCount':"120",
    'frightValue':"100",
    'loadingCharges':"200",
    'fuelCharges':"100",
    'bookingDiscount':"20",
    'paid':"500",
    'toPay':"1000",
    'totalAmount':"1500"
  },

  {
    'bookedUser':"raghu",
    'from':"kothagiri",
    'to':"cbe",
    'totalLr':"10",
    'totalItemCount':"150",
    'frightValue':"200",
    'loadingCharges':"300",
    'fuelCharges':"200",
    'bookingDiscount':"40",
    'paid':"100",
    'toPay':"2000",
    'totalAmount':"2100"
  },



]



