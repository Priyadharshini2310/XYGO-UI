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
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';

@Component({
  selector: 'app-delivery-report',
  templateUrl: './delivery-report.component.html',
  styleUrls: ['./delivery-report.component.sass']
})
export class DeliveryReportComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Reports',
      items: [],
      active: 'Delivery Report',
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
  'sNo',
  'lr',
  'ogpl',
  'fromName',
  'fromNumber',
  'toName',
  'toNumber',
  'deliveryDate',
  'deliveryBy',
  'unloadingCharge',
  'deliveryCharge',
  'paid',
  'toPay',
  'total'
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
  filterColumn:string;



  constructor(
    public httpClient: HttpClient,
    public departmentService: DepartmentsService,
    public datepipe : DatePipe,

  ) {
    super();
  }

  ngOnInit(): void {

    this.loadData();

  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_OGPLDelivery_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO OGPL Delivery Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      columnStyles: { 0: {fillColor: [235,235,238] }, 1: {fillColor: [235,235,238] } },
      margin: { top: 40 },
      body: data,
      columns: [
        { header:'S.No',dataKey:'sNo' },
        { header:'LR',dataKey:'lr'},
        { header:'OGPL',dataKey:'ogpl'},
        { header:'From Name',dataKey:'fromName' },
        { header:'From Number',dataKey:'fromNumber'},
        { header:'To Name',dataKey:'toName' },
        { header:'To Number',dataKey:'toNumber' },
        { header:'Delivery Date',dataKey:'deliveryDate' },
        { header:'Delivery By',dataKey:'deliveryBy' },
        { header:'Unloading Charge',dataKey:'unloadingCharge' },
        { header:'Delivery Charge',dataKey:'deliveryCharge' },
        { header:'Paid',dataKey:'paid' },
        { header:'ToPay',dataKey:'toPay' },
        { header:'Total',dataKey:'total' },


      ],
    })
    doc.save( "XYGO_OGPLDelivery_"+currentDateTime,)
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
          let searchStr = data.lr.toLowerCase();
          switch(this.filterColumn){
            case "sNo":
              searchStr = data.sNo.toLowerCase();
              break;
              case "lr":
                searchStr = data.lr.toLowerCase();
                break;
                case "ogpl":
                  searchStr = data.ogpl.toString().toLowerCase();
                  break;
                  case "fromName":
                    searchStr = data.fromName.toLowerCase();
                    break;
                    case "fromNumber":
                      searchStr = data.fromNumber.toString().toLowerCase();
                      break;
                      case "toName":
                        searchStr = data.toName.toLowerCase();
                        break;
                        case "toNumber":
                          searchStr = data.toNumber.toLowerCase();
                          break;
                          case "deliveryDate":
                            searchStr = data.deliveryDate.toString().toLowerCase();
                            break;
                            case "deliveryBy":
                              searchStr = data.deliveryBy.toLowerCase();
                              break;
                              case "unloadingCharge":
                              searchStr = data.unloadingCharge.toLowerCase();
                              break;
                              case "deliveryCharge":
                                searchStr = data.deliveryCharge.toString().toLowerCase();
                                break;
                                case "paid":
                                  searchStr = data.paid.toLowerCase();
                                  break;
                                  case "toPay":
                                  searchStr = data.toPay.toLowerCase();
                                  break;
                                  case "total":
                                    searchStr = data.total.toString().toLowerCase();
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

        case 'sNo':
          [propertyA, propertyB] = [a.sNo, b.sNo];
          break;
          case 'lr':
            [propertyA, propertyB] = [a.lr, b.lr];
            break;
          case 'ogpl':
          [propertyA, propertyB] = [a.ogpl, b.ogpl];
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
                  case 'deliveryDate':
                    [propertyA, propertyB] = [a.deliveryDate, b.deliveryDate];
                    break;
                    case 'deliveryBy':
                      [propertyA, propertyB] = [a.deliveryBy, b.deliveryBy];
                      break;
                      case 'unloadingCharge':
                        [propertyA, propertyB] = [a.unloadingCharge, b.unloadingCharge];
                        break;
                        case 'deliveryCharge':
                          [propertyA, propertyB] = [a.deliveryCharge, b.deliveryCharge];
                          break;
                          case 'paid':
                            [propertyA, propertyB] = [a.paid, b.paid];
                            break;
                            case 'toPay':
                              [propertyA, propertyB] = [a.toPay, b.toPay];
                              break;
                              case 'total':
                                [propertyA, propertyB] = [a.total, b.total];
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
    'sNo':"1",
  'lr':"22",
  'ogpl':"567",
  'fromName':"varun",
  'fromNumber':"777",
  'toName':"prasath",
  'toNumber':"111",
  'deliveryDate':"12/12/22",
  'deliveryBy':"parcel",
  'unloadingCharge':"100",
  'deliveryCharge':"300",
  'paid':"500",
  'toPay':"100",
  'total':"600"
  },
  {
    'sNo':"2",
    'lr':"23",
    'ogpl':"367",
    'fromName':"arun",
    'fromNumber':"677",
    'toName':"prasad",
    'toNumber':"133",
    'deliveryDate':"11/11/22",
    'deliveryBy':"parcel k",
    'unloadingCharge':"200",
    'deliveryCharge':"100",
    'paid':"800",
    'toPay':"200",
    'total':"1000"
  },

]



