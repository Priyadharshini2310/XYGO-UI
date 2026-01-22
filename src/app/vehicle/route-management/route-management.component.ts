import { DataSource, SelectionModel } from "@angular/cdk/collections";
import { HttpClient } from "@angular/common/http";
import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { UntypedFormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MatMenuTrigger } from "@angular/material/menu";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { DatatableComponent } from "@swimlane/ngx-datatable";
import { BehaviorSubject, fromEvent, map, merge, Observable } from "rxjs";
import { DepartmentsService } from "src/app/core/service/admin/departments.service";
import { UnsubscribeOnDestroyAdapter } from "src/app/shared/UnsubscribeOnDestroyAdapter";
import { DeleteDialogComponent } from "../dialog/delete/delete.component";
import { FormDialogComponent } from "../dialog/form-dialog/form-dialog.component";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { DatePipe } from "@angular/common";
import { ExportType, MatTableExporterDirective } from "mat-table-exporter";
import { VehicleService } from "src/app/core/service/Vehicle/vehicle.service";

@Component({
  selector: 'app-route-management',
  templateUrl: './route-management.component.html',
  styleUrls: ['./route-management.component.sass']
})
export class RouteManagementComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {
  breadscrums = [
    {
      title: "Vehicles",
      items: [],
      active: "Route Management",
    },
  ];

  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild(MatTableExporterDirective, { static: true })
  exporter: MatTableExporterDirective;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild("filter", { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: "0px", y: "0px" };
  displayedColumns = [
   
    "routeName",
    "startingLocation",
    "destination",
    "distance",
    "duration",
    "frequency",
    "vehicleType",
    "driver",
    "actions"
  ];
  dataSource: ExampleDataSource | null;
  selection = new SelectionModel<any>(true, []);
  rows = [];
  loading = false;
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
    public datepipe: DatePipe,
    public vehicleService:VehicleService
  ) {
    super();
  }

  ngOnInit(): void {
    // this.departmentService.getlocation();
    this.loadData();
  }

  refresh() {
    this.loadData();
  }

