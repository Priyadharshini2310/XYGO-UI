import { FormBuilder, FormControl, FormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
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
  selector: 'app-ogpl-settelment',
  templateUrl: './ogpl-settelment.component.html',
  styleUrls: ['./ogpl-settelment.component.sass']
})
export class OgplSettelmentComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

 
  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'OGPL Settelment',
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
    'ogpl',
    'totalLrCount',
    'totalToPay',
    'balance'
     ];
     displayedColumns2=[
     'refId',
     'dateAndTime',
     'paidAmount',

     ]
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
  ogplsettelmentForm:FormGroup;
dataLength=0


  constructor(
    public httpClient: HttpClient,
    public dialog: MatDialog,
    public departmentService: DepartmentsService,
    public datepipe : DatePipe,
    public fb:FormBuilder
  ) {
    super()
   }

  ngOnInit(): void {
   
    this.loadData();
  }

  refresh() {
    this.ogplsettelmentForm=this.fb.group({
      fromLocation:['',[Validators.required]]
    })
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XOGPLSettelment"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.dataSource.Value
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("OGPL Settelment",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: {fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [
        {header:'OGPL',dataKey:'ogpl'},
        {header:'Total LR Count',dataKey:'totalLrCount'},
        {header:'Total ToPay',dataKey:'totalToPay'},
        {header:'Balance',dataKey:'balance'},
        {header:'Ref ID',dataKey:'refId'},
        {header:'Date and Time',dataKey:'dateAndTime'},
        {header:'Paid Amount',dataKey:'paidAmount'},
          ],
    })
    doc.save( "OGPLSettelment"+currentDateTime,)
  }
  applyFilter(data:Event, column:string){
    console.log(data , column)
    let filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.filterColumn = column;
   }
  public loadData() {

    this.loading= true;

      this.dataSource = new ExampleDataSource(
        this.exampleDatabase,
        this.paginator,
        this.sort
      );

      this.dataLength=this.dataSource.filteredData.length;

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

  Value = tableData;


  filterChange = new BehaviorSubject('');
  get filter(): string {
    return this.filterChange.value;
  }
  set filter(filter: string) {
    this.filterChange.next(filter);
  }

  filterColumn:any;

  filteredData: any[] = [];
  renderedData: any[] = [];
  constructor(
    public exampleDatabase: DepartmentsService,
    public paginator: MatPaginator,
    public _sort: MatSort,

  ) {
    super();
    // Reset to the first page when the user changes the filter.
    this.filterChange.subscribe(() => (this.paginator.pageIndex = 0));
  }
  /** Connect function called by the table to retrieve one stream containing the data to render. */
  connect(): Observable<any[]> {
    // Listen for any changes in the base data, sorting, filtering, or pagination
    const displayDataChanges = [
      this.Value,
      this._sort.sortChange,
      this.filterChange,
      this.paginator.page,
    ];
    return merge(...displayDataChanges).pipe(
      map(() => {
        // Filter data
        this.filteredData = this.Value
          .slice()
          .filter((data: any) => {
            let searchStr = (
              data.ogpl
            ).toLowerCase();
            switch(this.filterColumn){
              case "ogpl":
                searchStr = data.ogpl.toLowerCase();
                break;
                case "totalLrCount":
                  searchStr = data.totalLrCount.toLowerCase();
                  break;
                  case "totalToPay":
                    searchStr = data.totalToPay.toString().toLowerCase();
                    break;
                    case "balance":
                      searchStr = data.balance.toLowerCase();
                      break;
                      case "refId":
                        searchStr = data.refId.toString().toLowerCase();
                        break;
                        case "dateAndTime":
                          searchStr = data.dateAndTime.toString().toLowerCase();
                          break;
                          case "paidAmount":
                            searchStr = data.paidAmount.toString().toLowerCase();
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

        case 'ogpl':
          [propertyA, propertyB] = [a.ogpl, b.ogpl];
          break;
          case 'totalLrCount':
            [propertyA, propertyB] = [a.totalLrCount, b.totalLrCount];
            break;
            case 'totalToPay':
              [propertyA, propertyB] = [a.totalToPay, b.totalToPay];
              break;
              case 'balance':
                [propertyA, propertyB] = [a.balance, b.balance];
                break;
                case 'refId':
                  [propertyA, propertyB] = [a.refId, b.refId];
                  break;
                  case 'dateAndTime':
                    [propertyA, propertyB] = [a.dateAndTime, b.dateAndTime];
                    break;
                    case 'paidAmount':
                      [propertyA, propertyB] = [a.paidAmount, b.paidAmount];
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
    'ogpl':"2",
    'balance':"1500",
    "paidAmount":"100"

  },
  {
    'sno':"1",
    'ogpl':"2",
    'balance':"2000",
    "paidAmount":"100"
  },
  {
    'sno':"1",
    'ogpl':"2",
    'balance':"2500",
    "paidAmount":"100"


  },
]
