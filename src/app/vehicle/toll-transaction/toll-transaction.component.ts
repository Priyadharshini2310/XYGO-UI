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
  selector: 'app-toll-transaction',
  templateUrl: './toll-transaction.component.html',
  styleUrls: ['./toll-transaction.component.sass']
})
  export class TollTransactionComponent
  extends UnsubscribeOnDestroyAdapter
  implements OnInit
{
  breadscrums = [
    {
      title: "Departments",
      items: [],
      active: "Toll Transaction",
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
    "tollBoothId",
    "vehicleId",
    "amount",
    "dateTime",
    "actions",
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
      fileName: "XYGO_Toll_Transaction_" + currentDateTime,
    });
  }

  pdfExport() {
    let currentDateTime = this.datepipe.transform(
      new Date(),
      "MM-dd-yyyy h-mm-ss"
    );
    let data: any = this.data;
    const doc = new jsPDF("portrait", "px", "a4");
    doc.text("XYGO Toll Transaction", 15, 25);
    autoTable(doc, {
      theme: "grid",
      styles: { halign: "center", fillColor: [78, 78, 229] },
      bodyStyles: { fillColor: [235, 235, 238] },
      margin: { top: 40 },
      body: data,
      columns: [
        { header: "Id", dataKey: "id" },
        { header: "TollBooth Id ", dataKey: "tollBoothId" },
        { header: "Vehicle Id", dataKey: "vehicleId" },
        { header: "Amount", dataKey: "amount" },
        { header: "Date Time", dataKey: "dateTime" },
      ],
    });
    doc.save("XYGO_Toll Transaction_" + currentDateTime);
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
        formRole: "vehicleId",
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
        formRole: "vehicleId",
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
    let displayId = row.vehicleId;
    if (localStorage.getItem("isRtl") === "true") {
      tempDirection = "rtl";
    } else {
      tempDirection = "ltr";
    }
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: { row, displayId, formRole: "vehicleId" },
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
    this.data = tableData;
    this.loading = true;
    this.departmentService.getLocations().subscribe((response) => {
      // this.data = response.data;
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
          let searchStr = data.vehicleId.toLowerCase();
          switch(this.filterColumn){
            case "id":
              searchStr = data.id.toLowerCase();
              break;
              case "tollBoothId":
                searchStr = data.tollBoothId.toLowerCase();
                break;
                case "vehicleId":
                  searchStr = data.vehicleId.toString().toLowerCase();
                  break;
                  case "amount":
                    searchStr = data.amount.toLowerCase();
                    break;
                    case "dateTime":
                      searchStr = data.dateTime.toString().toLowerCase();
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
          case "tollBoothId":
            [propertyA, propertyB] = [a.tollBoothId, b.tollBoothId];
            break;
            case "vehicleId":
              [propertyA, propertyB] = [a.vehicleId, b.vehicleId];
              break;
              case "amount":
                [propertyA, propertyB] = [a.amount, b.amount];
                break;
                case "dateTime":
                  [propertyA, propertyB] = [a.dateTime, b.dateTime];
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
   tollBoothId:"1",
   vehicleId:"2",
   amount:"3",
   dateTime:"24"
  },
  {
    id: "mtp",
   tollBoothId:"2",
   vehicleId:"5",
   amount:"9",
   dateTime:"21"
  },
  {
    id: "smt",
    tollBoothId:"3",
    vehicleId:"5",
    amount:"8",
    dateTime:"12"
  },
  {
    id: "vbt",
    tollBoothId:"4",
    vehicleId:"6",
    amount:"8",
    dateTime:"13"
  },
  {
    id: "kcl",
    tollBoothId:"5",
    vehicleId:"6",
    amount:"8",
    dateTime:"14"
  },
  {
    id: "omr",
    tollBoothId:"6",
    vehicleId:"6",
    amount:"8",
    dateTime:"15"
  },
  {
    id: "ubl",
    tollBoothId:"7",
    vehicleId:"6",
    amount:"8",
    dateTime:"16"
  },

];
