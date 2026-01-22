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
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { DeleteDialogComponent } from '../dialog/delete/delete.component';
import { FormDialogComponent } from '../dialog/form-dialog/form-dialog.component';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

@Component({
  selector: 'app-manage-loadincharge',
  templateUrl: './manage-loadincharge.component.html',
  styleUrls: ['./manage-loadincharge.component.sass']
})
export class ManageLoadinchargeComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'Manage Load Incharge',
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
 // 'code',
  'name',
  // 'licenseNumber',
  // 'licenseExpiredDate',
  // 'aadharNumber',
  // 'badgeNumber',
  // 'badgeExpiredDate',
  // 'mobileNumber',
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
  dataLength=0


  constructor(
    public httpClient: HttpClient,
    public dialog: MatDialog,
    public departmentService: DepartmentsService,
    public datepipe : DatePipe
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
      fileName: "XYGO_LoadIncharge_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.dataSource.exampleDatabase
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Load Incharge Details",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: { fillColor: [235,235,238] } ,
      margin: { top: 40 },
      body: data,
      columns: [
        { header: 'Code', dataKey: 'code' },
        { header: 'Name', dataKey: 'name' },
        { header: 'License Number', dataKey:'licenseNumber'},
        { header: 'License Expired Date', dataKey:'licenseExpiredDate'},
        { header: 'Aadhar Number', dataKey:'aadharNumber'},
        { header: 'Badge Number', dataKey:'badgeNumber'},
        { header: 'Badge Expired Date', dataKey:'badgeExpiredDate'},
        { header: 'mobile Number', dataKey:'mobileNumber'}
      ],
    })
    doc.save( "XYGO_LoadIncharge_"+currentDateTime,)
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
        formRole: "loadIncharge",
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
        formRole: "loadIncharge",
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
    let displayId = row.name;
    if (localStorage.getItem('isRtl') === 'true') {
      tempDirection = 'rtl';
    } else {
      tempDirection = 'ltr';
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {row, displayId,formRole: "loadIncharge"},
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
  applyFilter(data:Event, column:string){
    console.log(data , column)
    let filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.dataSource.filterColumn = column;
   }

  public loadData() {

    this.loading= true;
    this.departmentService.getLoadIncharge().subscribe(
      (response) => {
       this.data = response.data;
       if(response){
        this.dataSource = new ExampleDataSource(
          this.data,
          this.paginator,
          this.sort
        );
       }
      }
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
            let searchStr = (
              data.name
            ).toLowerCase();
            switch(this.filterColumn){
              case "code":
                searchStr = data.code.toLowerCase();
                break;
                case "name":
                  searchStr = data.name.toLowerCase();
                  break;
                  case "licenseNumber":
                    searchStr = data.licenseNumber.toString().toLowerCase();
                    break;
                    case "licenseExpiredDate":
                      searchStr = data.licenseExpiredDate.toLowerCase();
                      break;
                      case "aadharNumber":
                        searchStr = data.aadharNumber.toString().toLowerCase();
                        break;
                        case "badgeNumber":
                          searchStr = data.badgeNumber.toString().toLowerCase();
                          break;
                          case "badgeExpiredDate":
                            searchStr = data.badgeExpiredDate.toString().toLowerCase();
                            break;
                            case "mobileNumber":
                              searchStr = data.mobileNumber.toString().toLowerCase();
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

        case 'code':
          [propertyA, propertyB] = [a.code, b.code];
          break;
          case 'name':
            [propertyA, propertyB] = [a.name, b.name];
            break;
            case 'licenseNumber':
              [propertyA, propertyB] = [a.licenseNumber, b.licenseNumber];
              break;
              case 'licenseExpiredDate':
                [propertyA, propertyB] = [a.licenseExpiredDate, b.licenseExpiredDate];
                break;
                case 'aadharNumber':
                  [propertyA, propertyB] = [a.aadharNumber, b.aadharNumber];
                  break;
                  case 'badgeNumber':
                    [propertyA, propertyB] = [a.badgeNumber, b.badgeNumber];
                    break;
                    case 'badgeExpiredDate':
                      [propertyA, propertyB] = [a.badgeExpiredDate, b.badgeExpiredDate];
                      break;
                      case 'mobileNumber':
                        [propertyA, propertyB] = [a.mobileNumber, b.mobileNumber];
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
    "name":"cbe",
    "toLocation":"chennai",
    "connectionPoint":"madurai"
  },
  {
    "name":"cbe",
    "toLocation":"madurai",
    "connectionPoint":"theni"
  },
  {
    "name":"cbe",
    "toLocation":"pollachi",
    "connectionPoint":"palakkad"
  },
  {
    "name":"cbe",
    "toLocation":"mtp",
    "connectionPoint":"ooty"
  },
  {
    "name":"cbe",
    "toLocation":"sathy",
    "connectionPoint":"erode"
  },
  {
    "name":"cbe",
    "toLocation":"Mysore",
    "connectionPoint":"bangalore"
  },
  {
    "name":"cbe",
    "toLocation":"vellore",
    "connectionPoint":"madurai"
  },
  {
    "name":"cbe",
    "toLocation":"nagarkovil",
    "connectionPoint":"kanyakumari"
  },
  {
    "name":"cbe",
    "toLocation":"theni",
    "connectionPoint":"vellore"
  },
  {
    "name":"cbe",
    "toLocation":"erode",
    "connectionPoint":"namakkal"
  },
  {
    "name":"cbe",
    "toLocation":"salem",
    "connectionPoint":"erode"
  },
]




