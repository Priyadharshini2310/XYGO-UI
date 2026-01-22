import { DataSource, SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { ExportType, MatTableExporterDirective } from 'mat-table-exporter';
import { BehaviorSubject, fromEvent, map, merge, Observable } from 'rxjs';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
@Component({
  selector: 'app-booking-report',
  templateUrl: './booking-report.component.html',
  styleUrls: ['./booking-report.component.sass']
})

export class BookingReportComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Reports',
      items: [],
      active: 'Booking Report',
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
    'sno',
    'lrNumber',
    'fromLocation',
    'toLocation',
    'bookingDate',
    'fromName',
    'fromNumber',
    'toName',
    'toNumber',
    'noOfItems',

  ];
  filterColumn:string;
  exampleDatabase: DepartmentsService  | null;
  dataSource: ExampleDataSource | null;
  selection = new SelectionModel<any>(true, []);
  rows = [];
  loading= false;
  data = [];
  filteredData = [];
  edit: UntypedFormGroup;
  add: UntypedFormGroup;
  selectedOption: string;
  id: number;



  constructor(
    public httpClient: HttpClient,
    public dialog: MatDialog,
    public departmentService: DepartmentsService,
    public datepipe : DatePipe
  ) {
    super()
   }

  ngOnInit(): void {
    // this.departmentService.getPayType();
    this.loadData();
  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_BookingReport"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Booking Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: {fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [
        {header:'S.No',dataKey:'sno'},
        {header:'LR Number',dataKey:'lrNumber'},
        {header:'Item Count',dataKey:'fromLocation'},
        {header:'From',dataKey:'toLocation'},
        {header:'Booked Date',dataKey:'bookedDate'},
        {header:'From Name',dataKey:'fromName'},
        {header:'From Number',dataKey:'fromNumber'},
        {header:'To Name',dataKey:'toName'},
        {header:'To Number',dataKey:'toNumber'},
        {header:'No of Items',dataKey:'noOfItems'},

      ],
    })
    doc.save( "XYGO_UserBookedReport_"+currentDateTime,)
  }

  applyFilter(data:Event, column:string){
    console.log(data , column)
    let filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.filterColumn = column;
   }
  public loadData() {

    this.loading= true;

    this.data = tableData;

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
          let searchStr = data.lrNumber.toLowerCase();
          switch(this.filterColumn){
            case "sno":
              searchStr = data.sno.toLowerCase();
              break;
              case "lrNumber":
                searchStr = data.lrNumber.toLowerCase();
                break;
                case "fromLocation":
                  searchStr = data.fromLocation.toString().toLowerCase();
                  break;
                  case "toLocation":
                    searchStr = data.address.toLowerCase();
                    break;
                    case "bookingDate":
                      searchStr = data.bookingDate.toString().toLowerCase();
                      break;
                      case "fromName":
                        searchStr = data.fromName.toLowerCase();
                        break;
                        case "fromNumber":
                          searchStr = data.fromNumber.toLowerCase();
                          break;
                          case "toName":
                            searchStr = data.toName.toString().toLowerCase();
                            break;
                            case "toNumber":
                              searchStr = data.toNumber.toLowerCase();
                              break;
                              case "noOfItems":
                                searchStr = data.noOfItems.toString().toLowerCase();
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

        case 'sno':
          [propertyA, propertyB] = [a.sno, b.sno];
          break;
          case 'lrNumber':
          [propertyA, propertyB] = [a.lrNumber, b.lrNumber];
          break;
          case 'fromLocation':
            [propertyA, propertyB] = [a.fromLocation, b.fromLocation];
            break;
            case 'toLocation':
              [propertyA, propertyB] = [a.toLocation, b.toLocation];
              break;
              case 'bookingDate':
                [propertyA, propertyB] = [a.bookingDate, b.bookingDate];
                break;
                case 'fromName':
                  [propertyA, propertyB] = [a.fromName, b.fromName];
                  break;
                  case 'fromNumber':
                    [propertyA, propertyB] = [a.fromNumber, b.fromNumber];
                    break;
                    case 'toName':
                      [propertyA, propertyB] = [a.toName, b.toName];
                      break;
                      case 'toNumber':
                        [propertyA, propertyB] = [a.toNumber, b.toNumber];
                        break;
                        case 'noOfItems':
                          [propertyA, propertyB] = [a.noOfItems, b.noOfItems];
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
    'sno':"1",
    'lrNumber':"2",
    'fromName':"vel",
    'fromNumber':"1234222323",

  },
  {
    'sno':"1",
    'lrNumber':"2",

    'fromName':"vel",
    'fromNumber':"1234222323",

  },
  {
    'sno':"1",
    'lrNumber':"2",

    'fromName':"vel",
    'fromNumber':"1234222323",

  },
  {
    'sno':"8",
    'lrNumber':"33",

    'fromName':"gaja",
    'fromNumber':"1234444323",

  },
 ]
