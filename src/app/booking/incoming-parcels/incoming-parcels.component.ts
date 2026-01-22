import { DataSource ,SelectionModel} from '@angular/cdk/collections';
import { Component, OnInit,ElementRef ,ViewChild} from '@angular/core';
import { FormGroup,FormBuilder,FormControl,UntypedFormBuilder, Validators, UntypedFormGroup
 } from '@angular/forms';
import { BehaviorSubject, fromEvent, map, merge, Observable } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { MatMenuTrigger } from "@angular/material/menu";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { DatatableComponent } from "@swimlane/ngx-datatable";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { DatePipe } from "@angular/common";
import { ExportType, MatTableExporterDirective } from "mat-table-exporter";
import { UnsubscribeOnDestroyAdapter } from "src/app/shared/UnsubscribeOnDestroyAdapter";
import { DepartmentsService } from "src/app/core/service/admin/departments.service";


@Component({
  selector: 'app-incoming-parcels',
  templateUrl: './incoming-parcels.component.html',
  styleUrls: ['./incoming-parcels.component.sass']
})
export class IncomingParcelsComponent extends UnsubscribeOnDestroyAdapter
implements OnInit  {
  breadscrums = [
    {
      title: 'Booking',
      items: [],
      active: 'Incoming Parcel',
    },
  ];

  rows: any = [];
  totalCount: Number = 0;
  closeResult: string;
  dataParams: any = {
    page_num: '',
    page_size: ''
  };



  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild(MatTableExporterDirective, { static: true })
  exporter: MatTableExporterDirective;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild("filter", { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: "0px", y: "0px" };
  incomingparcelform: FormGroup;
  locations:any;
  ogplNumbers:any;
  seactions: string[] = ["With Bill", "Without Bill"];

  displayedColumns: string[] =
   [ 'select' ,'name', 'nosLr','paid','toPay','charges','fromName','toName','fromPhone','toPhone','eWayBillNumber'];
  dataSource: ExampleDataSource | null;
  selection = new SelectionModel<any>(true, []);
  loading = false;
  data = [];
  dataLength = 0;
  filteredData = [];
  edit: UntypedFormGroup;
  add: UntypedFormGroup;
  selectedOption: string;
  lrNumber: number;
  inComingForm: FormGroup;
  vehicleNos: any;
  drivers: any;
  loadIncharges: any;
  classes: any[] = ["Class 1", "Class 2", "Class 3"];
  ogplForm: any;


  constructor(
    private fb: UntypedFormBuilder,
    public httpClient: HttpClient,
    public departmentService: DepartmentsService,
    public datepipe: DatePipe,
    // private fb:FormBuilder
  ) {
    super();
  }

  ngOnInit(): void {

  this.incomingparcelform= this.fb.group({
    fromLocation: ["", [Validators.required]],
    toLocation: ["", [Validators.required]],
    date:["",[Validators.required]],
    ogpl: ["", [Validators.required]],
    vehicleNo: ["", [Validators.required]],
    deliveredBy: ["", [Validators.required]],
    driver: ["", [Validators.required]],
    loadIncharge: ["", [Validators.required]],
    preferedBy: ["", [Validators.required]],
    details: ["", [Validators.required]],

  });
  this.getLocation();

  this.import();
}


refresh() {
  this.loadData();
}

getLocation(){
  this.departmentService.getLocations().subscribe((response)=>{
    console.log(response);
    if(response.message === "Success"){
      this.locations = response.data;
    }
  })
}

onSelectLocation(data:any){
  console.log(data)
  this.incomingparcelform.controls["location"].setValue(data);
  console.log(this.incomingparcelform);
}
csvExport() {
  let currentDateTime = this.datepipe.transform(
    new Date(),
    "MM-dd-yyyy h-mm-ss"
  );
  this.exporter.exportTable(ExportType.XLSX, {
    fileName: "XYGO_Incoming_Parcels" + currentDateTime,
  });
}

pdfExport() {
  let currentDateTime = this.datepipe.transform(
    new Date(),
    "MM-dd-yyyy h-mm-ss"
  );
  let data: any = this.data;
  const doc = new jsPDF("portrait", "px", "a4");
  doc.text("XYGO Incoming Parcels", 15, 25);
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
  doc.save("XYGO_Incoming_Parcels" + currentDateTime);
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



  this.dataLength = this.dataSource.filteredData.length;

  this.dataSource.paginator = this.paginator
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

onSelectFromLocation(data:any){
  console.log(data)
}

onSelectToLocation(data:any){
  console.log(data)
}

onSelectOGPLno(data:any){
  console.log(data)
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
          let searchStr = data.nosLr.toLowerCase();
          switch(this.filterColumn){
            case "name":
              searchStr = data.name.toLowerCase();
              break;
              case "nosLr":
                searchStr = data.nosLr.toLowerCase();
                break;
                case "paid":
                  searchStr = data.paid.toString().toLowerCase();
                  break;
                  case "toPay":
                    searchStr = data.toPay.toLowerCase();
                    break;
                    case "charges":
                      searchStr = data.charges.toString().toLowerCase();
                      break;
                      case "fromName":
                        searchStr = data.fromName.toLowerCase();
                        break;
                        case "toName":
                          searchStr = data.toName.toLowerCase();
                          break;
                          case "fromPhone":
                            searchStr = data.fromPhone.toString().toLowerCase();
                            break;
                            case "toPhone":
                              searchStr = data.toPhone.toLowerCase();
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
    if (!this._sort.active || this._sort.direction === "") {
      return data;
    }
    return data.sort((a, b) => {
      let propertyA: number | string = "";
      let propertyB: number | string = "";
      switch (this._sort.active) {
        case "name":
          [propertyA, propertyB] = [a.name, b.name];
          break;
        case "nosLr":
          [propertyA, propertyB] = [a.nosLr, b.nosLr];
          break;
          case "paid":
            [propertyA, propertyB] = [a.paid, b.paid];
            break;
            case "toPay":
              [propertyA, propertyB] = [a.toPay, b.toPay];
              break;
              case "charges":
                [propertyA, propertyB] = [a.charges, b.charges];
                break;
                case "fromName":
          [propertyA, propertyB] = [a.fromName, b.fromName];
          break;
        case "toName":
          [propertyA, propertyB] = [a.toName, b.toName];
          break;
          case "fromPhone":
            [propertyA, propertyB] = [a.fromPhone, b.fromPhone];
            break;
            case "toPhone":
              [propertyA, propertyB] = [a.toPhone, b.toPhone];
              break;
              case "eWayBillNumber":
                [propertyA, propertyB] = [a.eWayBillNumber, b.eWayBillNumber];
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
    'name':"varun",
     'nosLr':"23",
     'paid':"500",
     'toPay':"1000",
     'charges':"100",
     'fromName':"raghu",
     'toName':"hari",
     'fromPhone':"93478234",
     'toPhone':"93723984",
     'eWayBillNumber':"1234"
  },
  {
    'name':"raghu",
    'nosLr':"23",
    'paid':"500",
    'toPay':"2000",
    'charges':"100",
    'fromName':"varun",
    'toName':"hari",
    'fromPhone':"03478234",
    'toPhone':"03723984",
    'eWayBillNumber':"6484"
  },
  {
    'name':"hari",
    'nosLr':"23",
    'paid':"500",
    'toPay':"3000",
    'charges':"100",
    'fromName':"raghu",
    'toName':"varun",
    'fromPhone':"83478234",
    'toPhone':"83723984",
    'eWayBillNumber':"8473"
  }
];
