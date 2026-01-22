import{ DataSource, SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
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
  selector: 'app-ogpl-consolidated',
  templateUrl: './ogpl-consolidated.component.html',
  styleUrls: ['./ogpl-consolidated.component.sass']
})
export class OgplConsolidatedComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'OGPL Consolidated Report',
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
  'ogplNumber',
  'totalLr',
  'paid',
  'toPay',
  'fright',
  'loading',
  'fuel',
  'unLoading',
  'demurage',
  'bookingDiscount',
  'deliveryDiscount',
  'totalCost'
];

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
  subs: any;
  ogplConsolidatedForm:FormGroup;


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
    this.ogplConsolidatedForm= this.fb.group({
  ogplNumber:["",[Validators.required]],
      fromDate: ["", [Validators.required]],
      toDate:["",[Validators.required]]


    })

  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_OGPLConsolidated_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("OGPL Consolidated Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      columnStyles: { 0: {fillColor: [235,235,238] }, 1: {fillColor: [235,235,238] } },
      margin: { top: 40 },
      body: data,
      columns: [
        { header:'OGPL No',dataKey:'ogplNumber'},
        { header:'Total LR',dataKey:'totalLr'},
        { header:'Paid',dataKey:'paid' },
        { header:'ToPay',dataKey:'toPay'},
        { header:'Fright',dataKey:'fright' },
        { header:'Loading',dataKey:'loading' },
        { header:'Fuel',dataKey:'fuel' },
        { header:'Un Loading',dataKey:'unLoading' },
        { header:'Demurage',dataKey:'demurage' },
        { header:'Booking Discount',dataKey:'bookingDiscount' },
        { header:'Delivery Discount',dataKey:'deliveryDiscount' },
        { header:'Total Cost',dataKey:'totalCost' },




      ],
    })
    doc.save( "XYGO_OGPLConsolidated_"+currentDateTime,)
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
          let searchStr = data.paid.toLowerCase();
          switch(this.filterColumn){
            case "ogplNumber":
              searchStr = data.ogplNumber.toLowerCase();
              break;
              case "totalLr":
                searchStr = data.totalLr.toLowerCase();
                break;
                case "paid":
                  searchStr = data.paid.toString().toLowerCase();
                  break;
                  case "toPay":
                    searchStr = data.toPay.toLowerCase();
                    break;
                    case "fright":
                      searchStr = data.fright.toString().toLowerCase();
                      break;
                      case "loading":
                        searchStr = data.loading.toLowerCase();
                        break;
                        case "fuel":
                          searchStr = data.fuel.toLowerCase();
                          break;
                          case "unLoading":
                            searchStr = data.unLoading.toString().toLowerCase();
                            break;
                            case "deliveryDiscount":
                              searchStr = data.deliveryDiscount.toLowerCase();
                              break;
                              case "totalCost":
                                searchStr = data.totalCost.toString().toLowerCase();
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

        case 'ogplNumber':
          [propertyA, propertyB] = [a.ogplNumber, b.ogplNumber];
          break;
          case 'totalLr':
          [propertyA, propertyB] = [a.totalLr, b.totalLr];
          break;
          case 'paid':
            [propertyA, propertyB] = [a.paid, b.paid];
            break;
            case 'toPay':
              [propertyA, propertyB] = [a.toPay, b.toPay];
              break;
              case 'fright':
                [propertyA, propertyB] = [a.fright, b.fright];
                break;
                case 'loading':
                  [propertyA, propertyB] = [a.loading, b.loading];
                  break;
                  case 'fuel':
                    [propertyA, propertyB] = [a.fuel, b.fuel];
                    break;
                    case 'unLoading':
                      [propertyA, propertyB] = [a.unLoading, b.unLoading];
                      break;
                      case 'demurage':
                        [propertyA, propertyB] = [a.demurage, b.demurage];
                        break;
                        case 'bookingDiscount':
                          [propertyA, propertyB] = [a.bookingDiscount, b.bookingDiscount];
                          break;
                          case 'demurage':
                        [propertyA, propertyB] = [a.demurage, b.demurage];
                        break;
                        case 'bookingDiscount':
                          [propertyA, propertyB] = [a.bookingDiscount, b.bookingDiscount];
                          break;
                          case 'deliveryDiscount':
                            [propertyA, propertyB] = [a.deliveryDiscount, b.deliveryDiscount];
                            break;
                            case 'totalCost':
                              [propertyA, propertyB] = [a.totalCost, b.totalCost];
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
    'ogplNumber':"1",
    'totalLr':"25",
    'paid':"500",
    'toPay':"500",
    'fright':"200",
    'loading':"100",
    'fuel':"100",
    'unLoading':"100",
    'demurage':"300",
    'bookingDiscount':"20",
    'deliveryDiscount':"30",
    'totalCost':"1000"
  },
  {
    'ogplNumber':"2",
    'totalLr':"35",
    'paid':"100",
    'toPay':"100",
    'fright':"30",
    'loading':"10",
    'fuel':"50",
    'unLoading':"200",
    'demurage':"100",
    'bookingDiscount':"30",
    'deliveryDiscount':"20",
    'totalCost':"200"
  },


]