  exelExport() {
    let currentDateTime = this.datepipe.transform(
      new Date(),
      "MM-dd-yyyy h-mm-ss"
    );
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_Route Management_" + currentDateTime,
    });
  }

  pdfExport() {
    let currentDateTime = this.datepipe.transform(
      new Date(),
      "MM-dd-yyyy h-mm-ss"
    );
    let data: any = this.data;
    const doc = new jsPDF("portrait", "px", "a4");
    doc.text("XYGO Route Management", 15, 25);
    autoTable(doc, {
      theme: "grid",
      styles: { halign: "center", fillColor: [78, 78, 229] },
      bodyStyles: { fillColor: [235, 235, 238] },
      margin: { top: 40 },
      body: data,
      columns: [
       
        { header: "Route Name", dataKey: "routeName" },
        { header: "Starting Location", dataKey: "startingLocation" },
        { header: "Destination", dataKey: "destination" },
        { header: "Distance", dataKey: "distance" },
        { header: "Duration", dataKey: "duration" },
        { header: "Frequence", dataKey: "frequence" },
        { header: "Vehicle Type", dataKey: "vehicleType" },
        { header: "Driver", dataKey: "driver" },
      ],
    });
    doc.save("XYGO_Route Management_" + currentDateTime);
  }

  addNew() {
    let tempDirection;
    if (localStorage.getItem("isRtl") === "true") {
      tempDirection = "rtl";
    } else {
      tempDirection = "ltr";
    }

    const dialogRef = this.dialog.open(FormDialogComponent, {
      data: {
        formRole: "addRoute",
        action: "add",
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        // After dialog is closed we're doing frontend updates
        // For add we're just pushing a new row inside DataService
        this.data.unshift(this.departmentService.getDialogData());
        this.refreshTable();
        this.loadData();
      }
    });
  }

  editCall(row) {
    this.id = row.routeName;
    let tempDirection;
    if (localStorage.getItem("isRtl") === "true") {
      tempDirection = "rtl";
    } else {
      tempDirection = "ltr";
    }
    const dialogRef = this.dialog.open(FormDialogComponent, {
      data: {
        formRole: "addRoute",
        data: row,
        action: "edit",
      },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      this.loadData();
      if (result === 1) {
        // When using an edit things are little different, firstly we find record inside DataService by id
        const foundIndex = this.data.findIndex((x) => x.id === this.id);
        // Then you update that record using data from dialogData (values you enetered)
        this.data[foundIndex] = this.vehicleService.getDialogData();
        // And lastly refresh table
        this.refreshTable();
      }
    });
  }
  deleteItem(row: any) {
    this.id = row.id;
    let tempDirection;
    let displayId = row.routeName;
    if (localStorage.getItem("isRtl") === "true") {
      tempDirection = "rtl";
    } else {
      tempDirection = "ltr";
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: { row, displayId, formRole: "addRoute" },
      direction: tempDirection,
    });
    this.subs.sink = dialogRef.afterClosed().subscribe((result) => {
      this.loadData();
      if (result === 1) {
        const foundIndex = this.data.findIndex((x) => x.id === this.id);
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
    
    this.loading = true;
    this.vehicleService.getRoute().subscribe((response) => {
       this.data = response.data;
      if (response) {
        this.dataSource = new ExampleDataSource(
          this.data,  
          this.paginator,
          this.sort
        );
      }
    });
    // this.dataSource.paginator = this.paginator
    this.subs.sink = fromEvent(this.filter.nativeElement, "keyup").subscribe(
      () => {
        this.loading = false;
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
  filterChange = new BehaviorSubject(""); 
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
          let searchStr = data.routeName.toLowerCase();
          switch(this.filterColumn){
            
              case "vehicleType":
                searchStr = data.vehicleType.toLowerCase();
                break;
                case "routeName":
                  searchStr = data.routeName.toLowerCase();
                  break;
                  case "startingLocation":
                  searchStr = data.startingLocation.toLowerCase();
                  break;
                  case "destination":
                  searchStr = data.destination.toLowerCase();
                  break;
                  case "distance":
                  searchStr = data.distance.toLowerCase();
                  break;
                  case "duration":
                  searchStr = data.duration.toLowerCase();
                  break;
                  case "frequency":
                  searchStr = data.frequency.toLowerCase();
                  break;
                  case "driver":
                  searchStr = data. drive.toLowerCase();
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
    if (!this._sort.active || this._sort.direction === "") {
      return data;
    }
    return data.sort((a, b) => {
      let propertyA: number | string = "";
      let propertyB: number | string = "";
      switch (this._sort.active) {
      
          case "vehicleType":
          [propertyA, propertyB] = [a.vehicleType, b.vehicleType];
          break;
          case "routeName":
          [propertyA, propertyB] = [a.routeName, b.routeName];
          break;
          case "startingLocation":
          [propertyA, propertyB] = [a.startingLocation, b.startingLocation];
          break;
          case "destination":
          [propertyA, propertyB] = [a.destination, b.destination];
          break;
          case "distance":
          [propertyA, propertyB] = [a.distance, b.distance];
          break;
          case "duration":
            [propertyA, propertyB] = [a.duration, b.duration];
            break;
          case "frequency":
            [propertyA, propertyB] = [a.frequency, b.frequency];
            break;
          case "driver":
            [propertyA, propertyB] = [a.driver, b.driver];
            break;

      }
      const valueA = isNaN(+propertyA) ? propertyA : +propertyA;
      const valueB = isNaN(+propertyB) ? propertyB : +propertyB;
      return (
        (valueA < valueB ? -1 : 1) * (this._sort.direction === "asc" ? 1 : -1)
      );
    });
  }
}

const tableData = [
  {
    id:"45",
    vehicleType:"kkk",
    routeName:"dd",
    startingLocation:"kk",
    destination:"ddd",
    distance:"k",
    duration:"k",
    frequency:"f",
    driver:"hh",
   
  },
 
 
];

