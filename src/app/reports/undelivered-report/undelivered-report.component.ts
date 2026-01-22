import{ DataSource, SelectionModel } from '@angular/cdk/collections';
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
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';

@Component({
  selector: 'app-undelivered-report',
  templateUrl: './undelivered-report.component.html',
  styleUrls: ['./undelivered-report.component.sass']
})
export class UndeliveredReportComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'Undelivered Report',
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
  'lrNo',
  'name',
  'paid',
  'toPay',
  'deliveryDate',
  'noOfItems'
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
  unDeliveredForm:FormGroup;


  constructor(
    public httpClient: HttpClient,
    public dialog: MatDialog,
    public departmentService: DepartmentsService,
    public datepipe : DatePipe,
    public fb:FormBuilder
  ) {
    super();
  }

  ngOnInit(): void {
    // this.departmentService.getPayType();
    this.loadData();
    this.unDeliveredForm= this.fb.group({
    fromLocation:["",[Validators.required]],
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
      fileName: "XYGO_OGPL UnDelivery_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Undelivery Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      columnStyles: { 0: {fillColor: [235,235,238] }, 1: {fillColor: [235,235,238] } },
      margin: { top: 40 },
      body: data,
      columns: [
        { header:'lrNo',dataKey:'lrNo'},
        { header:'name',dataKey:'name'},
        { header:'paid',dataKey:'paid' },
        { header:'toPay',dataKey:'toPay'},
        { header:'noOfItems',dataKey:'noOfItems' },
        { header:'deliveryDate',dataKey:'deliveryDate' },



      ],
    })
    doc.save( "XYGO_OGPL UnDelivery_"+currentDateTime,)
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
          let searchStr = data.lrNo.toLowerCase();
          switch(this.filterColumn){
            case "lrNo":
              searchStr = data.lrNo.toLowerCase();
              break;
              case "name":
                searchStr = data.name.toLowerCase();
                break;
                case "paid":
                  searchStr = data.paid.toString().toLowerCase();
                  break;
                  case "toPay":
                    searchStr = data.toPay.toLowerCase();
                    break;
                    case "deliveryDate":
                      searchStr = data.deliveryDate.toString().toLowerCase();
                      break;
                      case "noOfItems":
                        searchStr = data.noOfItems.toLowerCase();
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

        case 'lrNo':
          [propertyA, propertyB] = [a.lrNo, b.lrNo];
          break;
          case 'name':
          [propertyA, propertyB] = [a.name, b.name];
          break;
          case 'paid':
            [propertyA, propertyB] = [a.paid, b.paid];
            break;
            case 'toPay':
              [propertyA, propertyB] = [a.toPay, b.toPay];
              break;
              case 'deliveryDate':
                [propertyA, propertyB] = [a.deliveryDate, b.deliveryDate];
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
    'lrNo':"1",
    'name':"varun",
    'paid':"1000",
    'toPay':"500",
    'deliveryDate':"12/10/22",
    'noOfItems':"10"
  },
  {
    'lrNo':"2",
    'name':"hari",
    'paid':"2000",
    'toPay':"100",
    'deliveryDate':"12/03/22",
    'noOfItems':"40"
  },

]




