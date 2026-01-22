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
  selector: 'app-ogpl-tally-report',
  templateUrl: './ogpl-tally-report.component.html',
  styleUrls: ['./ogpl-tally-report.component.sass']
})
export class OGplTallyReportComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Report',
      items: [],
      active: 'Ogpl Tally Report',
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
    'ogplNo',
    'toBranch',
    'quantity',
    'freight',
    'paid',
    'toPay',
    'load',
   ];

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
      fileName: "XYGO_Ogpl Tally Report_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Ogpl Tally Report",15,25);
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
        { header:'Ogpl No',dataKey:'ogplNo' },
        { header:'ToBranch',dataKey:'toBranch' },
        { header:'Quantity',dataKey:'quantity' },
        { header:'Freight',dataKey:'freight' },
        { header:'Paid',dataKey:'paid' },
        { header:'Topay',dataKey:'toPay' },
        { header:'Load',dataKey:'load' },
      ],
    })
    doc.save( "Ogpl Tally Report_"+currentDateTime,)
  }

  applyFilter(data:Event, column:string){
    console.log(data , column)
    let filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.filterColumn = column;
   }
  public loadData() {

    this.loading= true;

    this.data = tableData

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
            case "fromLocationCode":
              searchStr = data.fromLocationCode.toLowerCase();
              break;
              case "toLocationCode":
                searchStr = data.toLocationCode.toLowerCase();
                break;
                case "fromLocation":
                  searchStr = data.fromLocation.toString().toLowerCase();
                  break;
                  case "toLocation":
                    searchStr = data.address.toLowerCase();
                    break;
                    case "bookedBy":
                      searchStr = data.bookedBy.toString().toLowerCase();
                      break;
                      case "bookedOn":
                        searchStr = data.bookedOn.toLowerCase();
                        break;
                        case "ogplNo":
                          searchStr = data.ogplNo.toLowerCase();
                          break;
                          case "toBranch":
                            searchStr = data.toBranch.toString().toLowerCase();
                            break;
                            case "quantity":
                              searchStr = data.quantity.toLowerCase();
                              break;
                              case "freight":
                                searchStr = data.freight.toString().toLowerCase();
                                break;
                                case "paid":
                                  searchStr = data.paid.toString().toLowerCase();
                                  break;
                                  case "toPay":
                                    searchStr = data.toPay.toLowerCase();
                                    break;
                                    case "load":
                                      searchStr = data.load.toString().toLowerCase();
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

        case 'fromLocationCode':
          [propertyA, propertyB] = [a.fromLocationCode, b.fromLocationCode];
          break;
          case 'toLocationCode':
          [propertyA, propertyB] = [a.toLocationCode, b.toLocationCode];
          break;
          case 'fromLocation':
            [propertyA, propertyB] = [a.fromLocation, b.fromLocation];
            break;
            case 'toLocation':
              [propertyA, propertyB] = [a.toLocation, b.toLocation];
              break;
              case 'bookedBy':
                [propertyA, propertyB] = [a.bookedBy, b.bookedBy];
                break;
                case 'bookedOn':
                  [propertyA, propertyB] = [a.bookedOn, b.bookedOn];
                  break;
                  case 'ogplNo':
                    [propertyA, propertyB] = [a.ogplNo, b.ogplNo];
                    break;
                    case 'toBranch':
                      [propertyA, propertyB] = [a.toBranch, b.toBranch];
                      break;
                      case 'quantity':
                        [propertyA, propertyB] = [a.quantity, b.quantity];
                        break;
                        case 'freight':
                          [propertyA, propertyB] = [a.freight, b.freight];
                          break;
                          case 'paid':
                            [propertyA, propertyB] = [a.paid, b.paid];
                            break;
                            case 'toPay':
                              [propertyA, propertyB] = [a.toPay, b.toPay];
                              break;
                              case 'load':
                                [propertyA, propertyB] = [a.load, b.load];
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
    "fromLocationCode":"23456",
    "toLocation":"cbe",
    "toLocationCode":"6543",
    "bookedBy":"g",
    "bookedOn":"j",
    "ogplNo":"12345",
    "toBranch":"vn",
    "quantity":"1776",
    "freight":"pm",
    "paid":"500",
    "toPay":"100",
    "load":"600",

  },
  {
    "fromLocation":"smt",
    "fromLocationCode":"63456",
    "toLocation":"kbe",
    "toLocationCode":"9543",
    "bookedBy":"j",
    "bookedOn":"d",
    "ogplNo":"09845",
    "toBranch":"kp",
    "quantity":"2376",
    "freight":"cm",
    "paid":"1000",
    "toPay":"500",
    "load":"500",

  },

]



