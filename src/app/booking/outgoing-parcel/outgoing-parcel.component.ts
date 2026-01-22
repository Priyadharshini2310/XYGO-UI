import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import {
  FormControl,
  FormGroup,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { HttpClient } from "@angular/common/http";
import { MatMenuTrigger } from "@angular/material/menu";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { DatatableComponent } from "@swimlane/ngx-datatable";
import { BehaviorSubject, fromEvent, map, merge, Observable } from "rxjs";
import { DataSource, SelectionModel } from "@angular/cdk/collections";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { DatePipe } from "@angular/common";
import { ExportType, MatTableExporterDirective } from "mat-table-exporter";
import { UnsubscribeOnDestroyAdapter } from "src/app/shared/UnsubscribeOnDestroyAdapter";
import { DepartmentsService } from "src/app/core/service/admin/departments.service";

@Component({
  selector: "app-outgoing-parcel",
  templateUrl: "./outgoing-parcel.component.html",
  styleUrls: ["./outgoing-parcel.component.sass"],
})
export class OutgoingParcelComponent
  extends UnsubscribeOnDestroyAdapter
  implements OnInit
{
  breadscrums = [
    {
      title: "Booking",
      items: [],
      active: "Outgoing Parcel",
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
  displayedColumns: string[] = [
    'select',
    "lrNumber",
    "toName",
    "items",
    "remark",
    "paid",
    "topay",
    "bookedDate",
    "tophone",
    "ewaybillnumber",
    "ogplNo",
    "connectionPoint",
  ];
  dataSource: ExampleDataSource | null;
  selection = new SelectionModel<any>(true, []);
  rows = [];
  loading = false;
  data = [];
  dataLength = 0;
  filteredData = [];
  edit: UntypedFormGroup;
  add: UntypedFormGroup;
  selectedOption: string;
  lrNumber: number;
  outGoingForm: FormGroup;
  locations: any;
  vehicleNos: any;
  drivers: any;
  loadIncharges: any;
  classes: any[] = ["Class 1", "Class 2", "Class 3"];
  ogplForm: any;

  constructor(
    private fb: UntypedFormBuilder,
    public httpClient: HttpClient,
    public departmentService: DepartmentsService,
    public datepipe: DatePipe
  ) {
    super();
  }

  ngOnInit(): void {
    this.getDatas();

    this.ogplForm = new FormGroup({
      ogplNumber: new FormControl(),
    });

    console.log(this.ogplForm.value);

    this.outGoingForm = this.fb.group({
      lrNumber: [],
      fromLocation: ["", [Validators.required]],
      toLocations: ["", [Validators.required]],
      deliveryBy: ["", [Validators.required]],
      vehicleNo: ["", [Validators.required]],
      driver: ["", [Validators.required]],
      loadIncharge: ["", [Validators.required]],
      preparedBy: ["", [Validators.required]],
      details: ["", [Validators.required]],
    });

    this.import();
  }

  getDatas() {
    // get Location
    this.departmentService.getLocations().subscribe((response) => {
      console.log(response);
      if (response.message === "Success") {
        this.locations = response.data;
      }
    });

     // get Vehicle Details
    this.departmentService.getVehicleDetails().subscribe((response) => {
      console.log(response);
      if (response.message === "Success") {
        this.vehicleNos = response.data;
      }
    });

    // get Drivers
    this.departmentService.getDriverDetails().subscribe((response) => {
      console.log(response);
      if (response.message === "Success") {
        this.drivers = response.data;
      }
    });

    // get Load Incharge
    this.departmentService.getLoadIncharge().subscribe((response) => {
      console.log(response);
      if (response.message === "Success") {
        this.loadIncharges = response.data;
      }
    });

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

  import() {
    this.loadData();
  }
  searchOGPL(data: any) {}

  submit() {}
  confirmAdd() {}

  public loadData() {
    this.data = tableData;
    this.loading = true;

    this.dataSource = new ExampleDataSource(
      this.data,
      this.paginator,
      this.sort
    );

    //  this.departmentService.getLocations().subscribe((response) => {
    //    // this.data = response.data;
    //    if (response) {
    //      this.dataSource = new ExampleDataSource(
    //        this.data,
    //        this.paginator,
    //        this.sort
    //      );
    //    }
    //  });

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

  addSelectedRows() {
    const totalSelect = this.selection.selected.length;
    console.log(this.selection.selected)
    // this.selection.selected.forEach((item) => {
    //   this.selection = new SelectionModel<any>(true, []);
    // console.log(item)
    // });
    this.loadData();
    this.refreshTable();
  }

  private refreshTable() {
    this.paginator._changePageSize(this.paginator.pageSize);
  }
  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.renderedData.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSource.renderedData.forEach((row) =>
          this.selection.select(row)
        );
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
  filterColumn: string;
  filteredData: any[] = [];
  renderedData: any[] = [];
  constructor(
    public exampleDatabase: any,
    public paginator: MatPaginator,
    public _sort: MatSort
  ) {
    super();
    this.filterChange.subscribe(() => (this.paginator.pageIndex = 0));
  }
  connect(): Observable<any[]> {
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
        case "lrNumber":
          [propertyA, propertyB] = [a.lrNumber, b.lrNumber];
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
    lrNumber: "Cbe",
    toName: "Coimbatore",
    items: 6,
    remark: "wddwed",
    paid: 32,
    topay: 7632,
  },
  {
    lrNumber: "Cde",
    toName: "Coimbatore",
    items: 6,
    remark: "wddwed",
    paid: 32,
    topay: 7632,
  },
  {
    lrNumber: "Cde",
    toName: "Coimbatore",
    items: 6,
    remark: "wddwed",
    paid: 32,
    topay: 7632,
  },
  {
    lrNumber: "Cbe",
    toName: "Coimbatore",
    items: 6,
    remark: "wddwed",
    paid: 32,
    topay: 7632,
  },
];
