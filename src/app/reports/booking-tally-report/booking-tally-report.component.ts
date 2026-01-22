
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
  selector: 'app-booking-tally-report',
  templateUrl: './booking-tally-report.component.html',
  styleUrls: ['./booking-tally-report.component.sass']
})
export class BookingTallyReportComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Report',
      items: [],
      active: 'Booking Tally Report',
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

    'fromLocation',
    'fromLocationCode',
    'toLocation',
    'toLocationCode',
    'bookedBy',
    'bookedOn',
    'gtotqty',
    'gtotfretp',
    'gtotfretpa',
    'gtotloadtp',
    'gtotloadtpa',
    'gtotfueltp',
    'gtotfueltpa',
    'gto'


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



    })

  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_Booking Tally Summary_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Booking Tally Summary",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles:{fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [

        { header:'FromLocation',dataKey:'fromLocation'},
        { header:'FromLocationCode',dataKey:'fromLocationCode'},
        { header:'ToLocation',dataKey:'toLocation' },
        { header:'ToLocationCode',dataKey:'toLocationCode'},
        { header:'BookedBy',dataKey:'bookedBy' },
        { header:'BookedOn',dataKey:'bookedOn' },
        { header:'GTOTQTY',dataKey:'gtotqty' },
        { header:'GTOTFRETP',dataKey:'gtotfretp' },
        { header:'GTOTFRETPA',dataKey:'gtotfretpa' },
        { header:'GTOTLOADTP',dataKey:'gtotloadtp' },
        { header:'GTOTLOADTPA',dataKey:'gtotloadtpa' },
        { header:'GTOTFUELTP',dataKey:'gtotfueltp' },
        { header:'GTOTFUELTPA',dataKey:'gtotfueltpa' },


      ],
    })
    doc.save( "XBooking Tally Summary_"+currentDateTime,)
  }
  applyFilter(data:Event, column:string){
    console.log(data , column)
    let filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.filterColumn = column;
   }
  public loadData() {

    this.loading= true;

    this.data =tableData;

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
          let searchStr = data.toLocation.toLowerCase();
          switch(this.filterColumn){
            case "fromLocation":
              searchStr = data.fromLocation.toLowerCase();
              break;
              case "fromLocationCode":
                searchStr = data.fromLocationCode.toLowerCase();
                break;
                case "toLocation":
                  searchStr = data.toLocation.toString().toLowerCase();
                  break;
                  case "toLocationCode":
                    searchStr = data.toLocationCode.toLowerCase();
                    break;
                    case "bookedBy":
                      searchStr = data.bookedBy.toString().toLowerCase();
                      break;
                      case "bookedOn":
                        searchStr = data.bookedOn.toLowerCase();
                        break;
                        case "gtotqty":
                          searchStr = data.gtotqty.toLowerCase();
                          break;
                          case "gtotfretp":
                            searchStr = data.gtotfretp.toString().toLowerCase();
                            break;
                            case "gtotfretpa":
                              searchStr = data.gtotfretpa.toLowerCase();
                              break;
                              case "gtotloadtp":
                                searchStr = data.gtotloadtp.toString().toLowerCase();
                                break;
                                case "gtotloadtpa":
                                  searchStr = data.gtotloadtpa.toString().toLowerCase();
                                  break;
                                  case "gtotfueltp":
                                    searchStr = data.gtotfueltp.toLowerCase();
                                    break;
                                    case "gtotfueltpa":
                                      searchStr = data.gtotfueltpa.toString().toLowerCase();
                                      break;
                                      case "gto":
                                        searchStr = data.gto.toLowerCase();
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

        case 'fromLocation':
          [propertyA, propertyB] = [a.fromLocation, b.fromLocation];
          break;
          case 'fromLocationCode':
          [propertyA, propertyB] = [a.fromLocationCode, b.fromLocationCode];
          break;
          case 'toLocation':
            [propertyA, propertyB] = [a.toLocation, b.toLocation];
            break;
            case 'toLocationCode':
              [propertyA, propertyB] = [a.toLocationCode, b.toLocationCode];
              break;
              case 'bookedBy':
                [propertyA, propertyB] = [a.bookedBy, b.bookedBy];
                break;
                case 'bookedOn':
                  [propertyA, propertyB] = [a.bookedOn, b.bookedOn];
                  break;
                  case 'gtotqty':
                    [propertyA, propertyB] = [a.gtotqty, b.gtotqty];
                    break;
                    case 'gtotfretp':
                      [propertyA, propertyB] = [a.gtotfretp, b.gtotfretp];
                      break;
                      case 'gtotfretpa':
                        [propertyA, propertyB] = [a.gtotfretpa, b.gtotfretpa];
                        break;
                        case 'gtotloadtp':
                          [propertyA, propertyB] = [a.gtotloadtp, b.gtotloadtp];
                          break;
                          case 'gtotloadtpa':
                            [propertyA, propertyB] = [a.gtotloadtpa, b.gtotloadtpa];
                            break;
                            case 'gtotfueltp':
                            [propertyA, propertyB] = [a.gtotfueltp, b.gtotfueltp];
                            break;
                            case 'gtotfueltpa':
                              [propertyA, propertyB] = [a.gtotfueltpa, b.gtotfueltpa];
                              break;
                              case 'gto':
                                [propertyA, propertyB] = [a.gto, b.gto];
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

    "fromLocation":"mtp",
    "fromLocationCode":"45678",
    "toLocation":"cbe",
    "toLocationCode":"678",
    "bookedBy":"n",
    "bookedOn":"k",
    "gtotqty":"",
    "gtotfretp":"",
    "gtotfretpa":"",
    "gtotloadtp":"",
    "gtotloadtpa":"",
    "gtotfueltp":"",
    "gtotfueltpa":"",
    "gto":""

  },

  {

    "fromLocation":"kct",
    "fromLocationCode":"15678",
    "toLocation":"ero",
    "toLocationCode":"978",
    "bookedBy":"kk",
    "bookedOn":"12/10/22",
    "gtotqty":"",
    "gtotfretp":"",
    "gtotfretpa":"",
    "gtotloadtp":"",
    "gtotloadtpa":"",
    "gtotfueltp":"",
    "gtotfueltpa":"",
    "gto":""

  },

]






