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
import { DeleteDialogComponent } from '../dialog/delete/delete.component';
import { FormDialogComponent } from '../dialog/form-dialog/form-dialog.component';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

@Component({
  selector: 'app-user-login-report',
  templateUrl: './user-login-report.component.html',
  styleUrls: ['./user-login-report.component.sass']
})
export class UserLoginReportComponent extends UnsubscribeOnDestroyAdapter implements OnInit  {

  
  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'User login Report',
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
    'userId',
    'userName',
    'email',
    'location',
    'role',
    'actions'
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
  dataLength=0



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
      fileName: "XYGO_UserloginReport_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.dataSource.Value
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO User login Report",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      columnStyles: { 0: {fillColor: [235,235,238] }, 1: {fillColor: [235,235,238] } },
      margin: { top: 40 },
      body: data,
      columns: [
        { header: 'User Id', dataKey: 'userId' },
        { header: 'User Name', dataKey: 'userName' },
        { header: 'Email', dataKey: 'email' },
        { header: 'Location', dataKey: 'location' },
        { header: 'Role', dataKey: 'role' },
      ],
    })
    doc.save( "XYGO_UserloginReport_"+currentDateTime,)
  }

  addNew() {
    let tempDirection;
    if (localStorage.getItem('isRtl') === 'true') {
      tempDirection = 'rtl';
    } else {
      tempDirection = 'ltr';
    }

    const dialogRef = this.dialog.open(FormDialogComponent, {
      data: {
        formRole: "UserloginReport",
        action: 'add',
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        // After dialog is closed we're doing frontend updates
        // For add we're just pushing a new row inside DataService
        this.exampleDatabase.dataChange.value.unshift(
          this.departmentService.getDialogData()
        );
        this.refreshTable();
        this.loadData();
      }
    });
  }

  editCall(row) {
    this.id = row.id;
    let tempDirection;
    if (localStorage.getItem('isRtl') === 'true') {
      tempDirection = 'rtl';
    } else {
      tempDirection = 'ltr';
    }
    const dialogRef = this.dialog.open(FormDialogComponent, {
      data: {
        formRole: "UserloginReport",
        data: row,
        action: 'edit',
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      this.loadData();
      if (result === 1) {
        // When using an edit things are little different, firstly we find record inside DataService by id
        const foundIndex = this.exampleDatabase.dataChange.value.findIndex(
          (x) => x.id === this.id
        );
        // Then you update that record using data from dialogData (values you enetered)
        this.exampleDatabase.dataChange.value[foundIndex] =
          this.departmentService.getDialogData();
        // And lastly refresh table
        this.refreshTable();
      }
    });
  }
  deleteItem(row: any) {
    this.id = row.id;
    let tempDirection;
    let displayId = row.userName;
    if (localStorage.getItem('isRtl') === 'true') {
      tempDirection = 'rtl';
    } else {
      tempDirection = 'ltr';
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {row, displayId},
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      this.loadData();
      if (result === 1) {
        const foundIndex = this.exampleDatabase.dataChange.value.findIndex(
          (x) => x.id === this.id
        );
        // for delete we use splice in order to remove single object from DataService
        this.exampleDatabase.dataChange.value.splice(foundIndex, 1);
        this.refreshTable();
      }
    });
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
              data.userName
            ).toLowerCase();
            switch(this.filterColumn){
              case "userId":
                searchStr = data.userId.toLowerCase();
                break;
                case "userName":
                  searchStr = data.userName.toLowerCase();
                  break;
                  case "email":
                    searchStr = data.email.toString().toLowerCase();
                    break;
                    case "location":
                      searchStr = data.location.toLowerCase();
                      break;
                      case "role":
                        searchStr = data.role.toString().toLowerCase();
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

        case 'userId':
          [propertyA, propertyB] = [a.userId, b.userId];
          break;
          case 'userName':
            [propertyA, propertyB] = [a.userName, b.userName];
            break;
            case 'email':
              [propertyA, propertyB] = [a.email, b.email];
              break; case 'location':
              [propertyA, propertyB] = [a.location, b.location];
              break;
              case 'role':
                [propertyA, propertyB] = [a.role, b.role];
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
  "userId":"123",
 "userName":"karthi",
  "email":"karthi@gmail",
 "location":"cbe",
"role":"jjj",
  },
  {
    "userId":"123",
   "userName":"parthi",
    "email":"parthi@gmail",
   "location":"cbe",
  "role":"jii",
    },
    {
      "userId":"123",
     "userName":"karthi",
      "email":"karthi@gmail",
     "location":"cbe",
    "role":"jjj",
      },
      {
        "userId":"123",
       "userName":"karthi",
        "email":"karthi@gmail",
       "location":"cbe",
      "role":"jjj",
        },
]
   


