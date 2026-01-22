import { DataSource, SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { ExportType, MatTableExporterDirective } from 'mat-table-exporter';
import { BehaviorSubject, fromEvent, map, merge, observable, Observable } from 'rxjs';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { DeleteDialogComponent } from '../dialog/delete/delete.component';
import { FormDialogComponent } from '../dialog/form-dialog/form-dialog.component';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { DriverDetails } from 'src/app/core/models/admin.models';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';

@Component({
  selector: 'app-manage-driver',
  templateUrl: './manage-driver.component.html',
  styleUrls: ['./manage-driver.component.sass']
})
export class ManageDriverComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'Manage Driver',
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
  'driverName',
  'driverLicenseNumber',
  'driverContactNumber',
  'driverAddress',
    'actions'
  ];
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

  renderDataSize = 50;
  renderIndex = 1;
  pageEvent: PageEvent;
  pageIndex: number;
  pageSize: number=5;
  recordCount: number;
  pageSizeOptions: number[] = [5,10,25];
session1:any;
session2:any;

  constructor(
    public httpClient: HttpClient,
    public dialog: MatDialog,
    public departmentService: DepartmentsService,
    public datepipe : DatePipe
  ) {
    super();
   }

  ngOnInit() {

    this.loadData();
  }

  pageNavigations(event? : PageEvent){
    console.log(event);
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    let lastPageNo = (event.length/this.pageSize) - 1;
    console.log('lpn',lastPageNo)

   if( lastPageNo <= this.pageIndex){

        this.renderIndex = this.renderIndex + 1;
           this.pageIndex = this.recordCount;
       this.recordCount = this.recordCount + this.renderDataSize;
       console.log('rindx',this.renderIndex);
       console.log('rndrsize',this.renderDataSize);
       this.loadData()
       this.session2=JSON.parse(localStorage.getItem('session1'))
      console.log('lll','this.session2')
}

    return event

  }

  refresh() {
    this.loadData();
  }

  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_ManageDriver_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.dataSource
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Driver Details",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: { fillColor: [235,235,238] } ,
      margin: { top: 40 },
      body: data,
      columns: [
        { header: 'code', dataKey: 'code' },
        { header: 'Name', dataKey: 'driverName' },
        { header: 'LicenseNumber', dataKey:'driverLicenseNumber'},
       { header: 'PhoneNumber', dataKey: 'driverContactNumber' },
       { header: 'Address', dataKey: 'driverAddress' },


      ],
    })
    doc.save( "XYGO_ManageDriver_"+currentDateTime,)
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
        formRole: "driverDetails",
        action: 'add',
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        // After dialog is closed we're doing frontend updates
        // For add we're just pushing a new row inside DataService
        this.data.unshift(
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
        formRole: "driverDetails",
        data: row,
        action: 'edit',
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      this.loadData();
      if (result === 1) {
        // When using an edit things are little different, firstly we find record inside DataService by id
        const foundIndex = this.data.findIndex(
          (x) => x.id === this.id
        );
        // Then you update that record using data from dialogData (values you enetered)
        this.data[foundIndex] =
          this.departmentService.getDialogData();
        // And lastly refresh table
        this.refreshTable();
      }
    });
  }
  deleteItem(row: any) {
    this.id = row.id;
    let tempDirection;
    let displayId = row.driverName;
    if (localStorage.getItem('isRtl') === 'true') {
      tempDirection = 'rtl';
    } else {
      tempDirection = 'ltr';
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        row,
        displayId,
        formRole: "driverDetails"
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      this.loadData();
      if (result === 1) {
        const foundIndex = this.data.findIndex(
          (x) => x.id === this.id
        );
        // for delete we use splice in order to remove single object from DataService
        this.data.splice(foundIndex, 1);
        this.refreshTable();
      }
    });
  }


  public loadData() {

    this.loading= true;

    // this.departmentService.getDriverDetailsBySet(this.renderIndex , this.renderDataSize).subscribe(
    this.departmentService.getDriverDetails().subscribe(
      (response) => {
             this.data = response.data;
       this.recordCount = response.data.length + 1;
         if(response){
          this.dataSource = new ExampleDataSource(
            this.data,
            this.paginator,
            this.sort
          );
               }
                     }
      );
      localStorage.setItem('session1',JSON.stringify(this.data));
      console.log('hh',this.session1)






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


export class ExampleDataSource extends DataSource<DriverDetails> {

  filterChange = new BehaviorSubject('');
  get filter(): string {
    return this.filterChange.value;
  }
  set filter(filter: string) {
    this.filterChange.next(filter);
  }
  filteredData: any[] = [];
  renderedData: any[] = [];
  constructor(
    public exampleDatabase: any,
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
      this.exampleDatabase,
      this._sort.sortChange,
      this.filterChange,
      this.paginator.page,
    ];

    return merge(...displayDataChanges).pipe(
      map(() => {
        // Filter data
        this.filteredData = this.exampleDatabase
          .slice()
          .filter((data: any) => {
            const searchStr = data.id.toString().toLowerCase();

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

        case 'driverName':
          [propertyA, propertyB] = [a.driverName, b.driverName];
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
    "name":"xylo",
    "toLocation":"chennai",
    "connectionPoint":"madurai",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"madurai",
    "connectionPoint":"theni",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"pollachi",
    "connectionPoint":"palakkad",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"mtp",
    "connectionPoint":"ooty",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"sathy",
    "connectionPoint":"erode",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"Mysore",
    "connectionPoint":"bangalore",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"vellore",
    "connectionPoint":"madurai",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"nagarkovil",
    "connectionPoint":"kanyakumari",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"theni",
    "connectionPoint":"vellore",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"erode",
    "connectionPoint":"namakkal",
    "phoneNumber":"9879065454"
  },
  {
    "name":"xylo",
    "toLocation":"salem",
    "connectionPoint":"erode",
    "phoneNumber":"9879065454"
  },
]



