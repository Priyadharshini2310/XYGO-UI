

import { DataSource, SelectionModel } from '@angular/cdk/collections';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { BehaviorSubject, fromEvent, map, merge, Observable } from 'rxjs';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { DeleteDialogComponent } from '../dialog/delete/delete.component';
import { FormDialogComponent } from '../dialog/form-dialog/form-dialog.component';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { DatePipe } from '@angular/common';
import { ExportType, MatTableExporterDirective } from 'mat-table-exporter';

@Component({
  selector: 'app-manage-customers',
  templateUrl: './manage-customers.component.html',
  styleUrls: ['./manage-customers.component.sass']
})
export class ManageCustomersComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Departments',
      items: [],
      active: 'Manage Customers ',
    },
  ];

  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild(MatTableExporterDirective, { static: true }) exporter: MatTableExporterDirective;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };
  displayedColumns = [
    'phoneNumber',
    'custName',
    'customerType',
    'discount',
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
    this.loadData();
    console.log(this.dataSource)
  }

  refresh() {
    this.loadData();
  }


  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_CustomerDetails_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.dataSource.Value
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Customer Details",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: {fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [
        { header: 'Phone Number', dataKey: 'phoneNumber' },
        { header: 'Cust Name', dataKey: 'custName' },
        { header: 'Customer Type', dataKey: 'customerType' },
        { header: 'Discount ', dataKey: 'discount' },
      ],
    })
    doc.save( "XYGO_CustomerDetails_"+currentDateTime,)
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
        formRole: "manageCustomer",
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
        formRole: "manageCustomer",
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
    let displayId = row.custName;
    if (localStorage.getItem('isRtl') === 'true') {
      tempDirection = 'rtl';
    } else {
      tempDirection = 'ltr';
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {row, displayId, formRole: "manageCustomer"},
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

    this.departmentService.getCustomers().subscribe(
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
            let searchStr = data.custName.toLowerCase();
            switch(this.filterColumn){
              case "phoneNumber":
                searchStr = data.phoneNumber.toString().toLowerCase();
                break;
                case "custName":
                  searchStr = data.custName.toLowerCase();
                  break;
                  case "customerType":
                    searchStr = data.customerType.toLowerCase();
                    break;
                  case "discountAmount":
                    searchStr = data.discount.toString().toLowerCase();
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
        case 'custName':
          [propertyA, propertyB] = [a.custName, b.custName];
          break;
          case 'name':
            [propertyA, propertyB] = [a.name, b.name];
            break;
            case 'discountAmount':
              [propertyA, propertyB] = [a.discountAmount, b.discountAmount];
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
    "phoneNumber":"22824123",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "phoneNumber":"18782379245",
    "name":"tn5",
    "discountAmount":"415",
  },
  {
    "phoneNumber":"3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "phoneNumber":"18782379245",
    "name":"tn5",
    "discountAmount":"415",
  },
  {
    "phoneNumber":"3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "phoneNumber":"18782379245",
    "name":"tn5",
    "discountAmount":"415",
  },
  {
    "phoneNumber":"3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "phoneNumber":"a878237924y",
    "name":"phy",
    "discountAmount":"pay",
  },
  {
    "phoneNumber":"3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "phoneNumber":"2878237924",
    "name":"tn",
    "discountAmount":"22",
  }
]
