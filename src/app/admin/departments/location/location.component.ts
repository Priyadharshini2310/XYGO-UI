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

@Component({
  selector: "app-location",
  templateUrl: "./location.component.html",
  styleUrls: ["./location.component.sass"],
})
export class LocationComponent
  extends UnsubscribeOnDestroyAdapter
  implements OnInit
{
  breadscrums = [
    {
      title: "Departments",
      items: [],
      active: "Location",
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
    "id",
    "location",
    "locationCode",
    "address",
    "uploadingCharge",
    "actions",
  ];
  dataSource: ExampleDataSource | null;
  selection = new SelectionModel<any>(true, []);
  rows = [];
  loading = false;
  data = [];
  dataLength = 0
  filteredData = [];
  edit: UntypedFormGroup;
  add: UntypedFormGroup;
  selectedOption: string;
  id: number;

  constructor(
    public httpClient: HttpClient,
    public dialog: MatDialog,
    public departmentService: DepartmentsService,
    public datepipe: DatePipe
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
      fileName: "XYGO_Location_" + currentDateTime,
    });
  }

  pdfExport() {
    let currentDateTime = this.datepipe.transform(
      new Date(),
      "MM-dd-yyyy h-mm-ss"
    );
    let data: any = this.data;
    const doc = new jsPDF("portrait", "px", "a4");
    doc.text("XYGO Locations", 15, 25);
    autoTable(doc, {
      theme: "grid",
      styles: { halign: "center", fillColor: [78, 78, 229] },
      bodyStyles: { fillColor: [235, 235, 238] },
      margin: { top: 40 },
      body: data,
      columns: [
        { header: "Code", dataKey: "id" },
        { header: "Location", dataKey: "location" },
        { header: "Location Code", dataKey: "locationCode" },
        { header: "Address", dataKey: "address" },
        { header: "Upload Charge", dataKey: "uploadingCharge" },
      ],
    });
    doc.save("XYGO_Location_" + currentDateTime);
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
        formRole: "location",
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
    this.id = row.id;
    let tempDirection;
    if (localStorage.getItem("isRtl") === "true") {
      tempDirection = "rtl";
    } else {
      tempDirection = "ltr";
    }
    const dialogRef = this.dialog.open(FormDialogComponent, {
      data: {
        formRole: "location",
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
        this.data[foundIndex] = this.departmentService.getDialogData();
        // And lastly refresh table
        this.refreshTable();
      }
    });
  }
  deleteItem(row: any) {
    this.id = row.id;
    let tempDirection;
    let displayId = row.location;
    if (localStorage.getItem("isRtl") === "true") {
      tempDirection = "rtl";
    } else {
      tempDirection = "ltr";
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: { row, displayId, formRole: "location" },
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
    this.departmentService.getLocations().subscribe((response) => {
      this.data = response.data;
      if (response) {
        this.dataSource = new ExampleDataSource(
          this.data,
          this.paginator,
          this.sort
        );
      }
    });

    this.dataLength = this.dataSource.filteredData.length;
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
          let searchStr = data.location.toLowerCase();
          switch(this.filterColumn){
            case "id":
              searchStr = data.id.toLowerCase();
              break;
              case "location":
                searchStr = data.location.toLowerCase();
                break;
                case "locationCode":
                  searchStr = data.locationCode.toString().toLowerCase();
                  break;
                  case "address":
                    searchStr = data.address.toLowerCase();
                    break;
                    case "uploadingCharge":
                      searchStr = data.uploadingCharge.toString().toLowerCase();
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
        case "id":
          [propertyA, propertyB] = [a.id, b.id];
          break;
          case "location":
            [propertyA, propertyB] = [a.location, b.location];
            break;
            case "locationCode":
              [propertyA, propertyB] = [a.locationCode, b.locationCode];
              break;
              case "address":
                [propertyA, propertyB] = [a.address, b.address];
                break;
                case "uploadingCharge":
                  [propertyA, propertyB] = [a.uploadingCharge, b.uploadingCharge];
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
    id: "Cbe",
    location: "Coimbatore",
    address: "No.56, PN Palayam, Coimbatore-641002",
    uploadingCharge: 20,
    locationCode: 1,
    createon: "2023-03-08T17:46:32.737299",
    updatedon: "2023-03-08T17:46:32.737315",
  },
  {
    id: "che",
    location: "Chennai",
    address: " No.96, PN Nagar, chennai-643006",
    uploadingCharge: 25,
    locationCode: 2,
    createon: "2023-03-08T17:54:56.739497",
    updatedon: "2023-03-08T17:54:56.7395",
  },
  {
    id: "mad",
    location: "Madurai",
    address: " No.96, PN Nagar, chennai-643006",
    uploadingCharge: 25,
    locationCode: 4,
    createon: "2023-03-08T17:54:56.739497",
    updatedon: "2023-03-08T17:54:56.7395",
  },
  {
    id: "the",
    location: "Thenni",
    address: " No.96, PN Nagar, chennai-643006",
    uploadingCharge: 25,
    locationCode: 11,
    createon: "2023-03-08T17:54:56.739497",
    updatedon: "2023-03-08T17:54:56.7395",
  },
  {
    id: "erd",
    location: "Eroad",
    address: " No.96, PN Nagar, chennai-643006",
    uploadingCharge: 25,
    locationCode: 13,
    createon: "2023-03-08T17:54:56.739497",
    updatedon: "2023-03-08T17:54:56.7395",
  },
  {
    id: "cha",
    location: "namakal",
    address: " No.96, PN Nagar, chennai-643006",
    uploadingCharge: 25,
    locationCode: 13,
    createon: "2023-03-08T17:54:56.739497",
    updatedon: "2023-03-08T17:54:56.7395",
  },
  {
    id: "nmk",
    location: "Namakal",
    address: " No.96, PN Nagar, chennai-643006",
    uploadingCharge: 25,
    locationCode: 13,
    createon: "2023-03-08T17:54:56.739497",
    updatedon: "2023-03-08T17:54:56.7395",
  },
];
