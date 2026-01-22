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
  selector: 'app-user-booked-report',
  templateUrl: './user-booked-report.component.html',
  styleUrls: ['./user-booked-report.component.sass']
})
export class UserBookedReportComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Reports',
      items: [],
      active: 'User Booked Report',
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
    'itemsCount',
    'from',
    'to',
    'paid',
    'toPay',
    'fromName',
    'fromNumber',
    'toName',
    'toNumber',
    'bookedBy',
    'bookedDate',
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
        {header:'S.No',dataKey:'sno'},
        {header:'LR Number',dataKey:'lrNumber'},
        {header:'Item Count',dataKey:'itemsCount'},
        {header:'From',dataKey:'from'},
        {header:'To',dataKey:'to'},
        {header:'To Pay',dataKey:'toPay'},
        {header:'From Name',dataKey:'fromName'},
        {header:'From Number',dataKey:'fromNumber'},
        {header:'To Name',dataKey:'toName'},
        {header:'To Number',dataKey:'toNumber'},
        {header:'Booked By',dataKey:'bookedBy'},
        {header:'Booked Date',dataKey:'bookedDate'},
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
                case "itemCount":
                  searchStr = data.itemCount.toString().toLowerCase();
                  break;
                  case "from":
                    searchStr = data.from.toLowerCase();
                    break;
                    case "to":
                      searchStr = data.to.toString().toLowerCase();
                      break;
                      case "paid":
                        searchStr = data.paid.toLowerCase();
                        break;
                        case "toPay":
                          searchStr = data.toPay.toLowerCase();
                          break;
                          case "toName":
                            searchStr = data.toName.toString().toLowerCase();
                            break;
                            case "toNumber":
                              searchStr = data.toNumber.toLowerCase();
                              break;
                              case "fromName":
                                searchStr = data.fromName.toString().toLowerCase();
                                break;
                                case "fromNumber":
                                searchStr = data.fromNumber.toString().toLowerCase();
                                break;
                                case "bookedBy":
                                  searchStr = data.bookedBy.toString().toLowerCase();
                                  break;
                                  case "bookedDate":
                                  searchStr = data.bookedDate.toString().toLowerCase();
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
          case 'itemCount':
            [propertyA, propertyB] = [a.itemCount, b.itemCount];
            break;
            case 'from':
              [propertyA, propertyB] = [a.from, b.from];
              break;
              case 'to':
                [propertyA, propertyB] = [a.to, b.to];
                break;
                case 'paid':
                  [propertyA, propertyB] = [a.paid, b.paid];
                  break;
                  case 'toPay':
                    [propertyA, propertyB] = [a.toPay, b.toPay];
                    break;
                    case 'toName':
                      [propertyA, propertyB] = [a.toName, b.toName];
                      break;
                      case 'toNumber':
                        [propertyA, propertyB] = [a.toNumber, b.toNumber];
                        break;
                        case 'fromName':
                          [propertyA, propertyB] = [a.fromName, b.fromName];
                          break;
                          case 'fromNumber':
                          [propertyA, propertyB] = [a.fromNumber, b.fromNumber];
                          break;
                          case 'bookedBy':
                          [propertyA, propertyB] = [a.bookedBy, b.bookedBy];
                          break;
                          case 'bookedDate':
                          [propertyA, propertyB] = [a.bookedDate, b.bookedDate];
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
    'itemCount':"3",
    'from':"him",
    'to':"her",
    'paid':"500",
    'toPay':"1000",
    'fromName':"vel",
    'fromNumber':"1234222323",
    'toName':"siva",
    'toNumber':"080808080",
    'bookedBy':"ganesh",
    'bookedDate':"06/02/2023",
  },
  {
    'sno':"2",
    'lrNumber':"4",
    'itemCount':"6",
    'from':"him",
    'to':"her",
    'paid':"500",
    'toPay':"1000",
    'fromName':"vel",
    'fromNumber':"1234222323",
    'toName':"siva",
    'toNumber':"080808080",
    'bookedBy':"bala",
    'bookedDate':"06/02/2023",
  },
  {
    'sno':"3",
    'lrNumber':"6",
    'itemCount':"9",
    'from':"him",
    'to':"her",
    'paid':"500",
    'toPay':"1000",
    'fromName':"vel",
    'fromNumber':"1234222323",
    'toName':"siva",
    'toNumber':"080808080",
    'bookedBy':"vel",
    'bookedDate':"06/02/2023",
  },
  {
    'sno':"4",
    'lrNumber':"8",
    'itemCount':"3",
    'from':"him",
    'to':"her",
    'paid':"500",
    'toPay':"1000",
    'fromName':"vel",
    'fromNumber':"1234222323",
    'toName':"siva",
    'toNumber':"080808080",
    'bookedBy':"krishna",
    'bookedDate':"06/02/2023",
  },

]
