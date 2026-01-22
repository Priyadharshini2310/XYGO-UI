import { FormControl, FormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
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
  selector: 'app-user-ogpl-report',
  templateUrl: './user-ogpl-report.component.html',
  styleUrls: ['./user-ogpl-report.component.sass']
})

export class UserOgplReportComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Reports',
      items: [],
      active: 'User Ogpl Report',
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
    'date',
    'ogplNumber',
    'from',
    'to',
    'vechile',
    'driver',
    'loadIncharge',
    'preparedBy',
     ];
     displayedColumns2=[
      'sno',
      'name',
      'toPhone',
      'lrNumber',
      'itemsCount',
      'paid',
      'toPay',
      'charges',
      'eWayBillNumber'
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
      fileName: "XYGO_UserBookedReport"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO User Booked Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: {fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [
        {header:'date',dataKey:'Date'},
        {header:'OGPL No',dataKey:'ogplNo'},
        {header:'From',dataKey:'from'},
        {header:'To',dataKey:'to'},
        {header:'Vechile',dataKey:'vechile'},
        {header:'Driver',dataKey:'driver'},
        {header:'Load Incharge',dataKey:'loadIncharge'},
        {header:'S.No',dataKey:'sno'},
        {header:'To Phone',dataKey:'toPhone'},
        {header:'LR No',dataKey:'lrNumber'},
        {header:'Paid',dataKey:'paid'},
        {header:'To Pay',dataKey:'toPay'},
        {header:'Charges',dataKey:'charges'},
        {header:'E-Way Bill Number',dataKey:'eWayBillNumber'},
        {header:'S.No',dataKey:'sno'},
        {header:'Name',dataKey:'name'},
        {header:'To Phone',dataKey:'toPhone'},
        {header:'LR Number',dataKey:'lrNumber'},
        {header:'Items Count',dataKey:'itemsCount'},
        {header:'Paid',dataKey:'paid'},
        {header:'To Pay',dataKey:'toPay'},
        {header:'Charges',dataKey:'charges'},
        {header:'E-Way Bill Number',dataKey:'eWayBillNumber'},
      ],
    })
    doc.save( "XYGO_UserOgplReport_"+currentDateTime,)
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
                case "date":
                  searchStr = data.date.toString().toLowerCase();
                  break;
                  case "ogplNumber":
                    searchStr = data.ogplNumber.toLowerCase();
                    break;
                    case "bookingDate":
                      searchStr = data.bookingDate.toString().toLowerCase();
                      break;
                      case "from":
                        searchStr = data.from.toLowerCase();
                        break;
                        case "to":
                          searchStr = data.to.toLowerCase();
                          break;
                          case "vehicle":
                            searchStr = data.vehicle.toString().toLowerCase();
                            break;
                            case "driver":
                              searchStr = data.driver.toLowerCase();
                              break;
                              case "loadIncharge":
                                searchStr = data.loadIncharge.toString().toLowerCase();
                                break;
                                case "preparedBy":
                                  searchStr = data.preparedBy.toString().toLowerCase();
                                  break;
                                  case "name":
                                    searchStr = data.name.toLowerCase();
                                    break;
                                    case "toPhone":
                                      searchStr = data.toPhone.toString().toLowerCase();
                                      break;
                                      case "itemsCount":
                                        searchStr = data.itemsCount.toLowerCase();
                                        break;
                                        case "paid":
                                          searchStr = data.paid.toLowerCase();
                                          break;
                                          case "toPay":
                                            searchStr = data.toPay.toString().toLowerCase();
                                            break;
                                            case "charges":
                                              searchStr = data.charges.toLowerCase();
                                              break;
                                              case "eWayBillNumber":
                                                searchStr = data.eWayBillNumber.toString().toLowerCase();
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
          case 'date':
            [propertyA, propertyB] = [a.date, b.date];
            break;
            case 'ogplNumber':
              [propertyA, propertyB] = [a.ogplNumber, b.ogplNumber];
              break;
              case 'from':
                [propertyA, propertyB] = [a.from, b.from];
                break;
                case 'to':
                  [propertyA, propertyB] = [a.to, b.to];
                  break;
                  case 'vehicle':
                    [propertyA, propertyB] = [a.vehicle, b.vehicle];
                    break;
                    case 'driver':
                      [propertyA, propertyB] = [a.driver, b.driver];
                      break;
                      case 'loadInCharge':
                        [propertyA, propertyB] = [a.loadInCharge, b.loadInCharge];
                        break;
                        case 'preparedBy':
                          [propertyA, propertyB] = [a.preparedBy, b.preparedBy];
                          break;

                          case 'name':
            [propertyA, propertyB] = [a.name, b.name];
            break;
            case 'toPhone':
              [propertyA, propertyB] = [a.toPhone, b.toPhone];
              break;
              case 'itemsCount':
                [propertyA, propertyB] = [a.itemsCount, b.itemsCount];
                break;
                case 'paid':
                  [propertyA, propertyB] = [a.paid, b.paid];
                  break;
                  case 'toPay':
                    [propertyA, propertyB] = [a.toPay, b.toPay];
                    break;
                    case 'charges':
                      [propertyA, propertyB] = [a.charges, b.charges];
                      break;
                      case 'eWayBillNumber':
                        [propertyA, propertyB] = [a.eWayBillNumber, b.eWayBillNumber];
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
    'date':"12/12/22",
    'ogplNumber':"12",
    'from':"mtp",
    'to':"cbe",
    'vechile':"1235",
    'driver':"basic",
    'loadIncharge':"200",
    'preparedBy':"mts",
    'sno':"1",
      'name':"varun",
      'toPhone':"22233",
      'lrNumber':"234",
      'itemsCount':"10",
      'paid':"1000",
      'toPay':"500",
      'charges':"300",
      'eWayBillNumber':"100"
  },

  {
    'date':"10/12/22",
    'ogplNumber':"12",
    'from':"mtp",
    'to':"cbe",
    'vechile':"1235",
    'driver':"formal",
    'loadIncharge':"200",
    'preparedBy':"mts",
    'sno':"1",
      'name':"raghu",
      'toPhone':"22233",
      'lrNumber':"234",
      'itemsCount':"30",
      'paid':"1000",
      'toPay':"500",
      'charges':"300",
      'eWayBillNumber':"100"
  },

  {
    'date':"11/12/22",
    'ogplNumber':"12",
    'from':"mtp",
    'to':"cbe",
    'vechile':"1235",
    'driver':"formal",
    'loadIncharge':"200",
    'preparedBy':"mts",
    'sno':"1",
      'name':"hari",
      'toPhone':"22233",
      'lrNumber':"234",
      'itemsCount':"50",
      'paid':"1000",
      'toPay':"500",
      'charges':"300",
      'eWayBillNumber':"100"
  },

]
