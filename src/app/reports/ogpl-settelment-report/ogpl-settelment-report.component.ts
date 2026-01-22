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
import { FormBuilder, FormGroup,  Validators } from '@angular/forms';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';


@Component({
  selector: 'app-ogpl-settelment-report',
  templateUrl: './ogpl-settelment-report.component.html',
  styleUrls: ['./ogpl-settelment-report.component.sass']
})
export class OgplSettelmentReportComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Reports',
      items: [],
      active: 'OGPL Settelment Report',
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
   'refId',
   'bookedDate',
   'totalLrs',
   'fromLocation',
   'toLocation',
   'totalToPay',
   'balanceAmount',
   'paidAmount'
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
  ogplsettelmentForm:FormGroup;

  paid = false;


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
    this.ogplsettelmentForm= this.fb.group({
      fromLocation:["",[Validators.required]],
      paid: [true, [Validators.required]],


    })

  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_OGPLSettelment_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO OGPL Settelment Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      columnStyles: { 0: {fillColor: [235,235,238] }, 1: {fillColor: [235,235,238] } },
      margin: { top: 40 },
      body: data,
      columns: [
        { header:'OGPL Number',dataKey:'ogplNumber' },
        { header:'Ref Id',dataKey:'refId'},
        { header:'Booked Date',dataKey:'bookedDate'},
        { header:'Total Lrs',dataKey:'totalLrs' },
        { header:'From Location',dataKey:'fromLocation'},
        { header:'To Location',dataKey:'toLocation' },
        { header:'Total ToPay',dataKey:'totalToPay' },
        { header:'Balane Amount',dataKey:'balanceAmount' },
        { header:'Paid Amount',dataKey:'paidAmount' },


      ],
    })
    doc.save( "XYGO_OGPLSettelment_"+currentDateTime,)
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
          let searchStr = data.ogplNumber.toLowerCase();
          switch(this.filterColumn){
            case "ogplNumber":
              searchStr = data.ogplNumber.toLowerCase();
              break;
              case "refId":
                searchStr = data.refId.toLowerCase();
                break;
                case "bookedDate":
                  searchStr = data.bookedDate.toString().toLowerCase();
                  break;
                  case "totalLrs":
                    searchStr = data.totalLrs.toLowerCase();
                    break;
                    case "fromLocation":
                      searchStr = data.fromLocation.toString().toLowerCase();
                      break;
                      case "toLocation":
                        searchStr = data.toLocation.toLowerCase();
                        break;
                        case "totalToPay":
                          searchStr = data.totalToPay.toLowerCase();
                          break;
                          case "balanceAmount":
                            searchStr = data.balanceAmount.toString().toLowerCase();
                            break;
                            case "paidAmount":
                              searchStr = data.paidAmount.toLowerCase();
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
          case 'refId':
          [propertyA, propertyB] = [a.refId, b.refId];
          break;
          case 'bookedDate':
            [propertyA, propertyB] = [a.bookedDate, b.bookedDate];
            break;
            case 'totalLrs':
              [propertyA, propertyB] = [a.totalLrs, b.totalLrs];
              break;
              case 'fromLocation':
                [propertyA, propertyB] = [a.fromLocation, b.fromLocation];
                break;
                case 'toLocation':
                  [propertyA, propertyB] = [a.toLocation, b.toLocation];
                  break;
                  case 'totalToPay':
                    [propertyA, propertyB] = [a.totalToPay, b.totalToPay];
                    break;
                    case 'balanceAmount':
                      [propertyA, propertyB] = [a.balanceAmount, b.balanceAmount];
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
    'ogplNumber':"1",
    'refId':"2",
    'bookedDate':"12/12/22",
    'totalLrs':"10",
    'fromLocation':"mtp",
    'toLocation':"ooty",
    'totalToPay':"1000",
    'balanceAmount':"500",
    'paidAmount':"500"
  },
  {
    'ogplNumber':"2",
    'refId':"5",
    'bookedDate':"11/10/22",
    'totalLrs':"20",
    'fromLocation':"gopi",
    'toLocation':"sathy",
    'totalToPay':"2000",
    'balanceAmount':"1000",
    'paidAmount':"1000"
  },


]



